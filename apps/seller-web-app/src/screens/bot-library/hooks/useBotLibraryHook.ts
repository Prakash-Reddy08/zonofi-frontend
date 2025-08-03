import React, { useState } from 'react';

export const useBotLibraryHook = () => {
  const [showPaymentBotModal, setshowPaymentBotModal] = useState(false);
  const dummyBotLibraryList = [
    {
      header: 'Payment Reminder',
      tag: 'Category',
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
      clone: false,
    },
    {
      header: 'Payment Reminder',
      tag: 'Category',
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
      clone: false,
    },
    {
      header: 'Payment Reminder',
      tag: 'Category',
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
      clone: false,
    },
    {
      header: 'Payment Reminder',
      tag: 'Category',
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
      clone: false,
    },
    {
      header: 'Payment Reminder',
      tag: 'Category',
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
      clone: false,
    },
    {
      header: 'Payment Reminder',
      tag: 'Category',
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
      clone: false,
    },
    {
      header: 'Payment Reminder',
      tag: 'Category',
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
      clone: false,
    },
  ];
  const preRequisitesList = [
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
  ];
  return {
    dummyBotLibraryList,
    showPaymentBotModal,
    setshowPaymentBotModal,
    preRequisitesList,
  };
};
