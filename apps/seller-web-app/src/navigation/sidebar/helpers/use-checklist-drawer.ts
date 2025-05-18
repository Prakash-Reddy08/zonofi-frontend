import {
  dispatch,
  Expanded,
  getActiveChecklistTaskItem,
  getTourDataFromFirbase,
  tourChecklistToModuleMap,
  updateActiveChecklistTaskItem,
  updateActiveTourModuleIndex,
  updateIsTourActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CHECKLIST_NAV_MAP, OpenPanelRouteMap } from './checklist-nav-map';

interface ChecklistItemSidebar {
  id: string;
  title: string;
  isCompleted: boolean;
  buttonName: string;
  order: number;
  startCaseName: string;
  imageKey: string;
}

export const useChecklistDrawer = () => {
  const [expanded, setExpanded] = useState<Expanded>(() => {
    const openPanel = OpenPanelRouteMap[currentRoute];
    if (openPanel) {
      return openPanel;
    } else {
      return null;
    }
  });

  const [checklistData, setChecklistData] = useState<ChecklistItemSidebar[]>();
  const [completed, setCompleted] = useState(false);
  const [activeChecklistItem, setActiveChecklistItem] = useState<string>('');

  const navigate = useNavigate();
  const location = useLocation();
  const currentRoute = location.pathname;

  const dataFromFirebase = useAppSelector(getTourDataFromFirbase);

  const udpatedActiveChecklistTaskItem = useAppSelector(
    getActiveChecklistTaskItem
  );

  const processChecklistItems = (
    checklistData: any[]
  ): ChecklistItemSidebar[] => {
    if (!checklistData) return [];

    return checklistData?.map((item: any) => {
      // Check for completion status based on existing data
      const isCompleted = item?.status === 'completed';

      const buttonName = isCompleted
        ? 'Completed'
        : item?.title?.split(' ')?.slice(0, 2)?.join(' ');

      const startCaseName = _.startCase(item?.title);
      const imageKey = startCaseName?.split(' ')?.slice(0, 2)?.join('');

      return {
        id: item?.id,
        title: item?.title,
        isCompleted,
        buttonName,
        order: item?.order,
        startCaseName,
        imageKey,
      };
    });
  };

  const handleClose = () => {
    dispatch(updateIsTourActive(false));
  };

  const handleChange =
    (panel: Expanded) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : null);
    };

  const getChecklistItemCompletionStatus = (item: any) => {
    switch (item) {
      case 'Build Customer List':
        return checklistData?.slice(0, 3)?.every((item) => item?.isCompleted);
      case 'Create Your Digital Catalog':
        return checklistData?.slice(3, 6)?.every((item) => item?.isCompleted);
      case 'Set Up WABA':
        return checklistData?.slice(6, 8)?.every((item) => item?.isCompleted);
      case 'Launch Your Campaign':
        return checklistData?.slice(8, 11)?.every((item) => item?.isCompleted);
      default:
        return false;
    }
  };

  const getActiveChecklistItem = (item: any) => {
    const isActive = activeChecklistItem === item?.title;
    return isActive;
  };

  const handleChecklistItemClick = (item: any) => {
    // !checklistData
    //   ?.filter((item) => !item?.isCompleted)
    //   ?.map((item) => item?.title)
    //   ?.includes(item?.title) &&
    (() => {
      dispatch(updateActiveChecklistTaskItem(item?.title));
      dispatch(
        updateActiveTourModuleIndex(
          tourChecklistToModuleMap.findIndex((i) => i?.includes(item?.order))
        )
      );
      navigate(CHECKLIST_NAV_MAP[item?.title]?.route, {
        state: {
          params: CHECKLIST_NAV_MAP[item?.title]?.params,
        },
      });
    })();
  };

  useEffect(() => {
    if (dataFromFirebase) {
      setChecklistData(processChecklistItems(dataFromFirebase));
    }
  }, [dataFromFirebase]);

  useEffect(() => {
    if (udpatedActiveChecklistTaskItem) {
      setActiveChecklistItem(udpatedActiveChecklistTaskItem);
    }
  }, [udpatedActiveChecklistTaskItem]);

  console.log('checklistData: ', checklistData);

  return {
    expanded,
    completed,
    navigate,
    checklistData,
    handleClose,
    handleChange,
    getChecklistItemCompletionStatus,
    getActiveChecklistItem,
    handleChecklistItemClick,
  };
};
