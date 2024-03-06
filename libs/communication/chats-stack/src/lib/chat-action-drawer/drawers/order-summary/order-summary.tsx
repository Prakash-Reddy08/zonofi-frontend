import { getOrderCardVariant } from '@zonofi/comms-helpers';
import { OrderStatusEnum, ThemeContext } from '@zonofi/shared';
import React from 'react';
import './order-summary.scss';
import { COMMS_SVGS } from '@zonofi/communication-components';

interface Props {}

export const OrderSummary: React.FC<Props> = () => {
  const { theme } = React.useContext(ThemeContext);
  const status = OrderStatusEnum.ADDING_ITEMS;

  const statusVariant = React.useMemo(
    () => getOrderCardVariant(status || ''),
    [status]
  );

  return (
    <div className="order-summary">
      <section>
        <span className="header-text">Order Details</span>
        <div>
          <span className="header-value">
            Created On 5 Feb 2024, 04:55 PM with Order No.: <b>AGRI-2369</b>
          </span>
          <span className={`tag tag__${statusVariant}`}>
            <span className="tag__text">{statusVariant}</span>
          </span>
        </div>
        <COMMS_SVGS.CloseCross className="cross-icon" onClick={() => {}} />
      </section>
    </div>
  );
};
