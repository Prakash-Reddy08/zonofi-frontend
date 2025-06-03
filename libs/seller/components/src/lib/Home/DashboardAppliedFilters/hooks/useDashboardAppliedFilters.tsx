import {
  DashboardAppliedFilter,
  DashboardAppliedFiltersEnum,
  AppliedFilterItem,
} from '@zonofi/seller-rtk-store';
import { useOuterClick } from '@zonofi/shared';
import React, { useRef, useState, useEffect } from 'react';

interface dashboardAppliedFiltersHookProps {
  appliedFiltersData: DashboardAppliedFilter[];
  dashboardFiltersData: AppliedFilterItem[];
}

export const useDashboardAppliedFilters = ({
  appliedFiltersData,
  dashboardFiltersData,
}: dashboardAppliedFiltersHookProps) => {
  const [textInput, setTextInput] = useState('');
  const [segmentInput, setSegmentInput] = useState('');
  const inputRef = useRef(null);
  const [openFilters, setOpenFilters] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<
    DashboardAppliedFiltersEnum | undefined
  >();
  const popupRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.dashboard-popup-content')) return;
    setOpenFilters(false);
    setSelectedFilter(undefined);
  });
  const [dashboardFiltersSearchList, setDashboardFiltersSearchList] = useState<
    AppliedFilterItem[]
  >([]);

  const isAppliedFilters = appliedFiltersData?.some(
    (x) => x?.options?.length > 0
  );
  const appliedFiltersList = appliedFiltersData?.filter(
    (x) => x?.options?.length > 0 || x?.name === selectedFilter
  );
  const filterList = [
    DashboardAppliedFiltersEnum.STATE,
    DashboardAppliedFiltersEnum.DISTRICT,
    DashboardAppliedFiltersEnum.PINCODE,
    DashboardAppliedFiltersEnum.CATEGORY,
    DashboardAppliedFiltersEnum.PRODUCT,
  ];

  const getAppliedSegmentData = (name: DashboardAppliedFiltersEnum) => {
    return appliedFiltersList?.find?.((item) => item?.name === name);
  };

  const getFilterHeaderText = (name: DashboardAppliedFiltersEnum) => {
    switch (selectedFilter) {
      case DashboardAppliedFiltersEnum.STATE:
        return 'States';
      case DashboardAppliedFiltersEnum.DISTRICT:
        return 'Districts';
      case DashboardAppliedFiltersEnum.CATEGORY:
        return 'Categories';
      case DashboardAppliedFiltersEnum.PINCODE:
        return 'Pincodes';
      case DashboardAppliedFiltersEnum.PRODUCT:
        return 'Products';

      default:
        return '';
    }
  };

  const selectedSegmentList =
    dashboardFiltersSearchList?.length > 0
      ? dashboardFiltersSearchList
      : dashboardFiltersData;

  console.log('appliedFiltersList: ', appliedFiltersList);
  console.log('appliedFiltersData: ', appliedFiltersData);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (segmentInput?.length > 1) {
      setDashboardFiltersSearchList(
        dashboardFiltersData?.filter((item) =>
          item?.name
            ?.toLowerCase()
            ?.replace(' ', '')
            ?.includes(segmentInput?.toLowerCase()?.replace(' ', ''))
        )
      );
    } else {
      setDashboardFiltersSearchList([]);
    }
  }, [segmentInput]);

  return {
    textInput,
    setTextInput,
    inputRef,
    popupRef,
    isAppliedFilters,
    appliedFiltersList,
    openFilters,
    setOpenFilters,
    selectedFilter,
    setSelectedFilter,
    filterList,
    getAppliedSegmentData,
    segmentInput,
    setSegmentInput,
    selectedSegmentList,
    getFilterHeaderText,
  };
};
