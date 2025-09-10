import { Skeleton } from '@mui/material';
import { CustomerSearchResponse } from '@zonofi/seller-rtk-store';
import { ZoButton } from '@zonofi/zo-components';
import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const GrowCustomerInfoTab: React.FC<{
  customerData: CustomerSearchResponse;
  updateCustomerDetails: (key: string, val: any) => void;
  isLoading: boolean;
  isLoadingSave: boolean;
  onSave: () => void;
}> = ({
  customerData,
  updateCustomerDetails,
  isLoading,
  onSave,
  isLoadingSave,
}) => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');

  const otherDetails = useMemo(
    () => [
      {
        label: 'Phone No. 2',
        value: customerData?.invite?.phone2 || '',
        name: 'phone2',
      },
      {
        label: 'Cust. Code',
        value: customerData?.distributorCode || '',
        name: 'distributorCode',
      },
      // {
      //   label: 'Language',
      //   value: customerData?.languageCode
      //     ? customerData.languageCode === 'en'
      //       ? 'English'
      //       : 'Hindi'
      //     : '-' || '',
      //   name: 'languageCode',
      // },
      {
        label: 'Source',
        value: customerData?.importSource || '',
        name: 'importSource',
      },
      {
        label: 'GST Number',
        value: customerData?.gstin || '',
        name: 'gstin',
      },
      {
        label: 'CST Number',
        value: customerData?.CSTNumber || '',
        name: 'CSTNumber',
      },
      {
        label: 'Credit Limit',
        value: customerData?.grossCreditLimit || '',
        name: 'grossCreditLimit',
      },
      {
        label: 'Credit Days',
        value: '',
        name: '',
      },
      {
        label: 'Price List',
        value: '',
        name: '',
      },
    ],
    [customerData]
  );

  const address = useMemo(
    () => [
      {
        label: 'Physical Address',
        value:
          `${Object.values(customerData?.physicalAddress || {}).join(', ')}` ||
          '',
        name: '',
      },
      {
        label: 'Shipping Address',
        value:
          `${Object.values(customerData?.shippingAddress || {}).join(', ')}` ||
          '',
        name: '',
      },
    ],
    [customerData]
  );

  const onBlur = (key: string, val: any) => {
    console.log('key, val: ', key, val);
    switch (key) {
      case 'phone2':
        let newKey = 'invite';
        let newVal = {
          ...customerData?.invite,
          phone2: val,
        };
        updateCustomerDetails(newKey, newVal);
        return;
      default:
        updateCustomerDetails(key, val);
        return;
    }
  };

  console.log('customerData: ', customerData);

  return (
    <div className="grow-customer-details-info-tab">
      <span className="primary-font-semibold seller-font-size-regular grow-customer-details-grey-color">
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
                  name={i?.name}
                  disabled={false}
                  onBlur={onBlur}
                  isLoading={isLoading}
                  maxLength={i?.name === 'phone2' ? 10 : undefined}
                />
              </div>
            );
          })}
        </div>
        <div className="grow-customer-details-info-column"></div>
      </div>
      <span className="primary-font-semibold seller-font-size-regular grow-customer-details-grey-color">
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
                  name={i?.name}
                  disabled={true}
                  onBlur={onBlur}
                  isLoading={isLoading}
                />
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <ZoButton
          onClick={onSave}
          label={'Save Changes'}
          variant="primary"
          size="small"
          isLoading={isLoadingSave}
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
  onBlur,
  isLoading,
  maxLength,
}: {
  name: string;
  inputVal: string;
  onBlur: (key: string, val: string) => void;
  disabled?: boolean;
  minWidth?: number;
  isLoading: boolean;
  maxLength?: number;
}) => {
  const [val, setVal] = useState('');

  useEffect(() => {
    if (inputVal) {
      setVal(inputVal);
    }
  }, [inputVal]);

  if (isLoading) {
    return (
      <Skeleton
        animation="wave"
        variant="text"
        width={170}
        height={16}
        sx={{ padding: '3px 0' }}
      />
    );
  }

  return (
    <input
      value={val}
      name={name}
      disabled={disabled}
      maxLength={maxLength}
      onChange={(e) => setVal(e?.target?.value)}
      onBlur={(e) => onBlur(name, e?.target?.value)}
      className="primary-font-regular seller-font-size-regular"
    />
  );
};
