import {
  getPaginationKey,
  getWorkspace,
  useAppSelector,
  getSearchKey,
  useLazyListMessageBotsQuery,
  ColumnConfig,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import React, { useEffect, useMemo, useState } from 'react';

export const useBotList = () => {
  const workspace = useAppSelector(getWorkspace);
  const [listBotsAPI, listBotsAPIResponse] = useLazyListMessageBotsQuery();
  const pagination: any = useAppSelector(getPaginationKey);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);
  const searchText = useAppSelector(getSearchKey);
  const [searchSelectBotDrawerOpen, setSearchSelectBotDrawerOpen] =
    useState(false);

  const endRecord = useMemo(() => {
    if (
      listBotsAPIResponse?.data?.meta &&
      listBotsAPIResponse?.data?.meta?.skip +
        listBotsAPIResponse?.data?.meta?.take >
        listBotsAPIResponse?.data?.meta?.total
    ) {
      return listBotsAPIResponse?.data?.meta?.total;
    } else if (listBotsAPIResponse?.data?.meta) {
      return (
        listBotsAPIResponse?.data?.meta?.skip +
        listBotsAPIResponse?.data?.meta?.take
      );
    } else {
      return 0;
    }
  }, [listBotsAPIResponse]);

  useEffect(() => {
    listBotsAPI({
      sellerWorkspaceId: workspace.id,
      includeAdditionalSettings: true,
      includeAnalytics: true,
      take: pageSize,
      isPlatForm: false,
      skip: (pageNo - 1) * pageSize,
    });
  }, [pageNo, pageSize]);

  const handleListBotSearchAPI = (status: boolean) => {
    listBotsAPI({
      sellerWorkspaceId: workspace.id,
      includeAdditionalSettings: true,
      includeAnalytics: true,
      take: pagination,
      ...(searchText && status ? { search: searchText } : {}),
      isPlatForm: false,
      skip: (pageNo - 1) * pagination,
    });
  };

  const handleKeyEnter = () => {
    handleListBotSearchAPI(true);
  };
  const onCancelSearch = () => {
    handleListBotSearchAPI(false);
  };

  const columnConfig: Record<any, ColumnConfig> = {
    botName: {
      name: 'Bot Name',
      isComponent: true,
    },
    trigger: {
      name: 'Triggers',
    },

    status: {
      name: 'Status',
    },
    action: {
      name: 'Action',
      field: 'component',
      alignment: 'flex-end',
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    ''
  );

  return {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    endRecord,
    listBotsAPIResponse,
    searchSelectBotDrawerOpen,
    setSearchSelectBotDrawerOpen,
    handleKeyEnter,
    onCancelSearch,
    columns,
  };
};
