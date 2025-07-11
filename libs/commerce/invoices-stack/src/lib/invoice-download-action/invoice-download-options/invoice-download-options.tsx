import React from 'react';
import './invoice-download-options.scss';

interface InvoiceDownloadOptionsProps {
  withHeaderClick: () => void;
  withoutHeaderClick: () => void;
}

export const InvoiceDownloadOptions: React.FC<InvoiceDownloadOptionsProps> = ({
  withHeaderClick,
  withoutHeaderClick,
}) => {
  return (
    <div className="invoice-download-options">
      <span
        className="invoice-download-options-text primary-font-regular"
        onClick={withoutHeaderClick}
      >
        Universal CSV Without Header
      </span>
      <span
        className="invoice-download-options-text primary-font-regular"
        onClick={withHeaderClick}
      >
        Universal CSV With Header
      </span>
    </div>
  );
};
