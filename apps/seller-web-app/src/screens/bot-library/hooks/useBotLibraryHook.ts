import {
  getWorkspaceId,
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
            description: eachBot?.name ?? '',
            tag: eachBot?.tags ?? [],
            clone: eachBot?.isClosed,
          };
        }
      );
      setBotLibraryList(updateBotLibraryList);
    }
  }, [listBotsAPIResponse]);

  const preRequisitesList = [
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
  ];
  return {
    botLibraryList,
    showPaymentBotModal,
    setshowPaymentBotModal,
    preRequisitesList,
    cloneBotAPI,
    setSelectedTemplate,
  };
};
