import { SHARED_PNGS, SHARED_SVGS, Tooltip } from '@zonofi/shared';
import React from 'react';
import InvoiceStatusTags from '../../invoice-status-tags/invoice-status-tags';
import { SendInvoice } from '../common/interface';
import moment from 'moment';

export const SendInvoiceDrawerHeader: React.FC<{
  invoice: SendInvoice;
  onClose: () => void;
  fetchDownload: () => void;
}> = ({ invoice, onClose, fetchDownload }) => {
  return (
    <div className="send-invoice-drawer-header">
      <div className="send-invoice-drawer-header-left">
        <div className="send-invoice-drawer-header-left-heading">
          <img
            src={SHARED_PNGS.PendingInvoice}
            alt=""
            className="send-invoice-drawer-header-left-image"
          />
          <span className="send-invoice-drawer-header-left-text primary-font-semibold">{`Send Invoice: ${
            invoice?.docNumber || ''
          }`}</span>
          <InvoiceStatusTags invoiceStatus={invoice.invoiceStatus} />
        </div>
        <div className="send-invoice-drawer-header-left-subheading">
          <div className="send-invoice-drawer-header-left-subheading-due">
            <img
              src={SHARED_SVGS.CalendarIcon}
              alt=""
              className="send-invoice-drawer-header-left-subheading-due-icon"
            />
            <span className="send-invoice-drawer-header-left-subheading-due-text">{`Due:  ${moment(
              invoice.dueDate
            ).format('MMM D, YYYY')}`}</span>
          </div>
          <div className="send-invoice-drawer-header-left-subheading-name">
            <img
              src={SHARED_SVGS.UserBlackIcon}
              alt=""
              className="send-invoice-drawer-header-header-subheading-name-icon"
            />
            <span className="send-invoice-drawer-header-left-subheading-name-text">
              {invoice?.customerName}
            </span>
          </div>
        </div>
      </div>
      <div className="send-invoice-drawer-header-right">
        <Tooltip title="Download" arrow>
          <img
            src={SHARED_SVGS.Download}
            alt=""
            className="send-invoice-drawer-header-right-download"
            onClick={() => fetchDownload()}
          />
        </Tooltip>
        <div className="send-invoice-drawer-header-right-seperator"></div>
        <Tooltip title="Close" arrow>
          <img
            src={SHARED_SVGS.CloseIconNew}
            alt=""
            className="send-invoice-drawer-header-right-close"
            onClick={() => onClose()}
          />
        </Tooltip>
      </div>
    </div>
  );
};
