import {
  getPaginationKey,
  getWorkspaceId,
  useAppSelector,
  useLazyListMessageBotsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';

export const useMessageBots = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);

  const [listBotsAPI, listBotsAPIResponse] = useLazyListMessageBotsQuery();

  useEffect(() => {
    listBotsAPI({
      sellerWorkspaceId: workspaceId,
      includeAdditionalSettings: true,
      includeAnalytics: true,
      take: pageSize,
    });
  }, [pageSize]);

  console.log('listBotsAPIResponse: ', listBotsAPIResponse);

  return {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    listBotsAPIResponse,
  };
};
