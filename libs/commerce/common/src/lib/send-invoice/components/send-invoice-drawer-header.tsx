import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import InvoiceStatusTags from '../../invoice-status-tags/invoice-status-tags';

export const SendInvoiceDrawerHeader: React.FC = () => {
  return (
    <div className="send-invoice-drawer-header">
      <div className="send-invoice-drawer-header-left">
        <div className="send-invoice-drawer-header-left-heading">
          <img
            src={SHARED_PNGS.PendingInvoice}
            alt=""
            className="send-invoice-drawer-header-left-image"
          />
          <span className="send-invoice-drawer-header-left-text primary-font-semibold">{`Send Invoice: `}</span>
          <InvoiceStatusTags invoiceStatus={''} />
        </div>
        <div className="send-invoice-drawer-header-left-subheading">
          <div className="send-invoice-drawer-header-left-subheading-due">
            <img
              src={SHARED_SVGS.CalendarIcon}
              alt=""
              className="send-invoice-drawer-header-left-subheading-due-icon"
            />
            <span className="send-invoice-drawer-header-left-subheading-due-text">{`Due: `}</span>
          </div>
          <div className="send-invoice-drawer-header-left-subheading-name">
            <img
              src={SHARED_SVGS.UserBlackIcon}
              alt=""
              className="send-invoice-drawer-header-header-subheading-name-icon"
            />
            <span className="send-invoice-drawer-header-left-subheading-name-text">{``}</span>
          </div>
        </div>
      </div>
      <div className="send-invoice-drawer-header-right">
        <img
          src={SHARED_SVGS.Download}
          alt=""
          className="send-invoice-drawer-header-right-download"
        />
        <div className="send-invoice-drawer-header-right-seperator"></div>
        <img
          src={SHARED_SVGS.CloseIconNew}
          alt=""
          className="send-invoice-drawer-header-right-close"
        />
      </div>
    </div>
  );
};
