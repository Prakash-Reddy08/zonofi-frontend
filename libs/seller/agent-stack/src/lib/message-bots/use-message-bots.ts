import { getConfigValue } from '@zonofi/common';
import {
  getPaginationKey,
  getToken,
  getWorkspaceId,
  useAppSelector,
  useDeleteMessageBotMutation,
  useLazyListMessageBotsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';

export const useMessageBots = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);
  const token = useAppSelector(getToken);
  const tabs = ['Default', 'Created by you'];

  const [selectedTab, setSelectedTab] = useState(0);

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);

  const [listBotsAPI, listBotsAPIResponse] = useLazyListMessageBotsQuery();
  const [deleteMessageBotAPI, deleteMessageBotAPIResponse] =
    useDeleteMessageBotMutation();
  const endRecord = useMemo(() => {
    if (
      listBotsAPIResponse?.data?.meta?.skip +
        listBotsAPIResponse?.data?.meta?.take >
      listBotsAPIResponse?.data?.meta?.total
    ) {
      return listBotsAPIResponse?.data?.meta?.total;
    }
    return (
      listBotsAPIResponse?.data?.meta?.skip +
      listBotsAPIResponse?.data?.meta?.take
    );
  }, [listBotsAPIResponse]);

  const onCreateNewBot = () => {
    window.open(
      `https://botbuilder${
        getConfigValue('APP_ENV') === 'PROD' ? '' : '-qa'
      }.zotok.ai/typebots/create?token=${token}`
    );
  };

  useEffect(() => {
    listBotsAPI({
      sellerWorkspaceId: workspaceId,
      includeAdditionalSettings: true,
      includeAnalytics: true,
      take: pageSize,
      ...(selectedTab === 0 && { isPlatForm: true }),

      skip: (pageNo - 1) * pageSize,
    });
  }, [pageNo, pageSize, selectedTab]);

  console.log('listBotsAPIResponse: ', listBotsAPIResponse);
  const deleteMessageBot = (id: string) => {
    deleteMessageBotAPI({
      id,
      sellerWorkspaceId: workspaceId,
    });
  };
  useEffect(() => {
    if (deleteMessageBotAPIResponse.isSuccess) {
      listBotsAPI({
        sellerWorkspaceId: workspaceId,
        includeAdditionalSettings: true,
        includeAnalytics: true,
        take: pageSize,
        skip: 0,
      });
    }
  }, [deleteMessageBotAPIResponse]);
  return {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    endRecord,
    listBotsAPIResponse,
    onCreateNewBot,
    tabs,
    deleteMessageBot,
    selectedTab,
    setSelectedTab,
  };
};
