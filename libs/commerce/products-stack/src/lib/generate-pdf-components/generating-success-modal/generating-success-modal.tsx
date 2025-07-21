import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import './generating-success-modal.scss';

interface GeneratingSuccessModalProps {
  link: string;
  open: boolean;
  onClose: () => void;
}

export const GeneratingSuccessModal: React.FC<GeneratingSuccessModalProps> = ({
  link,
  open,
  onClose,
}) => {
  const [copied, setCopied] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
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

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: '16px',
          position: 'relative',
        },
      }}
    >
      <img
        src={SHARED_SVGS.CloseCrossIcon}
        alt=""
        onClick={onClose}
        className="close-icon"
      />
      <div className="generating-success-modal">
        <img
          src={SHARED_PNGS.CheckoutPng}
          alt=""
          className="generating-success-modal-image"
        />
        <div className="generating-success-modal-text">
          <span className="generating-success-modal-text-heading primary-font-semibold">
            PDF has been Generated
          </span>
          <span className="generating-success-modal-text-description primary-font-regular">
            Copy the link or download the PDF
          </span>
        </div>
        <div className="generating-success-modal-body">
          <div className="generating-success-modal-body-link">
            <a
              href={link}
              className="generated-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link}
            </a>
            <div onClick={handleCopy} className="copy-icon">
              {copied ? (
                <span className="copied-text primary-font-semibold">
                  Copied
                </span>
              ) : (
                <img src={SHARED_SVGS.CopyIcon} alt="Copy link" />
              )}
            </div>
          </div>
          <ZoButton
            onClick={() => {
              handleDownloadPdf(link);
            }}
            label={'Download'}
            isLoading={isDownloading}
            startIcon={<img src={SHARED_SVGS.Download} alt="" />}
            className="generating-success-modal-body-button primary-font-semibold"
          />
        </div>
      </div>
    </Dialog>
  );
};
