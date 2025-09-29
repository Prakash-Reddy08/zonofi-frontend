import { ThemeContext, colors, SHARED_SVGS } from '@zonofi/shared';
import moment from 'moment';
import React from 'react';
import {
  Invoice,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import InvoiceDownloadAction from './invoice-download-action';
import { Avatar } from '@zonofi/chats-web';
import InvoiceStatusTags from '../invoice-status-tags/invoice-status-tags';

interface DetailsHeaderProps {
  data: Invoice | undefined;
  onClose: () => void;
  hideCloseIcon: boolean | undefined;
  hideSubtitle?: boolean;
}

export const DetailsHeader: React.FC<DetailsHeaderProps> = ({
  data,
  onClose,
  hideCloseIcon,
  hideSubtitle = false,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);

  return (
    <section className="header-section">
      <div className="header-content">
        <div className="title" style={theme.fontConfig.regular}>
          Invoice Details of{' '}
          {currentChannel?.channelName ||
            (data?.customerName && (
              <span className="customer">
                <Avatar
                  id={currentChannel?.id ?? ''}
                  size={'mini'}
                  title={currentChannel?.channelName || data?.customerName}
                />
                <span
                  style={{
                    ...theme.fontConfig.semiBold,
                    color: theme.text.primary,
                    marginLeft: -4,
                  }}
                  className="comms-font-size-regular"
                >
                  {currentChannel?.channelName || data?.customerName}
                </span>
              </span>
            ))}
        </div>
        {!hideSubtitle && (
          <div
            className="sub-title"
            style={{
              ...theme.fontConfig.semiBold,
              color: theme.text.primary,
            }}
          >
            <div className="sub-title-item">
              <SHARED_SVGS.DateIcon />
              <span className="comms-font-size-regular">
                {moment(data?.invoiceDate).format('MMM D, hh:mm')}
              </span>
            </div>
            <div className="sub-title-item">
              <SHARED_SVGS.ThreadIcon />
              {data?.docNumber && (
                <span
                  style={theme.fontConfig.semiBold}
                  className="comms-font-size-regular"
                >
                  {`Invoice No: ${data?.docNumber || '-'}`}
                </span>
              )}
            </div>
            {data?.invoiceStatus && (
              <InvoiceStatusTags invoiceStatus={data?.invoiceStatus} />
            )}
          </div>
        )}
      </div>
      <div className="header-close">
        <InvoiceDownloadAction
          fromDetails={true}
          selectedInvoiceIds={[]}
          docNumber={data?.docNumber}
          downLoadOptions={{
            invoiceIds: [data?.id ?? ''],
            downloadType: 'IL',
            downloadFormat: 'text/csv',
            includePayment: true,
            startDate: '',
            endDate: '',
          }}
        />
        {!hideCloseIcon && (
          <img
            src={SHARED_SVGS.CrossIconGrey}
            alt=""
            style={{ height: 22, cursor: 'pointer' }}
            onClick={onClose}
          />
        )}
      </div>
    </section>
  );
};
