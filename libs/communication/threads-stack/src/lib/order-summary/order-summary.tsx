import React, { useContext, useMemo } from 'react';
import { COMMS_SVGS } from '@zonofi/communication-components';
import _ from 'lodash';
import { getOrderCardVariant } from '@zonofi/comms-helpers';
import { Skeleton } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface OrderSummaryProps {
  status: string;
  skuCount: string;
  schemeSavings: string;
  netOrderValue: string;
  tabs: string[];
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
  onClose: () => void;
  isLoading?: boolean;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  status,
  skuCount,
  netOrderValue,
  schemeSavings,
  tabs,
  selectedTab,
  setSelectedTab,
  onClose,
  isLoading,
}) => {
  const statusVariant = useMemo(
    () => getOrderCardVariant(status || ''),
    [status]
  );

  const { theme } = useContext(ThemeContext);

  const data = [
    { header: 'SKU Count', value: skuCount },
    { header: 'Scheme Savings', value: schemeSavings, color: 'green' },
    { header: 'Net Order Value', value: netOrderValue },
  ];

  return (
    <div className="summary-card">
      <div className="summary-card__header">
        <span>
          <span className="text" style={theme.fontConfig.semiBoldRegFW}>
            Order Details
          </span>
          <span className={`tag tag__${statusVariant}`}>
            <span className="tag__text">{statusVariant}</span>
          </span>
        </span>
        <COMMS_SVGS.CloseCross className="cross-icon" onClick={onClose} />
      </div>
      <div className="item-container">
        {data.map(({ header, value, color }) => (
          <div className="item">
            <div className="item__header" style={theme.fontConfig.regular}>
              {isLoading ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: 8, marginBottom: '3px' }}
                  width={70}
                />
              ) : (
                header
              )}
            </div>
            <div
              className={`item__value ${color ? `item__value__${color}` : ''}`}
              style={theme.fontConfig.semiBoldRegFW}
            >
              {isLoading ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: 10 }}
                  width={120}
                />
              ) : (
                value
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="tab-navigator">
        {tabs.map((tab) => (
          <div
            className={`tab ${selectedTab === tab ? 'tab__selected' : ''}`}
            onClick={() => setSelectedTab(tab)}
          >
            <div
              className={`tab__text ${
                selectedTab === tab ? 'tab__text__selected' : ''
              }`}
              style={theme.fontConfig.semiBoldRegFW}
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
