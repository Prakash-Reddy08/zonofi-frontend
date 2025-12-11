import { getConfigValue } from '@zonofi/common';
import {
  getActionToastData,
  getPaginationKey,
  getRefreshToken,
  getSearchKey,
  getToken,
  getWorkspaceId,
  useAppSelector,
  useDeleteMessageBotMutation,
  useLazyListMessageBotsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useMessageBots = () => {
  const [params] = useSearchParams();
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);
  const searchText = useAppSelector(getSearchKey);
  const token = useAppSelector(getToken);
  const refreshToken = useAppSelector(getRefreshToken);
  // const tabs = ['Default', 'Custom Flows'];
  const tabs = [
    { tabName: 'Default', tabWidth: 100 },
    { tabName: 'Custom Flows', tabWidth: 130 },
  ];
  const queryTab = params.get('tab');
  const [selectedTab, setSelectedTab] = useState(0);

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);
  const actionToastData = useAppSelector(getActionToastData);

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
      }.zotok.ai/typebots/create?token=${token}&refreshToken=${refreshToken}&workspaceId=${workspaceId}`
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

  const handleListBotSearchAPI = (status: boolean) => {
    listBotsAPI({
      sellerWorkspaceId: workspaceId,
      includeAdditionalSettings: true,
      includeAnalytics: true,
      take: pagination,

      ...(searchText && status ? { search: searchText } : {}),
      ...(selectedTab === 0 && { isPlatForm: true }),
      skip: (pageNo - 1) * pagination,
    });
  };

  const handleKeyEnter = () => {
    handleListBotSearchAPI(true);
  };
  const onCancelSearch = () => {
    handleListBotSearchAPI(false);
  };

  useEffect(() => {
    if (queryTab === '1') {
      setSelectedTab(1);
    }
  }, [queryTab]);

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
    handleKeyEnter,
    onCancelSearch,
    actionToastData,
  };
};
