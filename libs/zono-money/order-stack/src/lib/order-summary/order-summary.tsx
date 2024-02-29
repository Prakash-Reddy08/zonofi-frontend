import { getOrderCardVariant } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React, { useContext, useMemo } from 'react';
import './order-summary.scss';
import { ThemeContext, colors } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface OrderSummaryProps {
  status: string;
  skuCount: string;
  schemeSavings: string;
  netOrderValue: string;
  tabs: string[];
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  status,
  skuCount,
  netOrderValue,
  schemeSavings,
  tabs,
  selectedTab,
  setSelectedTab,
}) => {
  const { theme } = useContext(ThemeContext);
  const statusVariant = useMemo(() => {
    const variant = getOrderCardVariant(status || '');
    switch (variant) {
      case 'waitingForCNF':
        return { variant, backgroundColor: '#f089431a', color: '#f08943' };
      case 'billed':
        return { variant, backgroundColor: '#4481b41a', color: '#4481b4' };
      default:
        return { variant, backgroundColor: '#64e6ba1a', color: '#00c17f' };
    }
  }, [status]);

  const data = [
    { header: 'SKU Count', value: skuCount },
    { header: 'Scheme Savings', value: schemeSavings, color: '#6BBE4E' },
    { header: 'Net Order Value', value: netOrderValue },
  ];

  const { variant, backgroundColor, color } = statusVariant;

  return (
    <div className="summary-card" style={{ background: theme.primary }}>
      <div className="summary-card__header">
        <span>
          <span
            className="text"
            style={{ ...theme.fontConfig.semiBold, color: theme.text.primary }}
          >
            Order Details
          </span>
          <span className="tag" style={{ backgroundColor }}>
            <span
              className="tag__text"
              style={{ ...theme.fontConfig.bold, color }}
            >
              {variant}
            </span>
          </span>
        </span>
      </div>
      <div className="item-container">
        {data.map(({ header, value, color }) => (
          <div className="item">
            <div
              style={{
                ...theme.fontConfig.regular,
                color: colors.gray.primary,
              }}
            >
              {header}
            </div>
            <div
              style={{
                ...theme.fontConfig.regular,
                color: color || theme.text.primary,
              }}
            >
              {value}
            </div>
          </div>
        ))}
      </div>
      <div className="tab-navigator">
        {tabs.map((tab) => (
          <div
            className="tab"
            onClick={() => setSelectedTab(tab)}
            style={
              selectedTab === tab
                ? { borderBottom: `2px solid ${theme.secondary}` }
                : {}
            }
          >
            <div
              className={`tab__text`}
              style={{
                ...theme.fontConfig.regular,
                color:
                  selectedTab === tab ? theme.secondary : theme.text.primary,
              }}
            >
              {_.startCase(_.camelCase(tab))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderSummary;
