import React, { useMemo } from 'react';
import { OrderStatusEnum } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';
import _ from 'lodash';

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
}) => {
  const statusVariant = useMemo(() => {
    switch (status) {
      case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
        return 'submitted';
      case OrderStatusEnum.APPROVED:
        return 'approved';
      case OrderStatusEnum.BILLED:
        return 'billed';
      default:
        return 'submitted';
    }
  }, [status]);

  const data = [
    { header: 'SKU Count', value: skuCount },
    { header: 'Scheme Savings', value: schemeSavings, color: 'green' },
    { header: 'Net Order Value', value: netOrderValue },
  ];

  return (
    <div className="summary-card">
      <div className="summary-card__header">
        <span>
          <span className="text">Order Details</span>
          <span className={`tag tag__${statusVariant}`}>
            <span className="tag__text">{status}</span>
          </span>
        </span>
        <COMMS_SVGS.CloseCross className="cross-icon" onClick={onClose} />
      </div>
      <div className="item-container">
        {data.map(({ header, value, color }) => (
          <div className="item">
            <div className="item__header">{header}</div>
            <div
              className={`item__value ${color ? `item__value__${color}` : ''}`}
            >
              {value}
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
