import React, { useState, useEffect } from 'react';
import { Document, SettingsProfile, Bill, Product } from '../types';
import { exportAsImage, getCanvasAsFile } from '../utils/exportUtils';

interface PrintPreviewProps {
    doc: Document;
    settings: SettingsProfile;
    onClose: () => void;
}

const ArrowDownTrayIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
);

const XMarkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);

const WhatsAppIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.888-.001 2.225.651 4.315 1.731 6.086l.001.004 4.971 4.971zm-5.421 1.424l.004.004 4.195-1.102-3.883 3.883-1.018-1.018.004.004zm2.148-3.355l.233.136c.078.046.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.078c.082.038.15.098.232.136l.136.0-4.701-4.701zM12.001 2.101L12 2.102c5.461 0 9.888 4.427 9.888 9.888 0 5.461-4.427 9.888-9.888 9.888-1.983 0-3.896-.589-5.57-1.66L2.102 22l1.684-6.321c-1.121-1.754-1.71-3.818-1.709-5.941.001-5.461 4.428-9.888 9.888-9.888zm0 1.636c-4.553 0-8.252 3.699-8.252 8.252 0 1.93.682 3.73 1.84 5.211l.123.187-1.165 4.372 4.475-1.173.178.107c1.405.845 3.02 1.309 4.701 1.309 4.553 0 8.252-3.699 8.252-8.252 0-4.553-3.699-8.252-8.252-8.252zm4.332 9.829c-.225-.113-1.327-.655-1.533-.73-.205-.075-.354-.112-.504.112s-.58.729-.711.879-.262.168-.486.056c-.225-.113-.944-.349-1.8-.925-.667-.449-1.112-1.002-1.241-1.17s-.13-.261-.019-.41.225-.262.336-.354c.112-.091.149-.15.224-.261.075-.112.038-.205-.019-.317s-.504-1.21-.692-1.655c-.187-.445-.375-.383-.504-.39-.129-.007-.278-.007-.428-.007s-.392.056-.6.317c-.206.262-.789.776-.789 1.891s.809 2.205.921 2.354c.112.15 1.582 2.415 3.832 3.387.536.231.954.368 1.282.474.579.187 1.115.161 1.523.098.452-.068 1.327-.542 1.514-1.066s.187-.991.131-1.066c-.056-.075-.205-.112-.429-.225z" />
    </svg>
);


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

export const PrintPreview: React.FC<PrintPreviewProps> = ({ doc, settings, onClose }) => {
    const [isSharing, setIsSharing] = useState(false);
    const [isShareApiSupported, setIsShareApiSupported] = useState(false);

    useEffect(() => {
        if (navigator.share) {
            setIsShareApiSupported(true);
        }
    }, []);
    
    const handleSaveAsImage = () => {
        exportAsImage('print-preview-content');
    };

    const handleSendToWhatsApp = async () => {
        if (!doc.customerPhone) {
            alert('Please add a customer phone number to the document first.');
            return;
        }

        setIsSharing(true);
        try {
            const imageFile = await getCanvasAsFile('print-preview-content', `${doc.type}-${doc.number}.png`);
            if (!imageFile) {
                alert('Could not generate the image. Please try again.');
                return;
            }

            const shareData = {
                files: [imageFile],
                title: `${doc.type} #${doc.number}`,
                text: `Hi ${doc.customerName || ''},\n\nHere is your ${doc.type} from ${settings.businessName}.\nTotal: ${settings.currency}${doc.total.toFixed(2)}`,
            };
            
            if (navigator.canShare && navigator.canShare(shareData)) {
                 await navigator.share(shareData);
            } else {
                alert("Sharing this file is not supported on your device/browser.");
            }

        } catch (error) {
            console.error("WhatsApp share failed:", error);
            if (!(error instanceof DOMException && error.name === 'AbortError')) {
                alert('An error occurred while trying to share.');
            }
        } finally {
            setIsSharing(false);
        }
    };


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
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-start p-4 sm:p-6 md:p-8 overflow-y-auto" role="dialog" aria-modal="true">
            <div className="bg-slate-100 rounded-xl shadow-2xl w-full max-w-4xl my-8 relative animate-fade-in-up">
                <div className="p-4 bg-white rounded-t-xl border-b flex flex-wrap justify-between items-center gap-4 sticky top-0 z-10">
                     <h3 className="text-lg font-bold text-slate-700">Preview</h3>
                     <div className="flex flex-wrap items-center justify-end gap-2">
                         {isShareApiSupported && (
                            <button 
                                onClick={handleSendToWhatsApp} 
                                disabled={isSharing}
                                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors shadow-sm font-semibold text-sm disabled:bg-green-300 disabled:cursor-wait"
                            >
                                {isSharing ? (
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                ) : (
                                    <WhatsAppIcon className="h-5 w-5"/>
                                )}
                                <span>Send via WhatsApp</span>
                            </button>
                         )}
                         <button onClick={handleSaveAsImage} className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors shadow-sm font-semibold text-sm">
                            <ArrowDownTrayIcon className="h-5 w-5"/>
                            <span>Save as Image</span>
                         </button>
                         <button onClick={onClose} className="p-2 rounded-full text-slate-500 hover:bg-slate-200 transition-colors" aria-label="Close preview">
                             <XMarkIcon className="h-6 w-6" />
                         </button>
                     </div>
                </div>

                <div className="p-2 sm:p-4">
                    <div id="print-preview-content" className="w-full bg-white text-gray-800 p-10 font-sans shadow-lg">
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
                </div>
            </div>
        </div>
    );
};