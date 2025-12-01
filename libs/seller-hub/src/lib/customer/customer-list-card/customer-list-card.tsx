/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import './customer-list-card.scss';
import {
  ThreadListChannel,
  dispatch,
  getCatalogDownloadStatus,
  getSelectedItemIds,
  updateSelectedItemIds,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { SVGS } from '../../assets';
import { Avatar, SpinnerLoader } from '../../components';
import { VisitTag } from './visit-tag';
import { useNetworkContext } from '../../network';
import { ReactComponent as ArrowRight } from '@zonofi/svg-icons/arrow_right.svg';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { ReactComponent as Checkbox } from '@zonofi/svg-icons/checkbox.svg';
import { ReactComponent as Checked } from '@zonofi/svg-icons/checked.svg';

interface Customer {
  id: string;
  customerName: string;
  companyName: string;
  phone?: string;
  activity?: ThreadListChannel;
}

interface CustomerListCardProps {
  customer: Customer;
  onCheckboxToggle?: (customer: string) => void;
  onCustomerSelect?: (
    customer: string,
    customerName: string,
    companyName: string,
    mobile?: string
  ) => void;
  isFirst?: boolean;
  isLast?: boolean;
  selectionMode?: boolean;
  selectedItem?: boolean;
  titleKey?: string;
  fallbackKeys?: string[];
  showCountryCode?: boolean;
  downloadStatus?: boolean;
  customerCardRef?: React.MutableRefObject<HTMLDivElement>;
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
  downloadStatus = false,
  customerCardRef = null,
}) => {
  const getDisplayTitle = (data: any): string => {
    if (data[titleKey]) return data[titleKey];
    for (const key of fallbackKeys) {
      if (data[key]) return data[key];
    }

    return 'N/A';
  };

  const { networkStatus } = useNetworkContext();

  const selectedCustomerIds = useAppSelector(getSelectedItemIds);
  const customerCatalogDownloadStatus = useAppSelector(
    getCatalogDownloadStatus
  );

  console.log('customerCatalogDownloadStatus', customerCatalogDownloadStatus);

  const status: any[] = ['PENDING', 'VISITED'];

  const isSelected = selectedCustomerIds?.includes(customer?.id);

  return (
    <div
      ref={customerCardRef}
      className={`customer-list-card ${isFirst ? 'first-card' : ''} ${
        isLast ? 'last-card' : ''
      } `}
      onClick={() => {
        if (selectionMode) {
          onCheckboxToggle?.(customer?.id);
        } else {
          onCustomerSelect?.(
            customer?.id,
            customer?.customerName || customer?.companyName,
            customer?.companyName,
            customer?.phone
          );
        }
      }}
    >
      {selectionMode &&
        (isSelected ||
        customerCatalogDownloadStatus?.[customer?.id]?.catalog ? (
          <Checked
            className="customer-list-card-checkbox"
            color={`${customerCatalogDownloadStatus?.[customer?.id]?.catalog ? '#f0f0f0' : '#000000'}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              !customerCatalogDownloadStatus?.[customer?.id]?.catalog &&
                dispatch(updateSelectedItemIds(customer?.id));
            }}
          />
        ) : (
          <Checkbox
            className="customer-list-card-checkbox"
            color={'#8C8C8C'}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              dispatch(updateSelectedItemIds(customer?.id));
            }}
          />
        ))}
      <div
        className={`customer-list-card-content ${
          isLast ? 'last-card-margin' : ''
        }`}
      >
        <Avatar
          profileUrl=""
          id={customer?.id}
          title={getDisplayTitle(customer)}
          size={36}
          style={{ marginRight: '12px' }}
        />

        <div className={`customer-details ${isFirst ? 'first-child' : ''}`}>
          <div>
            <div className="customer-details-card">
              <span className="customer-details-name font-semibold">
                {getDisplayTitle(customer)}
              </span>
              <VisitTag
                status={status[customer?.activity?.visitedAt ? 1 : 0]}
              />
            </div>

            <span className="customer-details-phone font-regular">
              <img src={SVGS.PhoneIcon} width={8} />
              {customer?.phone ? `+${customer?.phone}` : 'N/A'}
            </span>
          </div>
          <div className="customer-details-actions">
            {customerCatalogDownloadStatus?.[customer.id]?.catalog && (
              <DownloadIcon color="#8C8C8C" width={16} />
            )}
            {!downloadStatus && networkStatus && (
              <SpinnerLoader color="#32A7E8" size={16} />
            )}
            <ArrowRight color="#8C8C8C" width={16} />
          </div>
        </div>
      </div>
    </div>
  );
};
