import { useGetChannelDetails } from '@zonofi/chats-common';
import {
  closeChatActionDrawer,
  dispatch,
  getGrowQueryType,
  getWorkspaceId,
  updateGrowQueryConversationThread,
  updateSelectedMessage,
  useAppSelector,
  useLazyGetConversationTypeQuery,
  useLazyGetQueryTypesQuery,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function getIsoWithMicroseconds(date: Date) {
  return date.toISOString().replace(/\.(\d{3})Z$/, '.$1000Z');
}

const MIN_WIDTH = 280;
const MAX_WIDTH = 900;

export const useGrowQueryDetails = () => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const queryType = useAppSelector(getGrowQueryType);

  const leftRef = useRef<HTMLDivElement | null>(null);
  const analysisRef = useRef<HTMLDivElement | null>(null);

  const [conversationThreadsList, setConversationThreadsList] = useState<
    {
      channelId: string;
      channelName: string;
      msg: string;
      startMessageTimetoken: string;
      endMessageTimetoken: string;
      startTime: string;
      endTime: string;
      conversationId: string;
    }[]
  >([]);
  const [conversationPagination, setConversationPagination] = useState<{
    hasMore: boolean;
    nextCursor: string;
    total: number;
  }>({ hasMore: false, nextCursor: '', total: 0 });
  const [queryAnalysisList, setQueryAnalysisList] = useState<
    {
      queryType: string;
      description: string;
      noOfThreads: number;
      icon: string;
      iconColor: string;
      replied: boolean;
      threads: {
        name: string;
        msg: string;
        startTime: string;
        endTime: string;
      }[];
    }[]
  >([]);
  const [queryPagination, setQueryPagination] = useState<{
    hasMore: boolean;
    nextCursor: string;
    total: number;
  }>({ hasMore: false, nextCursor: '', total: 0 });
  const [selectedQueryType, setSelectedQueryType] = useState<string>(queryType);
  const [selectedConversationId, setSelectedConversationId] =
    useState<string>('');

  const [getConversationThreadsReq, getConversationThreadsRes] =
    useLazyGetConversationTypeQuery();
  const [getQueryTypesReq, getQueryTypesRes] = useLazyGetQueryTypesQuery();

  const { getChannelDetails } = useGetChannelDetails({});

  const getConversationThreads = useCallback(() => {
    const now = new Date();
    const before24hrs = new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000);

    const startTime = getIsoWithMicroseconds(before24hrs);
    const endTime = getIsoWithMicroseconds(now);

    getConversationThreadsReq({
      params: {
        sellerWorkspaceId: workspaceId,
        startTime: startTime,
        endTime: endTime,
        queryType: selectedQueryType,
      },
    });
  }, [selectedQueryType, workspaceId]);

  const getQueryTypes = () => {
    const now = new Date();
    const before24hrs = new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000);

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

  const navigateBack = useCallback(() => {
    navigate(`/admin/grow-dashboard/${'Summary'}`, { replace: true });
  }, []);

  const onConversationThreadClick = (item: {
    channelId: string;
    channelName: string;
    msg: string;
    startMessageTimetoken: string;
    endMessageTimetoken: string;
    startTime: string;
    endTime: string;
    conversationId: string;
  }) => {
    setSelectedConversationId(item?.conversationId);
    dispatch(
      updateGrowQueryConversationThread({
        isGrowConversation: true,
        startTimeToken: item?.endMessageTimetoken,
        endTimeToken: item?.startMessageTimetoken,
        channelId: item?.channelId,
      })
    );
    dispatch(closeChatActionDrawer());
    getChannelDetails(item?.channelId);
    dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
  };

  const onQueryClick = useCallback((query: string) => {
    setSelectedQueryType(query);
  }, []);

  const startResize = (
    e: React.MouseEvent,
    ref: React.RefObject<HTMLDivElement>
  ) => {
    e.preventDefault();

    const startX = e.clientX;
    const startWidth = ref.current!.offsetWidth;

    const onMouseMove = (ev: MouseEvent) => {
      const delta = ev.clientX - startX;
      const nextWidth = startWidth + delta;

      const clampedWidth = Math.max(nextWidth, MIN_WIDTH);

      ref.current!.style.width = `${clampedWidth}px`;
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  useEffect(() => {
    getConversationThreads();
  }, [getConversationThreads]);

  useEffect(() => {
    getQueryTypes();
  }, []);

  useEffect(() => {
    if (getConversationThreadsRes?.isSuccess) {
      const pagination = getConversationThreadsRes?.data?.pagination;
      const data = getConversationThreadsRes?.data?.data?.map((thread) => {
        return {
          channelId: thread?.channelId ?? '-',
          channelName: thread?.channelName ?? '-',
          msg: thread?.title ?? '-',
          startMessageTimetoken: thread?.startMessageTimetoken,
          endMessageTimetoken: thread?.endMessageTimetoken,
          startTime: thread?.startTime,
          endTime: thread?.endTime,
          conversationId: thread?.conversationId ?? '-',
        };
      });
      setConversationPagination({
        hasMore: pagination?.hasMore,
        nextCursor: pagination?.nextCursor,
        total: pagination?.total,
      });
      setConversationThreadsList(data);
    } else if (getConversationThreadsRes?.isError) {
      // TODO: Do something in case of api failing
    }
  }, [getConversationThreadsRes]);

  useEffect(() => {
    if (getQueryTypesRes?.isSuccess) {
      const pagination = getQueryTypesRes?.data?.pagination;
      const data = getQueryTypesRes?.data?.data?.map((query) => {
        return {
          queryType: query?.queryType,
          noOfThreads: query?.conversationThreads?.pagination?.total ?? 0,
          description: query?.description ?? '-',
          icon: query?.icon,
          iconColor: query?.color,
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
      if (!queryType) {
        setSelectedQueryType(data?.[0]?.queryType);
      }
      setQueryPagination({
        hasMore: pagination?.hasMore,
        nextCursor: pagination?.nextCursor,
        total: pagination?.total,
      });
      setQueryAnalysisList(data);
    } else if (getQueryTypesRes?.isError) {
      // TODO: Do something in case of api failing
    }
  }, [getQueryTypesRes]);

  useEffect(() => {
    return () => {
      dispatch(
        updateGrowQueryConversationThread({
          isGrowConversation: false,
          startTimeToken: undefined,
          endTimeToken: undefined,
          channelId: undefined,
        })
      );
    };
  }, []);

  return {
    analysisRef,
    conversationPagination,
    conversationThreadsList,
    isFetchingConversationThreads:
      getConversationThreadsRes?.isFetching ||
      getConversationThreadsRes?.isLoading,
    isFetchingQueryTypes:
      getQueryTypesRes?.isFetching || getQueryTypesRes?.isLoading,
    leftRef,
    navigateBack,
    onConversationThreadClick,
    onQueryClick,
    selectedConversationId,
    selectedQueryType,
    startResize,
    queryAnalysisList,
    queryPagination,
  };
};
