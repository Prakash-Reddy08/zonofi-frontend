import { SVGS } from '@zonofi/commerce-design-system';
import { titleTruncate } from '@zonofi/common';
import { ColumnConfig, CustomerData, Location } from '@zonofi/seller-rtk-store';
import { CustomSvg } from '@zonofi/shared';
import React from 'react';

export const cfaColumnConfig: Record<any, ColumnConfig> = {
  cfa: {
    name: 'CFA Name & Code',
    field: 'multiLine',
  },
  status: {
    name: 'Status',
    field: 'customerListStatusTag',
  },
  mobile: {
    name: 'Mobile Number',
  },
  city: {
    name: 'City',
  },
  state: {
    name: 'State',
  },
  pincode: {
    name: 'Pincode',
  },
  action: {
    name: '',
    isComponent: true,
  },
};

export const customerColumnConfig: Record<any, ColumnConfig> = {
  customer: {
    name: 'Customer Name',
  },
  status: {
    name: 'Status',
    field: 'customerListStatusTag',
  },
  code: {
    name: 'Customer Code',
  },
  mobile: {
    name: 'Mobile Number',
  },
  action: {
    name: '',
    isComponent: true,
  },
};

export const getCfaData = (
  cfas: Location[],
  onRemote: (val: Location) => any
) => {
  return cfas?.map((item) => {
    return {
      cfa: [item?.supplierName, item?.fulfillmentLocationCode],
      status: {
        isActive: item?.isActive,
      },
      mobile: item.phone ?? '-',
      city: item?.cityName ?? '-',
      state: titleTruncate(item?.state ?? '-', 15),
      pincode: item?.postalCode ?? '-',

      action: (
        <div onClick={() => onRemote(item)} style={{ cursor: 'pointer' }}>
          <CustomSvg svg={SVGS.DeleteIcon} colors={{ fill: 'red' }} />
        </div>
      ),
    };
  });
};

export const getCustomerData = (
  cfas: CustomerData[],
  onRemove: (val: CustomerData) => any
) => {
  return cfas?.map((item) => {
    return {
      customer: item?.companyName || '-',
      status: {
        isActive: item.isActive,
      },
      code: item?.distributorCode || '-',
      mobile: item?.phone,
      action: (
        <div onClick={() => onRemove(item)} style={{ cursor: 'pointer' }}>
          <CustomSvg svg={SVGS.DeleteIcon} colors={{ fill: 'red' }} />
        </div>
      ),
    };
  });
};
