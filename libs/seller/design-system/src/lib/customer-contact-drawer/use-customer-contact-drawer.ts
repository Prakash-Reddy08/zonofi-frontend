import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

export const useCustomerContactDrawer = () => {
  const inputFiledsList = [
    {
      label: 'Display Name',
      required: true,
      value: '',
    },
    {
      label: 'Profile Name',
      required: true,
      value: '',
    },
    {
      label: 'Mobile Number',
      required: true,
      value: '',
    },
    {
      label: 'Email',
      required: false,
      value: '',
    },
  ];
  const communicationTag = [
    {
      text: 'Order',
      icon: SHARED_SVGS?.Order,
      status: false,
      para: 'If enabled, the contact will receive order messages (confirmation, status, delivery updates).',
    },
    {
      text: 'Campaign',
      icon: SHARED_SVGS?.Order,
      status: false,
      para: 'If enabled, the contact will receive catalogue messages (products, prices, offers, new stock).',
    },
    {
      text: 'Order',
      icon: SHARED_SVGS?.Order,
      status: false,
      para: 'If enabled, the contact will receive finance messages (invoices, payment links, receipts, dues reminders).',
    },
  ];
  return {
    inputFiledsList,
    communicationTag,
  };
};
