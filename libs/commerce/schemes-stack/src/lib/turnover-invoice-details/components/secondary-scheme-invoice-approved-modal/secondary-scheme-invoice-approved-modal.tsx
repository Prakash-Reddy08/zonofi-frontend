import Dialog from '@mui/material/Dialog';
import { ZoButton } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import './secondary-scheme-invoice-approved-modal.scss';

interface SecondarySchemeInvoiceApprovedModalProps {
  open: boolean;
  onClose: () => void;
  invoiceNumber: string;
  contributionValue: string;
  onNextInvoice?: () => void;
}

export const SecondarySchemeInvoiceApprovedModal: React.FC<
  SecondarySchemeInvoiceApprovedModalProps
> = ({ open, onClose, invoiceNumber, contributionValue, onNextInvoice }) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <div className="secondary-scheme-invoice-approved-modal">
        <div className="success-icon-container">
          <SHARED_SVGS.VerificationSuccess width={80} height={80} />
        </div>
        <div className="modal-text">
          <span className="modal-text-heading primary-font-semibold">
            Secondary Scheme Invoice Approved
          </span>
          <span className="modal-text-description primary-font-regular">
            You've approved secondary scheme invoice:{' '}
            <span className="primary-font-semibold">{invoiceNumber}</span>
          </span>
        </div>
        <div className="contribution-value-banner">
          <span className="contribution-value-text primary-font-regular">
            Contribution Value:{' '}
            <span className="primary-font-semibold">{contributionValue}</span>
          </span>
        </div>
        <div className="modal-buttons">
          <ZoButton onClick={onClose} label={'Close'} className="close-btn" />
          {onNextInvoice && (
            <ZoButton
              onClick={onNextInvoice}
              label={'Next Invoice'}
              className="next-invoice-btn"
            />
          )}
        </div>
      </div>
    </Dialog>
  );
};
