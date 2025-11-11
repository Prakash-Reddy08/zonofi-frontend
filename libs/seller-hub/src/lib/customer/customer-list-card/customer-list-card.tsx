import React from 'react';
import './customer-list-card.scss';
import {
  FieldOpsCustomerListData,
  getSelectedItemIds,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { SVGS } from '../../assets';
import { Avatar, Divider } from '../../components';
import { DividerColorVariant, SelectionModeType } from '../../constants';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';
import { ReactComponent as ArrowRight } from '@zonofi/svg-icons/arrow_right.svg';
import { VisitTag } from './visit-tag';

interface CustomerListCardProps {
  customer: FieldOpsCustomerListData;
  onCheckboxToggle?: (customer: string) => void;
  onCustomerSelect?: (customer: string) => void;
  isFirst?: boolean;
  isLast?: boolean;
  selectionMode?: boolean;
  selectedItem?: boolean;
  titleKey?: string;
  fallbackKeys?: string[];
  showCountryCode?: boolean;
}

export const CustomerListCard: React.FC<CustomerListCardProps> = ({
  customer,
  onCustomerSelect,
  onCheckboxToggle,
  isFirst = false,
  isLast = false,
  selectionMode = false,
  selectedItem = false,
  titleKey = '',
  fallbackKeys = [''],
  showCountryCode = false,
}) => {
  const getDisplayTitle = (data: any): string => {
    if (data[titleKey]) return data[titleKey];
    for (const key of fallbackKeys) {
      if (data[key]) return data[key];
    }

    return 'N/A';
  };

  const selectedCustomerIds = useAppSelector(getSelectedItemIds);

  const status: any[] = ['PENDING', 'VISITED'];

  const isSelected = selectedCustomerIds?.includes(
    customer?.beatPlanScheduleCustomerId
  );

  return (
    <div
      className={`customer-list-card ${isFirst ? 'first-card' : ''} ${
        isLast ? 'last-card' : ''
      }`}
      onClick={() =>
        selectionMode
          ? onCheckboxToggle?.(customer?.beatPlanScheduleCustomerId)
          : onCustomerSelect?.(customer?.beatPlanScheduleCustomerId)
      }
    >
      {selectionMode && (
        <img
          src={isSelected ? SVGS.CircleSelected : SVGS.CircleUnselected}
          width={28}
          height={28}
          alt="checkbox"
        />
      )}
      <div
        className={`customer-list-card-content ${
          isLast ? 'last-card-margin' : ''
        }`}
      >
        <Avatar
          profileUrl=""
          id={customer?.beatPlanScheduleCustomerId}
          title={getDisplayTitle(customer)}
          size={36}
          style={{ marginRight: '12px' }}
        />

        <div className="customer-details">
          <div>
            <div className="customer-details-card">
              <span className="customer-details-name font-semibold">
                {getDisplayTitle(customer)}
              </span>
              <VisitTag status={status[Math.round(Math.random())]} />
            </div>

            <span className="customer-details-phone font-regular">
              <img src={SVGS.PhoneIcon} width={8} />
              {customer?.phone ? `+${customer?.phone}` : 'N/A'}
            </span>
          </div>
          <ArrowRight color="#8C8C8C" width={16} />
        </div>
      </div>
    </div>
  );
};
