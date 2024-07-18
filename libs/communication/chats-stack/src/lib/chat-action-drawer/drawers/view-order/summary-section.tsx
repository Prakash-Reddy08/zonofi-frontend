import React from 'react';
import { OrderData } from './interface';
import { ThemeContext, colors, globalStyles } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';

interface SummarySectionProps {
  data: OrderData;
}

export const SummarySection: React.FC<SummarySectionProps> = ({ data }) => {
  const { theme } = React.useContext(ThemeContext);

  const summaryData = [
    { header: 'SKU Count', value: data?.skuCount || '0' },
    {
      header: 'Total Order Value',
      value: getFormattedAmount(data?.total + data?.discount),
    },
    {
      header: '(-) Scheme Savings',
      value: getFormattedAmount(data?.discount),
      color: '#6BBE4E',
    },
    {
      header: '(+) Tax Value',
      value: getFormattedAmount(data?.tax || 0),
      color: '#EA0500',
    },
    {
      header: '(=) Net Order Value',
      value: getFormattedAmount(data?.totalWithTax),
      color: '#E6A000',
    },
    {
      header: 'Invoice Value',
      value: getFormattedAmount(data?.invoiceValue),
    },
  ];

  return (
    <section className="summary-section" style={{...globalStyles.pL6}}>
      {summaryData.map(({ header, value, color }, index) => (
        <div style={{ display: 'flex', flex: 1 }} key={index}>
          <div className="item">
            <span
              style={{
                ...theme.fontConfig.regular,
                color: colors.gray.primary,
                lineHeight: '20px',
                whiteSpace: 'nowrap',
              }}
              className="comms-font-size-small"
            >
              {header}
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                fontWeight: 600,
                lineHeight: '20px',
                color: color || theme.text.primary,
              }}
              className="comms-font-size-small"
            >
              {value}
            </span>
          </div>
          {index !== summaryData.length - 1 && (
            <div
              style={{
                width: '2px',
                backgroundColor: colors.gray.opacity20,
                marginLeft: 5,
                marginRight: 5,
              }}
            />
          )}
        </div>
      ))}
    </section>
  );
};
