import React, { useState } from 'react';
import { IntentListType } from './interface';

export const useAgentsIntents = () => {
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const dummyIntents = [
    {
      id: 'Welcome',
      title: 'Welcome',
      type: 'Default',
      description: 'Welcome intent to greet the user',
    },
    {
      id: 'Order',
      title: 'Order',
      type: 'Default',
      description:
        'Explains codes like INV/PINV/CN/DN and whether it’s debit/credit.',
    },
    {
      id: 'Campaign',
      title: 'Campaign',
      type: 'noDefault',
      description:
        'Searches transactions by date, amount, type, customer, invoice number',
    },
  ];
  const [intentslist, setIntentLists] =
    useState<IntentListType[]>(dummyIntents);
  const [inputList, setInputList] = useState<IntentListType>({
    id: '',
    title: '',
    type: '',
    description: '',
  });
  const [warningModal, setWarningModal] = useState({
    open: false,
    heading: '',
    description: '',
    onClick: () => {},
    varient: '',
  });

  return {
    totalCount,
    setTotalCount,
    startRecord,
    setStartRecord,
    endRecord,
    setEndRecord,
    pageSize,
    setPageSize,
    pageNo,
    setPageNo,
    onSelectPage,
    intentslist,
    inputList,
    setInputList,
    warningModal,
    setWarningModal,
  };
};
