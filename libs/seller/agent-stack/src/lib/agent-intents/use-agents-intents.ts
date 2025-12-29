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
import { SHARED_SVGS } from '@zonofi/shared';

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
  const [drawerState, setDrawerState] = useState(false);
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

  const deleteIntent = (id: string) => {
    if (inputList.id === 'new') {
      updateNewIntentState();
      return;
    }
    deleteCustomIntent({ sellerWorkspaceId: workspaceId, id: id });
  };
  useEffect(() => {
    if (updateCustomIntentResponse?.isSuccess) {
      toast.success('Intent saved successfully');
      getCustomIntentsListFn();
      setInputList({
        id: '',
        title: '',
        type: '',
        description: '',
      });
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

  const getCustomIntentsListFn = () => {
    getCustomIntents({
      sellerWorkspaceId: workspaceId,
    });
  };

  useEffect(() => {
    getCustomIntentsListFn();
  }, []);

  useEffect(() => {
    if (deleteCustomIntentResponse?.isSuccess) {
      toast.success('Intent deleted successfully');
      getCustomIntentsListFn();
    } else if (deleteCustomIntentResponse?.isError) {
      toast.error('Error while deleting intent');
    }
  }, [deleteCustomIntentResponse]);

  const dummyIntents = [
    {
      id: 'Welcome',
      title: 'Welcome',
      type: 'Default',
      description: `**Purpose:** For greetings or initial queries.

**Example Queries:**
- "Hello, can you assist me?"
- "Hi, I need some help."

**Expected Behavior:**  
Classify the intent as welcome`,
    },

    {
      id: 'Order',
      title: 'Order',
      type: 'Default',
      description: `**Purpose:**
1. When the user wants details of their past orders or wants to reorder something they've purchased before.

**Example Queries:**
- "I want to reorder the items from my last purchase."
- "I would like to reorder the items from order #5678."
- "Can you share my order history for this month?"
- "Can I view my order details?"
- "Give me an update on the status of order #2222."

2. When the user wants to place a new order.

**Example Queries:**
- "I want to order 10 boxes of Achar Masala."
- "order milk - 20"
- "Rice 5kg SUG101 2kg"
- "Please create an order for 5 packets of biscuits."
- "Add apples to my cart"

3. When the user wants to modify an existing order.

**Example Queries:**
- "I need to change the quantity of my order #2345 to 10 items."
- "Can I add another product to my order #1234?"
- "Please update my order #5678 with a different shipping address."`,
    },

    {
      id: 'Payment',
      title: 'Payment',
      type: 'Default',
      description: `**Purpose:** Payment-related queries including method, amount, status, issues, etc.

**Example Queries:**
- "₹750 has been credited back to your account from DEF Pvt Ltd."
- Messages containing UPI, NEFT, wallet, debit/credit transaction details.

**Expected Behavior:**  
Classify the intent as payment_create`,
    },

    {
      id: 'Outstanding',
      title: 'Outstanding',
      type: 'Default',
      description: `**Purpose:** When the user asks about unpaid amounts or outstanding balances.

**Example Queries:**
- "How much is my outstanding balance?"
- "Please let me know the pending amount."

**Expected Behavior:**  
Classify the intent as outstanding`,
    },

    {
      id: 'Query',
      title: 'Query',
      type: 'Default',
      description: `**Purpose:** General questions about products, services, or discounts.

**Example Queries:**
- "What are your delivery timings?"
- "Is there any discount on amchur mdh masala?"
- "Give me ready information about chakli"
- "Can you tell me more about amul milk"

**Expected Behavior:**  
Classify the intent as query`,
    },

    {
      id: 'Unknown',
      title: 'Unknown',
      type: 'Default',
      description: '**Purpose:** If none of the above intents match.',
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
    drawerState,
    setDrawerState,
  };
};
