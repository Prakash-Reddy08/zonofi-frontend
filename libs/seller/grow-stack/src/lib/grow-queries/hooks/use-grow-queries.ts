import {
  dispatch,
  getWorkspaceId,
  updateGrowQueryType,
  useAppSelector,
  useLazyGetQueryTypesQuery,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';
import { getIsoWithMicroseconds } from '../../helpers';
import { ALL_ROUTES } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

export const useGrowQueries = () => {
  const navigate = useNavigate();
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

  const getQueryTypes = () => {
    const now = new Date();
    const before24hrs = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const startTime = getIsoWithMicroseconds(before24hrs);
    const endTime = getIsoWithMicroseconds(now);

    getQueryTypesReq({
      params: {
        sellerWorkspaceId: workspaceId,
        startTime: startTime,
        endTime: endTime,
      },
    });
  };

  const viewThreadsForQueryType = useCallback((queryType: string) => {
    dispatch(updateGrowQueryType(queryType));
    navigate(ALL_ROUTES.GROW_QUERY_DETAILS.path);
  }, []);

  useEffect(() => {
    getQueryTypes();
  }, []);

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
              name: thread?.participantNames?.[0],
              msg: thread?.title,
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

  const analysisList = [
    {
      id: 'order-analysis',
      analysisType: 'order',
      noOfThreads: 12,
      replied: false,
      title: 'Order placement with quick stock confirmation',
      body: 'Queries regarding payment status, requests to clear outstanding balances, or settlement issues that require manual verification of financial records.',
    },
    {
      id: 'payment-analysis',
      analysisType: 'payment',
      noOfThreads: 5,
      replied: true,
      title: 'Payment clarification & bill settlement',
      body: 'Queries regarding payment status, requests to clear outstanding balances, or settlement issues that require manual verification of financial records.',
    },
    {
      id: 'report-analysis',
      analysisType: 'report',
      noOfThreads: 2,
      replied: true,
      title: 'Report & Document Requests with Follow-up',
      body: 'Queries regarding payment status, requests to clear outstanding balances, or settlement issues that require manual verification of financial records.',
    },
    {
      id: 'media-analysis',
      analysisType: 'media',
      noOfThreads: 2,
      replied: true,
      title: 'Media-only exchanges: photos, proofs, and docs',
      body: 'Queries regarding payment status, requests to clear outstanding balances, or settlement issues that require manual verification of financial records.',
    },
  ];

  const latestThreads = [
    {
      threadType: 'urgent',
      threadName: 'BASF India Ltd: ',
      threadMsg: 'Can dispatch tomorrow',
    },
    {
      threadType: 'important',
      threadName: 'City Line Dresses Studio: ',
      threadMsg: 'Please share stock for Friskies Adult Chicken',
    },
    {
      threadType: 'active',
      threadName: 'City Fashion Store: ',
      threadMsg: 'Planning to order 20 units',
    },
  ];
  return {
    analysisList,
    latestThreads,
    metrics,
    queryAnalysisList,
    viewThreadsForQueryType,
  };
};
