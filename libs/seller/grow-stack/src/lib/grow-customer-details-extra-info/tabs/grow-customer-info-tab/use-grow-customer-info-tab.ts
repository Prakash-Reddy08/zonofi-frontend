import {
  CustomerSearchResponse,
  useLazyGetAllStatesQuery,
} from '@zonofi/seller-rtk-store';
import { key } from 'localforage';
import { camelCase, startCase } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import {
  physicalAddressFieldOrderMap,
  shippingAddressFieldOrderMap,
} from '../../../constants';

export const useGrowCustomerInfoTab = ({
  customerData,
  updateCustomerDetails,
}: {
  customerData: CustomerSearchResponse;
  updateCustomerDetails: (key: string, val: any, key2?: string) => void;
}) => {
  const [getStatesAPI, getStatesAPIResponse] = useLazyGetAllStatesQuery();
  const [stateOptions, setStateOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);
  const [stateLookup, setStateLookup] = useState<Record<string, string>>({});
  const [showShippingAddress, setShowShippingAddress] = useState<boolean>(true);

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
        type: 'number',
      },
      {
        label: 'Credit Days',
        value: customerData?.creditLimitPeriod || '',
        name: 'creditLimitPeriod',
        type: 'number',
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

  const physicalAddress = useMemo(
    () =>
      [
        ...Object.entries(
          customerData?.physicalAddress ?? { address1: '', address2: '' }
        ).map(([key, value]) => ({
          label: startCase(camelCase(key)),
          value: value || '',
          name: key,
          disabled: false,
          order: physicalAddressFieldOrderMap[key],
        })),
        {
          label: 'Pincode',
          value: customerData?.postalCode || '',
          name: 'postalCode',
          disabled: false,
          order: physicalAddressFieldOrderMap['postalCode'],
        },
        {
          label: 'City',
          value: customerData?.cityName || '',
          name: 'city',
          disabled: false,
          order: physicalAddressFieldOrderMap['city'],
        },
        {
          label: 'State',
          value: customerData?.stateDetails?.stateCode || '',
          name: 'stateCode',
          disabled: false,
          order: physicalAddressFieldOrderMap['stateCode'],
        },
        {
          label: 'Country Code',
          value: customerData?.shippingAddress?.countryCode || '',
          name: 'countryId',
          disabled: true,
          order: physicalAddressFieldOrderMap['countryId'],
        },
      ].sort((a, b) => a.order - b.order),
    [customerData]
  );
  const shippingAddress = useMemo(
    () =>
      Object.entries(
        customerData?.shippingAddress ??
          ({} as {
            shippingAddress1: string;
            shippingAddress2: string;
            pincode: string;
            city: string;
            state: string;
            countryCode: string;
          })
      )
        ?.map(([key, value]) => ({
          label: startCase(camelCase(key)),
          value: value || '',
          name: key,
          order: shippingAddressFieldOrderMap[key],
          ...(key?.includes('country') ? { disabled: true } : {}),
        }))
        .sort((a, b) => a.order - b.order),
    [customerData?.shippingAddress]
  );

  const onBlur = (key: string, val: any, key2?: string) => {
    console.log('key, val: ', key, val);
    switch (key) {
      case 'phone2':
        let newKey = 'invite';
        let newVal = {
          ...customerData?.invite,
          phone2: `091${val}`,
        };
        updateCustomerDetails(newKey, newVal, key2);
        return;
      case 'isActive':
        newKey = 'invite';
        newVal = {
          ...customerData?.invite,
          isActive: val,
        };
        updateCustomerDetails(newKey, newVal, key2);
        return;
      default:
        updateCustomerDetails(key, val, key2);
        return;
    }
  };

  useEffect(() => {
    if (customerData && customerData?.shippingAddress) {
      let defaultShippingAddress = true;
      Object.entries(customerData?.shippingAddress)
        ?.filter(([key, val]) => key !== 'countryCode')
        ?.forEach(([key, val]) => {
          if (val && val?.length > 0) {
            defaultShippingAddress = false;
            return;
          }
        });
      if (defaultShippingAddress) {
        setShowShippingAddress(false);
      }
    }
  }, [customerData?.shippingAddress]);

  useEffect(() => {
    getStatesAPI();
  }, []);

  useEffect(() => {
    if (getStatesAPIResponse?.isSuccess) {
      const stateListLookup: Record<string, string> = {};
      const list: {
        value: string;
        label: string;
      }[] = [];
      getStatesAPIResponse?.data?.forEach((state) => {
        if (state?.name && state?.stateCode) {
          list.push({
            label: state?.name,
            value: state?.stateCode,
          });
          stateListLookup[state.stateCode] = state.name;
          stateListLookup[state.name] = state.stateCode;
        }
      });
      setStateLookup(stateListLookup);
      setStateOptions(list);
    }
  }, [getStatesAPIResponse]);

  return {
    otherDetails1,
    otherDetails2,
    onBlur,
    physicalAddress,
    shippingAddress,
    showShippingAddress,
    setShowShippingAddress,
    stateOptions,
    stateLookup,
  };
};
