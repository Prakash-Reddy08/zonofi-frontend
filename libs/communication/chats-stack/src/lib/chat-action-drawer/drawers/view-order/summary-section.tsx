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
    <section
      className="summary-section"
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexRowAlCenterJcCenter,
      }}
    >
      {summaryData.map(({ header, value, color }, index) => (
        <div style={{ display: 'flex', flex: 1 }} key={index}>
          <div
            className="item"
            style={{
              marginRight: index === summaryData.length - 1 ? 0 : 8,
            }}
          >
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
              className="comms-font-size-regular"
            >
              {value}
            </span>
          </div>
        </div>
      ))}
    </section>
  );
};
