import React from 'react';
import { Document, SettingsProfile, Bill, Product } from '../types';

interface PrintableViewProps {
    doc: Document;
    settings: SettingsProfile;
}

const getProductName = (product: Product): string => {
    let name = product.type === 'Custom' ? (product.customName || 'Custom Product') : product.type;
    
    if (product.quantity > 1) {
        name = `${product.quantity} x ${name}`;
    }

    const hasDimensions = product.type === 'Silk Cotton Bed' || product.type === 'Sofa Cushion';
    if (hasDimensions && product.height && product.width) {
        name += ` (${product.height} x ${product.width} ${product.unit})`;
    }
    return name;
}

export const PrintableView: React.FC<PrintableViewProps> = ({ doc, settings }) => {
    const isBill = doc.type === 'bill';
    const formattedDate = new Date(doc.date).toLocaleDateString('en-GB'); // DD/MM/YYYY format
    const balanceDue = isBill ? (doc as Bill).total - (doc as Bill).amountPaid : 0;
    const showQRCode = isBill && settings.paymentUPI && balanceDue > 0;
    
    let qrCodeUrl = '';
    if (showQRCode) {
        const upiData = new URLSearchParams({
            pa: settings.paymentUPI!,
            pn: settings.businessName.substring(0, 25), // Payee name has limits
            am: balanceDue.toFixed(2),
            cu: 'INR', // Standard for UPI
            tn: `Bill #${doc.number}`,
        });
        const upiString = `upi://pay?${upiData.toString()}`;
        qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=128x128&margin=0&data=${encodeURIComponent(upiString)}`;
    }

    return (
        <div id="printable-view" className="w-[800px] bg-white text-gray-800 p-10 font-sans">
            {/* Header Section */}
            <header className="flex justify-between items-start">
                <div className="flex items-start space-x-4">
                    {settings.logo && (
                        <img src={settings.logo} alt="Business Logo" className="h-20 w-auto object-contain" />
                    )}
                    <div>
                        <h1 className="text-3xl font-bold text-emerald-700">{settings.businessName}</h1>
                        <p className="text-sm text-gray-600 max-w-xs mt-1">{settings.address}</p>
                        <p className="text-sm text-gray-600">Cell: {settings.phone}</p>
                    </div>
                </div>
                <div className="text-right">
                    <h2 className="text-3xl font-bold uppercase text-emerald-700">{doc.type}</h2>
                    <p className="text-sm text-gray-500 mt-1"># {doc.number}</p>
                    <p className="text-sm text-gray-500">Date: {formattedDate}</p>
                </div>
            </header>
            
            <hr className="mt-6 mb-8 border-gray-200" />

            {/* Bill To Section */}
            <section>
                <div>
                    <h3 className="text-xs uppercase text-gray-500 font-semibold mb-2">Bill To:</h3>
                    <p className="font-bold text-lg">{doc.customerName || 'Customer Name'}</p>
                    <p className="text-sm text-gray-600">{doc.customerPhone || 'Customer Phone'}</p>
                    {doc.customerAddress && <p className="text-sm text-gray-600">{doc.customerAddress}</p>}
                </div>
            </section>

            {/* Items Table Section */}
            <section className="mt-10">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-500">
                        <tr>
                            <th className="p-3 font-semibold uppercase text-xs w-1/2">Description</th>
                            <th className="p-3 font-semibold uppercase text-xs text-center">Qty</th>
                            <th className="p-3 font-semibold uppercase text-xs text-right">Rate</th>
                            <th className="p-3 font-semibold uppercase text-xs text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="text-black">
                        {doc.products.flatMap(product => [
                            <tr key={product.id} className="bg-slate-50">
                                <td colSpan={4} className="p-3 py-2 font-bold text-slate-800">
                                    {getProductName(product)}
                                </td>
                            </tr>,
                            ...product.lineItems.map(item => (
                                <tr key={item.id} className="border-b border-gray-100">
                                    <td className="p-3 py-2 pl-6">{item.name}</td>
                                    <td className="p-3 py-2 text-center">{item.quantity}</td>
                                    <td className="p-3 py-2 text-right">{settings.currency}{item.unitPrice.toFixed(2)}</td>
                                    <td className="p-3 py-2 text-right font-medium">{settings.currency}{(item.quantity * item.unitPrice).toFixed(2)}</td>
                                </tr>
                            ))
                        ])}
                    </tbody>
                </table>
            </section>
            
            {/* Totals Section */}
            <section className="mt-6 flex justify-between items-start">
                 {showQRCode ? (
                    <div className="text-center">
                        <p className="text-xs font-semibold text-gray-600 mb-1">Scan to Pay</p>
                        <img src={qrCodeUrl} alt="Payment QR Code" className="w-32 h-32" />
                        <p className="text-xs text-gray-500 mt-1">{settings.paymentUPI}</p>
                    </div>
                ) : <div />}

                <div className="w-1/2">
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between p-2">
                            <span className="font-semibold text-gray-600">Subtotal:</span>
                            <span className="font-medium">{settings.currency}{doc.subtotal.toFixed(2)}</span>
                        </div>
                        {doc.labourCharge > 0 &&
                            <div className="flex justify-between p-2">
                                <span className="font-semibold text-gray-600">Labour Charge:</span>
                                <span className="font-medium">{settings.currency}{doc.labourCharge.toFixed(2)}</span>
                            </div>
                        }
                        {doc.discountAmount > 0 &&
                             <div className="flex justify-between p-2">
                                <span className="font-semibold text-gray-600">Discount:</span>
                                <span className="font-medium text-red-600">-{settings.currency}{doc.discountAmount.toFixed(2)}</span>
                            </div>
                        }
                        <div className="flex justify-between p-3 bg-emerald-50 text-emerald-900 font-bold text-base mt-2 rounded-lg">
                            <span >Total:</span>
                            <span>{settings.currency}{doc.total.toFixed(2)}</span>
                        </div>
                         {isBill && 'amountPaid' in doc && (
                             <>
                                <div className="flex justify-between p-2 border-t mt-2">
                                    <span className="font-semibold text-gray-600">Amount Paid:</span>
                                    <span className="font-medium">{settings.currency}{doc.amountPaid.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between p-3 bg-green-100 text-green-800 font-bold rounded-lg">
                                    <span >Balance Due:</span>
                                    <span>{settings.currency}{(doc.total - doc.amountPaid).toFixed(2)}</span>
                                </div>
                            </>
                         )}
                    </div>
                </div>
            </section>

            {/* Footer Section */}
             <footer className="mt-12 pt-6 border-t-2 border-gray-200 text-sm text-gray-600">
                 {doc.notes && 
                    <div className="mb-4">
                        <h4 className="font-bold mb-1 text-gray-700">Notes</h4>
                        <p className="whitespace-pre-wrap">{doc.notes}</p>
                    </div>
                 }
                {isBill && 'terms' in doc && doc.terms &&
                    <div>
                        <h4 className="font-bold mb-1 text-gray-700">Terms & Conditions</h4>
                        <p className="whitespace-pre-wrap">{doc.terms}</p>
                    </div>
                }
            </footer>
        </div>
    );
};