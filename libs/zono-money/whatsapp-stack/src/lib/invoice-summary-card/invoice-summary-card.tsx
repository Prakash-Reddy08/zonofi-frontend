import React, { useContext } from 'react';
import './invoice-summary-card.scss';
import {
  ThemeContext,
  colors,
  downloadFile,
  getFormattedAmount,
} from '@zonofi/shared';
import { Invoice } from '@zonofi/zono-money-store';
import moment from 'moment';
import { SVGS } from '@zonofi/zono-money-design-system';

/* eslint-disable-next-line */
export interface InvoiceSummaryCardProps {
  invoiceData: Invoice;
  media: { url: string; name: string; type: string }[];
}

const ImageFiles = ['svg', 'gif', 'jpeg', 'jpg', 'png', 'webp', 'bmp'];

export const InvoiceSummaryCard: React.FC<InvoiceSummaryCardProps> = ({
  invoiceData,
  media,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className="invoice-summary-card"
      style={{ backgroundColor: theme.primary }}
    >
      <div className="row">
        <div className="column">
          <Item
            heading="Invoiced On"
            value={moment(invoiceData?.invoiceDate).format(
              'D MMM YYYY, hh:mm A'
            )}
          />
          <Item
            heading="Invoice Amount"
            bold={true}
            value={getFormattedAmount(invoiceData?.invoiceAmount)}
          />
        </div>
        <div className="column">
          <Item heading="Invoice Number" value={invoiceData?.docNumber} />
          <Item
            heading="Due Date"
            value={moment(invoiceData?.dueDate).format('D MMM YYYY, hh:mm A')}
          />
        </div>
      </div>
      <div className="column">
        <Item
          heading="Invoiced Orders"
          value={invoiceData?.refOrderNumbers?.join(', ') || '-'}
        />
        <Item heading="Note" value={invoiceData?.description || '-'} />
        {media?.length !== 0 && (
          <div className="item">
            <div
              style={{
                ...theme.fontConfig.regular,
                color: colors.gray.primary,
              }}
            >
              {'Invoice Image / Document'}
            </div>
            {media?.map(({ url, name, type }, index) => {
              const isImage = ImageFiles.includes(type);
              return (
                <div className="media" key={index}>
                  {isImage ? (
                    <img className="image" src={url} alt={name} />
                  ) : (
                    <div className="document">
                      <div className="name" style={theme.fontConfig.semiBold}>
                        {name}
                      </div>
                      <div className="type" style={theme.fontConfig.regular}>
                        {name.slice(name.lastIndexOf('.') + 1)?.toUpperCase()}
                      </div>
                    </div>
                  )}
                  <DownloadButton onClick={() => downloadFile(url, name)} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const Item: React.FC<{
  heading: string;
  value: string;
  bold?: boolean;
}> = ({ heading, value, bold = false }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="item">
      <div style={{ ...theme.fontConfig.regular, color: colors.gray.primary }}>
        {heading}
      </div>
      <div
        style={{
          ...(bold ? theme.fontConfig.semiBold : theme.fontConfig.regular),
          color: theme.text.primary,
        }}
      >
        {value}
      </div>
    </div>
  );
};

const DownloadButton: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  return (
    <div className="download" onClick={onClick}>
      <SVGS.DownloadIcon color="#fff" height={16} width={16} />
    </div>
  );
};

export default InvoiceSummaryCard;
