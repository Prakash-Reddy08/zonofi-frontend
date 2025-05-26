import {
  ChecklistItemSidebar,
  dispatch,
  Expanded,
  getActiveTourModuleIndex,
  getTourDataFromFirbase,
  tourChecklistToModuleMap,
  updateActiveChecklistItemIndex,
  updateActiveTourModuleIndex,
  updateActiveTourTooltipIndex,
  updateIsTourActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CHECKLIST_NAV_MAP } from './checklist-nav-map';
import { TourTooltipData } from '@zonofi/seller-tour-stack';

const ExpandedArray: Expanded[] = ['panel1', 'panel2', 'panel3', 'panel4'];

export const useChecklistDrawer = () => {
  const [expanded, setExpanded] = useState<Expanded>();

  const [checklistData, setChecklistData] = useState<ChecklistItemSidebar[]>();
  const [completed, setCompleted] = useState<number>(0);

  const navigate = useNavigate();

  const dataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const activeTourModuleIndex = useAppSelector(getActiveTourModuleIndex);
  // Add this function to calculate completion percentage
  const calculateCompletionPercentage = () => {
    if (!dataFromFirebase) return 0;

    const totalSteps = dataFromFirebase.length; // Total number of main checklist items
    const completedSteps = dataFromFirebase.filter(
      (value) => value.status === 'completed'
    ).length;

    return Math.floor((completedSteps / totalSteps) * 100);
  };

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
    console.log('making tour false in useChecklistDrawer handleClose');
    dispatch(updateIsTourActive(false));
  };

  const handleChange =
    (panel: Expanded) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : null);
    };

  const isChecklistCompleted = (item: any) => {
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

  const handleChecklistItemClick = (item: ChecklistItemSidebar) => {
    console.log('checklist item clicked: ', item);
    const tourData = TourTooltipData(-1, -1, dataFromFirebase, navigate);
    const tooltipIndex = tourData?.[
      tourChecklistToModuleMap.findIndex((i) => i?.includes(item?.order))
    ]?.findIndex((i) => i?.data?.moduleStartTooltip === item?.order);
    console.log('tourindex to update : ', tooltipIndex);
    dispatch(updateActiveTourTooltipIndex(tooltipIndex || 0));
    dispatch(updateActiveChecklistItemIndex(item?.order));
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
  };

  useEffect(() => {
    if (dataFromFirebase) {
      setChecklistData(processChecklistItems(dataFromFirebase));
    }
  }, [dataFromFirebase]);

  useEffect(() => {
    setExpanded(ExpandedArray[activeTourModuleIndex]);
  }, [activeTourModuleIndex]);

  useEffect(() => {
    if (dataFromFirebase) {
      setCompleted(calculateCompletionPercentage());
    }
  }, [dataFromFirebase]);

  console.log('checklistData: ', checklistData);

  return {
    expanded,
    completed,
    navigate,
    checklistData,
    handleClose,
    handleChange,
    isChecklistCompleted,
    handleChecklistItemClick,
  };
};
