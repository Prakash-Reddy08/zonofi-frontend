import { OfflineTaskType } from '@zonofi/zono-money-store';
import React from 'react';
import { SVGS } from '../assets';
import { ReactComponent as ArrowRight } from '@zonofi/svg-icons/arrow_right.svg';
import { useNavigate } from 'react-router-dom';
import { FIELD_OPS_ROUTES } from '../constants';

interface SyncTransactionCardProps {
  type: OfflineTaskType;
  customerId: string;
  heading: string;
  desc1: string;
  desc2: string;
}

export const SyncTransactionCard: React.FC<SyncTransactionCardProps> = ({
  type,
  customerId,
  heading,
  desc1,
  desc2,
}) => {
  const navigate = useNavigate();

  const getCardImage = () => {
    switch (type) {
      case OfflineTaskType.PLACE_ORDER:
        return <img src={SVGS.CartTransaction} />;
      case OfflineTaskType.COLLECT_PAYMENT:
        return <img src={SVGS.PaymentTransaction} />;
      default:
        return null;
    }
  };

  const onNavigate = () => {
    switch (type) {
      case OfflineTaskType.PLACE_ORDER:
        navigate(
          `${FIELD_OPS_ROUTES.OFFLINE_CART.replace(':customerId', customerId)}`
        );
        break;
      default:
        break;
    }
  };

  return (
    <div className="txn-item" onClick={onNavigate}>
      <div className="txn-item-content">
        {getCardImage()}
        <div className="font-semibold">
          <div className="txn-item-content-heading">{heading}</div>
          <span className="txn-item-content-desc">{`${desc1}  •  ${desc2}`}</span>
        </div>
      </div>
      <ArrowRight color="#8C8C8C" />
    </div>
  );
};
