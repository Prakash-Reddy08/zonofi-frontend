import {
  getPaginationKey,
  getWorkspaceId,
  useAppSelector,
  useLazyListMessageBotsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';

export const useMessageBots = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);

  const [listBotsAPI, listBotsAPIResponse] = useLazyListMessageBotsQuery();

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

  useEffect(() => {
    listBotsAPI({
      sellerWorkspaceId: workspaceId,
      includeAdditionalSettings: true,
      includeAnalytics: true,
      take: pageSize,
      skip: (pageNo - 1) * pageSize,
    });
  }, [pageNo, pageSize]);

  console.log('listBotsAPIResponse: ', listBotsAPIResponse);

  return {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    endRecord,
    listBotsAPIResponse,
  };
};
