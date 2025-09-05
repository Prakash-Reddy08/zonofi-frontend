import {
  getWorkspaceId,
  useAppSelector,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import { ZoButton } from '@zonofi/zo-components';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const GrowCustomerInfoTab: React.FC = () => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');
  const workspaceId = useAppSelector(getWorkspaceId);

  const [getCustomerDetailsAPI, getCustomerDetailsAPIResponse] =
    useLazySearchCustomerQuery();

  const customerData = getCustomerDetailsAPIResponse?.data;

  const otherDetails = [
    {
      label: 'Phone No. 2',
      value: customerData?.invite?.phone2 || '',
    },
    {
      label: 'Cust. Code',
      value: customerData?.distributorCode || '',
    },
    {
      label: 'Language',
      value: customerData?.languageCode
        ? customerData.languageCode === 'en'
          ? 'English'
          : 'Hindi'
        : '-' || '',
    },
    {
      label: 'Source',
      value: customerData?.importSource || '',
    },
    {
      label: 'GST Number',
      value: customerData?.gstin || '',
    },
    {
      label: 'CST Number',
      value: customerData?.CSTNumber || '',
    },
    {
      label: 'Credit Limit',
      value: customerData?.grossCreditLimit || '',
    },
    {
      label: 'Credit Days',
      value: '',
    },
    {
      label: 'Price List',
      value: '',
    },
  ];

  const address = [
    {
      label: 'Physical Address',
      value:
        `${Object.values(customerData?.physicalAddress || {}).join(', ')}` ||
        '',
    },
    {
      label: 'Shipping Address',
      value:
        `${Object.values(customerData?.shippingAddress || {}).join(', ')}` ||
        '',
    },
  ];

  useEffect(() => {
    if (customerId) {
      getCustomerDetailsAPI({
        workspaceId: workspaceId,
        inviteId: customerId,
        includeInactive: true,
        includeCFA: false,
        includeTeamMembers: true,
      });
    }
  }, [customerId]);

  return (
    <div className="grow-customer-details-info-tab">
      <span className="primary-font-semibold seller-font-size-regular">
        Other Details
      </span>
      <div className="grow-customer-details-divider" />
      <div className="grow-customer-details-info-tab-container">
        <div className="grow-customer-details-info-column">
          {otherDetails?.map((i) => {
            return (
              <div>
                <span className="primary-font-semibold seller-font-size-regular grow-customer-details-span-black">
                  {i?.label}:
                </span>
                <Input
                  inputVal={i?.value?.toString()}
                  name={i?.label}
                  disabled={false}
                />
              </div>
            );
          })}
        </div>
        <div className="grow-customer-details-info-column"></div>
      </div>
      <span className="primary-font-semibold seller-font-size-regular">
        Address
      </span>
      <div className="grow-customer-details-divider" />
      <div className="grow-customer-details-info-tab-container">
        <div className="grow-customer-details-info-column">
          {address?.map((i) => {
            return (
              <div>
                <span className="primary-font-semibold seller-font-size-regular grow-customer-details-span-black">
                  {i?.label}:
                </span>
                <Input
                  inputVal={i?.value?.toString()}
                  name={i?.label}
                  disabled={true}
                  minWidth={300}
                />
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <ZoButton
          onClick={() => {}}
          label={'Save Changes'}
          variant="primary"
          size="small"
        />
      </div>
    </div>
  );
};

const Input = ({
  inputVal,
  disabled,
  name,
  minWidth,
}: {
  name: string;
  inputVal: string;
  disabled?: boolean;
  minWidth?: number;
}) => {
  const [val, setVal] = useState('');
  useEffect(() => {
    if (inputVal) {
      setVal(inputVal);
    }
  }, [inputVal]);
  return (
    <input
      value={val}
      name={name}
      disabled={disabled}
      onChange={(e) => setVal(e?.target?.value)}
      className="primary-font-regular seller-font-size-regular"
      style={
        minWidth
          ? {
              minWidth: `${minWidth}px`,
            }
          : {}
      }
    />
  );
};
