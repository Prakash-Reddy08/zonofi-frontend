import { CustomerSearchResponse } from '@zonofi/seller-rtk-store';
import { useMemo } from 'react';

export const useGrowCustomerInfoTab = ({
  customerData,
  updateCustomerDetails,
}: {
  customerData: CustomerSearchResponse;
  updateCustomerDetails: (key: string, val: any) => void;
}) => {
  const otherDetails1 = useMemo(
    () => [
      {
        label: 'Phone No. 2',
        value:
          (customerData?.invite?.phone2 &&
            `+91 ${customerData?.invite?.phone2?.slice(3)}`) ||
          '-',
        name: 'phone2',
        disabled: true,
      },
      {
        label: 'Cust. Code',
        value: customerData?.distributorCode || '',
        name: 'distributorCode',
        disabled: true,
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
    ],
    [customerData]
  );

  const otherDetails2 = useMemo(
    () => [
      {
        label: 'Lock Customer',
        value: !customerData?.invite?.isActive || false,
        name: 'isActive',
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
          phone2: `091${val}`,
        };
        updateCustomerDetails(newKey, newVal);
        return;
      case 'isActive':
        newKey = 'invite';
        newVal = {
          ...customerData?.invite,
          isActive: val,
        };
        updateCustomerDetails(newKey, newVal);
        return;
      default:
        updateCustomerDetails(key, val);
        return;
    }
  };

  return {
    otherDetails1,
    otherDetails2,
    onBlur,
    address,
  };
};
