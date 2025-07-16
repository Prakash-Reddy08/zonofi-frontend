import { useState } from 'react';

export const useGeneratePdfContent = (
  generatePdfApiResponse: any,
  onClose: () => void
) => {
  const [downloading, setIsDownloading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const handleShare = async () => {
    const pdfUrl = generatePdfApiResponse?.data;
    try {
      const redirectResponse = await fetch(pdfUrl);
      console.log('response', redirectResponse);
      // const response = await fetch(redirectResponse?.url);
      // console.log('response', response);
      const blob = await redirectResponse?.blob();
      console.log('response blob', blob);
      const file = new File([blob], 'product_cataloge.pdf', {
        type: 'application/pdf',
      });
      console.log('response file', file);
      // Check file sharing support
      let canShareFiles = false;
      if (navigator.canShare) {
        try {
          canShareFiles = navigator.canShare({ files: [file] });
        } catch (e) {
          console.log('canShare check failed:', e);
        }
      }
      if (canShareFiles) {
        // Share the actual file
        await navigator.share({
          title: 'Product Catalogue',
          files: [file],
        });
      } else {
        alert(`cannot share file: ${file}`);
      }
      onClose();
    } catch (e) {
      console.error('error getting pdf response : ', e);
    }
  };

  const handleDownloadPdf = async (
    pdfApiUrl: string,
    filename = 'product_catalogue.pdf'
  ) => {
    setIsDownloading(true);

    try {
      // Fetch the PDF from API
      const response = await fetch(pdfApiUrl);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const blob = await response.blob();

      // Create a temporary URL for the blob
      const tempUrl = URL.createObjectURL(blob);

      // Create a temporary download link
      const downloadLink = document.createElement('a');
      downloadLink.href = tempUrl;
      downloadLink.download = filename;
      downloadLink.style.display = 'none';

      // Append to body, click, and remove
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);

      // Clean up the temporary URL
      URL.revokeObjectURL(tempUrl);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('Failed to download PDF.');
    } finally {
      setIsDownloading(false);
    }
  };

  return {
    downloading,
    copied,
    setCopied,
    handleShare,
    handleDownloadPdf,
  };
};
