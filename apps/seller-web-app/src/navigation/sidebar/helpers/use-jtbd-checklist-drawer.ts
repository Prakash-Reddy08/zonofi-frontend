import {
  dispatch,
  getIsPreviewFlowOpen,
  getJTBDDataFromFirebase,
  JTBDItemData,
  JTBDTourData,
  updateCurrentJTBDEvent,
  updateCurrentStepId,
  updateCurrentStepIndex,
  updateCurrentTooltipId,
  updateCurrentTooltipIndex,
  updateIsJTBDTourActive,
  updateIsPreviewFlowOpen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useJTBDChecklistDrawer = () => {
  const navigate = useNavigate();
  const isPreviewFlowOpen = useAppSelector(getIsPreviewFlowOpen);
  const jtbdDataFromFirebase = useAppSelector(getJTBDDataFromFirebase);
  const [expandedIndexes, setExpandedIndexes] = useState<Set<number>>(
    new Set()
  );
  const [jtbdData, setJtbdData] = useState<JTBDTourData>(null);

  const goToHome = () => {
    if (isPreviewFlowOpen) {
      dispatch(updateIsPreviewFlowOpen(false));
    }
    dispatch(updateIsJTBDTourActive(false));
    navigate(ALL_ROUTES.WELCOME_PAGE.path);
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
    if (isPreviewFlowOpen) {
      dispatch(updateIsPreviewFlowOpen(false));
      navigate(-1);
    }
    dispatch(updateIsJTBDTourActive(false));
  };

  const handleItemClick = (item: JTBDItemData, index: number) => {
    dispatch(updateCurrentTooltipId(''));
    navigate(item?.navigateUrl);
    dispatch(updateCurrentJTBDEvent(item?.event));

    setTimeout(() => {
      dispatch(updateCurrentTooltipIndex(0));
      dispatch(updateCurrentStepId(item?.stepId));
      dispatch(updateCurrentStepIndex(index));
      dispatch(updateCurrentTooltipId(item?.tooltipConfig));
    }, 300);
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
                isCompleted: item?.isCompleted,
                stepId: item?.stepId,
                tooltipConfig: item?.tooltipConfig,
                navigateUrl: item?.navigateUrl,
              };
            }),
          };
        }),
      };
      setJtbdData(jtbdData);
    }
  }, [jtbdDataFromFirebase]);

  return {
    expandedIndexes,
    goToHome,
    handleChange,
    handleClose,
    handleItemClick,
    jtbdData,
  };
};
