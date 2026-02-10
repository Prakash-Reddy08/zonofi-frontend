import {
  dispatch,
  getThreadSummaryTimeRange,
  getWorkspaceId,
  ThreadSummaryTimeRange,
  updateGrowQueryType,
  useAppSelector,
  useLazyGetQueryTypesQuery,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';
import { getIsoWithMicroseconds } from '../../helpers';
import { ALL_ROUTES } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

const RANGE_TO_DAYS: Record<ThreadSummaryTimeRange, number> = {
  LAST_24_HOURS: 1,
  LAST_3_DAYS: 3,
  LAST_7_DAYS: 7,
  LAST_15_DAYS: 15,
  LAST_30_DAYS: 30,
  LAST_60_DAYS: 60,
};

export const useGrowQueries = () => {
  const navigate = useNavigate();
  const threadSummaryTimeRange = useAppSelector(getThreadSummaryTimeRange);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [queryAnalysisList, setQueryAnalysisList] = useState<
    {
      queryType: string;
      description: string;
      noOfThreads: number;
      replied: boolean;
      threads: {
        name: string;
        msg: string;
        startTime: string;
        endTime: string;
      }[];
    }[]
  >([]);

  const [getQueryTypesReq, getQueryTypesRes] = useLazyGetQueryTypesQuery();

  const getQueryTypes = (range: ThreadSummaryTimeRange) => {
    const now = new Date();
    const days = RANGE_TO_DAYS[range];

    const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

    getQueryTypesReq({
      params: {
        sellerWorkspaceId: workspaceId,
        startTime: getIsoWithMicroseconds(startDate),
        endTime: getIsoWithMicroseconds(now),
      },
    });
  };

  const viewThreadsForQueryType = useCallback((queryType: string) => {
    dispatch(updateGrowQueryType(queryType));
    navigate(ALL_ROUTES.GROW_QUERY_DETAILS.path);
  }, []);

  useEffect(() => {
    getQueryTypes(threadSummaryTimeRange);
  }, [threadSummaryTimeRange]);

  useEffect(() => {
    if (getQueryTypesRes?.isSuccess) {
      const data = getQueryTypesRes?.data?.data?.map((query) => {
        return {
          queryType: query?.queryType,
          noOfThreads: query?.conversationThreads?.pagination?.total ?? 0,
          description:
            'Queries regarding payment status, requests to clear outstanding balances, or settlement issues that require manual verification of financial records.',
          replied: false,
          threads: query?.conversationThreads?.data?.map((thread) => {
            return {
              name: thread?.channelName ?? '-',
              msg: thread?.title ?? '-',
              startTime: thread?.startTime,
              endTime: thread?.endTime,
            };
          }),
        };
      });
      setQueryAnalysisList(data);
    } else if (getQueryTypesRes?.isError) {
      // TODO: Do something in case of api failing
    }
  }, [getQueryTypesRes]);

  const metrics = [
    {
      id: 'channel-analyzed',
      title: 'Channels Analyzed',
      value: 24,
      isIncrement: true,
      percentage: '12%',
    },
    {
      id: 'total-messages',
      title: 'Total Messages',
      value: '2,104',
      isIncrement: true,
      percentage: '12%',
    },
    {
      id: 'total-threads',
      title: 'Total Threads',
      value: 24,
      isIncrement: true,
      percentage: '12%',
    },
    {
      id: 'avg-msgs',
      title: 'Avg Msgs / Thread',
      value: 24,
      isIncrement: false,
      percentage: '12%',
    },
  ];

  return {
    isFetching: getQueryTypesRes?.isFetching || getQueryTypesRes?.isLoading,
    metrics,
    queryAnalysisList,
    viewThreadsForQueryType,
  };
};
