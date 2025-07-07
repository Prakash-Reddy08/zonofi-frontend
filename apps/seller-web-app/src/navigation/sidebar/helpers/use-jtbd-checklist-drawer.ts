import {
  dispatch,
  getActiveModuleIndex,
  getJTBDDataFromFirebase,
  getWorkspaceId,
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
  const [expanded, setExpanded] = useState<number>(activeModuleIndex);
  const [jtbdData, setJtbdData] = useState<JTBDTourData>(null);
  const [fetchEventsReq, fetchEventsRes] = useFetchEventsMutation();
  const [upsertEventReq, upsertEventRes] = useUpsertEventMutation();

  const goToHome = () => {
    navigate(ALL_ROUTES.HOME_PAGE.path);
  };

  const handleChange =
    (order: number) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? order : 0);
    };

  const handleClose = () => {
    dispatch(updateIsTourActive(false));
  };

  const handleItemClick = ({
    event,
    path,
  }: {
    event: string;
    path: string;
  }) => {
    upsertEventReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        event: event,
      },
    });
    navigate(path);
  };

  useEffect(() => {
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
  }, []);

  useEffect(() => {
    setExpanded(activeModuleIndex);
  }, [activeModuleIndex]);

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
      //do something
    }
  }, [upsertEventRes]);

  return {
    expanded,
    goToHome,
    handleChange,
    handleClose,
    handleItemClick,
    jtbdData,
  };
};
