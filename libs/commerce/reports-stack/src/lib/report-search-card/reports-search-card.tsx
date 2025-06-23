/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/seller-design-system';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';

export interface ReportSearchCardProps {
  cardHeaderText: string;
  cardContentText: string;
  enableDivider?: boolean;
}

export const ReportSearchCard: React.FC<ReportSearchCardProps> = ({
  cardHeaderText,
  cardContentText,
  enableDivider,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <SearchCard
      left={
        <div style={{ height: 35 }}>
          <p
            style={{
              color: theme.text.primary,
              ...theme.fontConfig.semiBold,
            }}
            className="report-search-card-header-text-styles"
          >
            {cardHeaderText}
            {/* {cfaName || customerName} */}
          </p>
          <p
            style={{
              ...theme.fontConfig.regular,
              color: theme.text.primary,
            }}
          >
            {cardContentText}
            {/* {`Product Name: ${productTitle} | Sku Code: ${skuCode} | Order Date: ${moment(
            orderDate
          ).format(
            'Do MMM, YYYY'
          )} | Order Quantity: ${orderQty} | Order Amount: ${orderAmount}`} */}
          </p>
        </div>
      }
      enableDivider={enableDivider}
    />
  );
};
