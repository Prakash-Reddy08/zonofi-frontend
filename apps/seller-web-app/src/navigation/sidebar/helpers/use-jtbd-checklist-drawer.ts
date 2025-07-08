import {
  dispatch,
  getActiveModuleIndex,
  getJTBDDataFromFirebase,
  getWorkspaceId,
  JTBDItemData,
  JTBDTourData,
  updateIsTourActive,
  useAppSelector,
  useFetchEventsMutation,
  useUpsertEventMutation,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useJTBDChecklistDrawer = () => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const jtbdDataFromFirebase = useAppSelector(getJTBDDataFromFirebase);
  const activeModuleIndex = useAppSelector(getActiveModuleIndex);
  const [expandedIndexes, setExpandedIndexes] = useState<Set<number>>(
    new Set()
  );
  const [jtbdData, setJtbdData] = useState<JTBDTourData>(null);
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const [fetchEventsReq, fetchEventsRes] = useFetchEventsMutation();
  const [upsertEventReq, upsertEventRes] = useUpsertEventMutation();

  const fetchEventsData = (jtbdData: JTBDTourData) => {
    const events = jtbdData?.groups?.flatMap((group) =>
      group?.items?.map((item) => item?.event)
    );
    fetchEventsReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        events: events,
      },
    });
  };

  const goToHome = () => {
    navigate(ALL_ROUTES.HOME_PAGE.path);
  };

  const handleChange = (order: number) => (event: React.SyntheticEvent) => {
    setExpandedIndexes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(order)) {
        newSet.delete(order);
      } else {
        newSet.add(order);
      }
      return newSet;
    });
  };

  const handleClose = () => {
    dispatch(updateIsTourActive(false));
  };

  const handleItemClick = (item: JTBDItemData) => {
    upsertEventReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        event: item?.event,
      },
    });
    setSelectedEvent(item?.event);
    navigate(item?.navigateUrl);
  };

  // useEffect(() => {
  //   setExpanded(activeModuleIndex);
  // }, [activeModuleIndex]);

  useEffect(() => {
    if (jtbdData?.groups?.length) {
      setExpandedIndexes(new Set(jtbdData.groups.map((group) => group.order)));
    }
  }, [jtbdData]);

  useEffect(() => {
    if (jtbdDataFromFirebase) {
      const data = jtbdDataFromFirebase?.[0];
      const jtbdData = {
        title: data?.title,
        groups: data?.groups?.map((group) => {
          return {
            title: group?.title,
            order: group?.order,
            items: group?.items?.map((item) => {
              return {
                title: item?.title,
                event: item?.event,
                order: item?.order,
                navigateUrl: item?.navigateUrl,
              };
            }),
          };
        }),
      };
      setJtbdData(jtbdData);
      setSelectedEvent(jtbdData?.groups?.[0].items?.[0].event);

      fetchEventsData(jtbdData);
    }
  }, [jtbdDataFromFirebase]);

  useEffect(() => {
    if (fetchEventsRes?.isSuccess && fetchEventsRes?.data) {
      const eventSet = new Set(fetchEventsRes?.data?.map((res) => res.event));

      setJtbdData((prev) => {
        if (!prev) return prev;

        return {
          ...prev,
          groups: prev.groups.map((group) => ({
            ...group,
            items: group.items.map((item) => ({
              ...item,
              isCompleted: eventSet.has(item.event),
            })),
          })),
        };
      });
    }
  }, [fetchEventsRes]);

  useEffect(() => {
    if (upsertEventRes?.isSuccess) {
      fetchEventsData(jtbdData);
    }
  }, [upsertEventRes]);

  useEffect(() => {
    console.log('test: jtbdData: ', jtbdData);
  }, [jtbdData]);

  return {
    expandedIndexes,
    goToHome,
    handleChange,
    handleClose,
    handleItemClick,
    jtbdData,
    selectedEvent,
  };
};
