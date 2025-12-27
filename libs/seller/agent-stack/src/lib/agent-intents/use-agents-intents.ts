import React, { useState, useEffect } from 'react';
import { IntentListType } from './interface';
import { toast } from 'react-toastify';
import {
  getWorkspaceId,
  useAppSelector,
  useDeleteCustomIntentMutation,
  useLazyGetCustomIntentsQuery,
  useUpdateCustomIntentMutation,
} from '@zonofi/seller-rtk-store';

export const useAgentsIntents = () => {
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);
  const [inputList, setInputList] = useState<IntentListType>({
    id: '',
    title: '',
    type: '',
    description: '',
  });
  const [getCustomIntents, getCustomIntentsResponse] =
    useLazyGetCustomIntentsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [deleteCustomIntent, deleteCustomIntentResponse] =
    useDeleteCustomIntentMutation();
  const [updateCustomIntent, updateCustomIntentResponse] =
    useUpdateCustomIntentMutation();

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const updateNewIntentState = () => {
    setInputList({
      id: '',
      title: '',
      type: '',
      description: '',
    });
    setIntentLists((prev) => prev.filter((item) => item.id !== 'new'));
  };

  const deleteIntent = () => {
    if (inputList.id === 'new') {
      updateNewIntentState();
      return;
    }
    deleteCustomIntent({ sellerWorkspaceId: workspaceId });
  };
  useEffect(() => {
    if (updateCustomIntentResponse?.isSuccess) {
      toast.success('Intent saved successfully');
    } else if (updateCustomIntentResponse?.isError) {
      toast.error('Error while saving intent');
    }
  }, [updateCustomIntentResponse]);

  const updateIntent = () => {
    updateCustomIntent({
      body: {
        ...(inputList?.id !== 'new' ? { id: inputList.id } : {}),
        name: inputList.title,
        prompt: inputList.description,
        workspaceId: workspaceId,
      },
      params: { sellerWorkspaceId: workspaceId },
    });
  };

  useEffect(() => {
    getCustomIntents({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  useEffect(() => {
    if (deleteCustomIntentResponse?.isSuccess) {
      toast.success('Intent deleted successfully');
    } else if (deleteCustomIntentResponse?.isError) {
      toast.error('Error while deleting intent');
    }
  }, [deleteCustomIntentResponse]);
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
      type: 'Default',
      description:
        'Searches transactions by date, amount, type, customer, invoice number',
    },
    {
      id: 'Unknown',
      title: 'Unknown',
      type: 'Default',
      description:
        'Guides user to edit/delete/void with rules + reasons (like line items exist).',
    },
  ];
  const [intentslist, setIntentLists] =
    useState<IntentListType[]>(dummyIntents);
  useEffect(() => {
    if (getCustomIntentsResponse?.isSuccess && getCustomIntentsResponse?.data) {
      const customIntentList = getCustomIntentsResponse?.data?.map((item) => {
        return {
          id: item?.id,
          title: item?.name,
          description: item?.prompt,
          type: 'Custom',
        };
      });
      setIntentLists([...dummyIntents, ...customIntentList]);
    }
  }, [getCustomIntentsResponse]);

  console.log('intentslist', intentslist);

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
    deleteIntent,
    updateIntent,
    setIntentLists,
    updateNewIntentState,
  };
};
