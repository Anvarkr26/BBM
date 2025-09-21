
// This file relies on jspdf and html2canvas, which are loaded from a CDN in index.html
// So we declare them here to satisfy TypeScript
declare const jspdf: any;
declare const html2canvas: any;

export const exportAsPdf = async (elementId: string) => {
    const element = document.getElementById(elementId);
    if (!element) {
        console.error(`Element with id "${elementId}" not found.`);
        return;
    }

    try {
        const { jsPDF } = jspdf;
        const canvas = await html2canvas(element, {
            scale: 2, // Higher scale for better quality
            useCORS: true,
            backgroundColor: null, // Use element's background
        });

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
            orientation: 'p',
            unit: 'px',
            format: [canvas.width, canvas.height],
        });
        
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save('document.pdf');
    } catch (error) {
        console.error("Error generating PDF:", error);
    }
};


export const getCanvasAsFile = async (elementId: string, fileName: string): Promise<File | null> => {
    const element = document.getElementById(elementId);
    if (!element) {
        console.error(`Element with id "${elementId}" not found.`);
        return null;
    }

    try {
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            backgroundColor: null,
        });

        return new Promise((resolve) => {
            canvas.toBlob((blob) => {
                if (!blob) {
                    console.error('Failed to create blob from canvas.');
                    resolve(null);
                    return;
                }
                const file = new File([blob], fileName, { type: 'image/png' });
                resolve(file);
            }, 'image/png', 1.0);
        });

    } catch (error) {
        console.error("Error generating canvas:", error);
        return null;
    }
}

export const exportAsImage = async (elementId: string) => {
    const file = await getCanvasAsFile(elementId, 'document.png');
    if (!file) {
        console.error("Failed to generate image file.");
        return;
    }
    
    try {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(file);
        link.download = file.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href); // Clean up
    } catch (error) {
        console.error("Error creating download link:", error);
    }
};