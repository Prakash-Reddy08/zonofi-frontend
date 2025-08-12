import {
  dispatch,
  getActionToastData,
  getWorkspaceId,
  MultiToastType,
  updateActionToastData,
  useAppSelector,
  useLazyCloneMessageBotsQuery,
  useLazyListMessageBotsQuery,
} from '@zonofi/seller-rtk-store';
import React, { useState, useEffect } from 'react';
import { BotLibraryList } from '../Interface/bot-library';

export const useBotLibraryHook = () => {
  const [showPaymentBotModal, setshowPaymentBotModal] = useState(false);
  const [listBotsAPI, listBotsAPIResponse] = useLazyListMessageBotsQuery();
  const [cloneMessageBot, cloneMessageBotResponse] =
    useLazyCloneMessageBotsQuery();
  const [botLibraryList, setBotLibraryList] = useState<BotLibraryList[]>([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedTemplate, setSelectedTemplate] = useState({
    templateId: '',
    templateName: '',
  });

  const actionToastData = useAppSelector(getActionToastData);

  useEffect(() => {
    listBotsAPI({
      sellerWorkspaceId: workspaceId,
      includeAdditionalSettings: true,
      includeAnalytics: true,
      isPlatForm: true,
      isTemplate: true,
      // take: pageSize,
      // isPlatForm: selectedTab === 0 ? true : false,
      // skip: (pageNo - 1) * pageSize,
    });
  }, []);

  useEffect(() => {
    if (cloneMessageBotResponse?.isSuccess) {
      setshowPaymentBotModal(false);
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `${selectedTemplate?.templateName} Bot Cloned Successfully`,
          description: 'Bot Clone has been successfully created',
          type: MultiToastType.SUCCESS,
        }),
      );
    }
  }, [cloneMessageBotResponse]);

  const cloneBotAPI = () => {
    cloneMessageBot({
      templateId: selectedTemplate?.templateId,
      params: {
        sellerWorkspaceId: workspaceId,
        workspaceId: workspaceId,
      },
    });
  };

  useEffect(() => {
    if (listBotsAPIResponse?.isSuccess) {
      const updateBotLibraryList = listBotsAPIResponse?.data?.data?.map(
        (eachBot) => {
          return {
            id: eachBot?.id,
            icon: eachBot?.icon ?? '',
            header: eachBot?.name ?? '',
            description: eachBot?.description ?? '',
            tag: eachBot?.tags ?? [],
            clone: eachBot?.isClosed,
          };
        },
      );
      setBotLibraryList(updateBotLibraryList);
    }
  }, [listBotsAPIResponse]);

  const preRequisitesList = [
    'Edit and customize the workflow using our drag-and-drop builder',
    'Modify triggers, conditions, and actions to match your needs',
    'Test and deploy your personalized automation',
  ];
  return {
    botLibraryList,
    showPaymentBotModal,
    setshowPaymentBotModal,
    preRequisitesList,
    cloneBotAPI,
    selectedTemplate,
    setSelectedTemplate,
    actionToastData,
  };
};
