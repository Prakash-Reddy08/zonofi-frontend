import {
  dispatch,
  getJTBDDataFromFirebase,
  getWorkspaceId,
  JTBDItemData,
  JTBDTourData,
  updateCurrentModuleId,
  updateCurrentStepId,
  updateCurrentTooltipId,
  updateIsJTBDTourActive,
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
  const [expandedIndexes, setExpandedIndexes] = useState<Set<number>>(
    new Set()
  );
  const [jtbdData, setJtbdData] = useState<JTBDTourData>(null);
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
    dispatch(updateIsJTBDTourActive(false));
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
    dispatch(updateIsJTBDTourActive(false));
  };

  const handleItemClick = (item: JTBDItemData) => {
    // upsertEventReq({
    //   params: {
    //     sellerWorkspaceId: workspaceId,
    //   },
    //   body: {
    //     event: item?.event,
    //   },
    // });
    dispatch(updateCurrentModuleId(item?.moduleId));
    dispatch(updateCurrentStepId(item?.stepId));
    dispatch(updateCurrentTooltipId(item?.tooltipConfig));
    navigate(item?.navigateUrl);
  };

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
                stepId: item?.stepId,
                tooltipConfig: item?.tooltipConfig,
                navigateUrl: item?.navigateUrl,
              };
            }),
          };
        }),
      };
      setJtbdData(jtbdData);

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

  return {
    expandedIndexes,
    goToHome,
    handleChange,
    handleClose,
    handleItemClick,
    jtbdData,
  };
};
