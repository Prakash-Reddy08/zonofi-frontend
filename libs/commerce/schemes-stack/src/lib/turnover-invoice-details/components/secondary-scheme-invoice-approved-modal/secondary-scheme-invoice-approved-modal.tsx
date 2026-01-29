import Dialog from '@mui/material/Dialog';
import { ZoButton } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import './secondary-scheme-invoice-approved-modal.scss';

interface SecondarySchemeInvoiceApprovedModalProps {
  open: boolean;
  onClose: () => void;
  invoiceNumber: string;
  contributionValue?: string;
  rejectionReason?: string;
  status?: 'APPROVED' | 'REJECTED';
  onNextInvoice?: () => void;
}

export const SecondarySchemeInvoiceApprovedModal: React.FC<
  SecondarySchemeInvoiceApprovedModalProps
> = ({
  open,
  onClose,
  invoiceNumber,
  contributionValue,
  rejectionReason,
  status = 'APPROVED',
  onNextInvoice,
}) => {
  const isRejected = status === 'REJECTED';

  return (
    <Dialog open={open} onClose={onClose}>
      <div className="secondary-scheme-invoice-approved-modal">
        <div
          className={
            isRejected ? 'error-icon-container' : 'success-icon-container'
          }
        >
          {isRejected ? (
            <SHARED_SVGS.RejectCross style={{ width: 88, height: 88 }} />
          ) : (
            <img
              src={SHARED_SVGS.SuccessTick}
              alt="success"
              width={80}
              height={80}
            />
          )}
        </div>
        <div className="modal-text">
          <span className="modal-text-heading primary-font-semibold">
            Secondary Scheme Invoice {isRejected ? 'Rejected' : 'Approved'}
          </span>
          <span className="modal-text-description primary-font-regular">
            You've {isRejected ? 'rejected' : 'approved'} secondary scheme
            invoice:{' '}
            <span className="primary-font-semibold">{invoiceNumber}</span>
          </span>
        </div>
        {isRejected ? (
          <div className="rejection-reason-banner">
            <span className="rejection-reason-text primary-font-regular">
              Reason: {rejectionReason || '-'}
            </span>
          </div>
        ) : (
          contributionValue && (
            <div className="contribution-value-banner">
              <span className="contribution-value-text primary-font-regular">
                Contribution Value:{' '}
                <span className="primary-font-semibold">
                  {contributionValue}
                </span>
              </span>
            </div>
          )
        )}
        <div className="modal-buttons">
          <ZoButton
            onClick={onClose}
            label={'Close'}
            className="close-modal-btn"
          />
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
