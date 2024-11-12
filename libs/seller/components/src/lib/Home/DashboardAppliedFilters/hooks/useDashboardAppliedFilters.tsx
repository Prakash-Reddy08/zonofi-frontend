import {
  DashboardAppliedFilter,
  DashboardAppliedFiltersEnum,
  DashboardFilterData,
  SegmentAnalysisEnum,
} from '@zonofi/seller-rtk-store';
import React, { useRef, useState, useEffect } from 'react';

interface dashboardAppliedFiltersHookProps {
  appliedFiltersData: DashboardAppliedFilter[];
  dashboardFiltersData: DashboardFilterData[];
}

interface filterItem {
  name: string;
  id?: string;
}

export const useDashboardAppliedFilters = ({
  appliedFiltersData,
  dashboardFiltersData,
}: dashboardAppliedFiltersHookProps) => {
  const [textInput, setTextInput] = useState('');
  const [segmentInput, setSegmentInput] = useState('');
  const inputRef = useRef(null);
  const popupRef = useRef(null);
  const [openFilters, setOpenFilters] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<
     DashboardAppliedFiltersEnum | undefined
  >();
  const [dashboardFiltersList, setDashboardFiltersList] = useState<
    filterItem[]
  >([]);
  const [dashboardFiltersSearchList, setDashboardFiltersSearchList] = useState<
    filterItem[]
  >([]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  const isAppliedFilters = appliedFiltersData?.some(
    (x) => x?.options?.length > 0
  );
  const appliedFiltersList = appliedFiltersData?.filter(
    (x) => x?.options?.length > 0 || x?.name === selectedFilter
  );
  const filterList = [
    DashboardAppliedFiltersEnum.CATEGORY,
    DashboardAppliedFiltersEnum.DISTRICT,
    DashboardAppliedFiltersEnum.PINCODE,
    DashboardAppliedFiltersEnum.PRODUCT,
    DashboardAppliedFiltersEnum.STATE,
  ];

  const getAppliedSegmentData = (name: DashboardAppliedFiltersEnum) => {
    return appliedFiltersList?.find?.((item) => item?.name === name);
  };

  useEffect(() => {
    switch (selectedFilter) {
      case DashboardAppliedFiltersEnum.CATEGORY:
        setDashboardFiltersList(
          dashboardFiltersData?.map((x) => ({
            id: x?.categoryId,
            name: x?.category,
          }))
        );
        break;
      case DashboardAppliedFiltersEnum.PRODUCT:
        setDashboardFiltersList(
          dashboardFiltersData?.map((x) => ({
            id: x?.sku,
            name: x?.product,
          }))
        );
        break;
      case DashboardAppliedFiltersEnum.STATE:
        setDashboardFiltersList(
          dashboardFiltersData?.map((x) => ({
            id: x?.state,
            name: x?.state,
          }))
        );
        break;
      case DashboardAppliedFiltersEnum.DISTRICT:
        setDashboardFiltersList(
          dashboardFiltersData?.map((x) => ({
            id: x?.district,
            name: x?.district,
          }))
        );
        break;
      case DashboardAppliedFiltersEnum.PINCODE:
        setDashboardFiltersList(
          dashboardFiltersData?.map((x) => ({
            id: x?.pincode,
            name: x?.pincode,
          }))
        );
        break;
      default:
        break;
    }
  }, [dashboardFiltersData]);

  useEffect(() => {
    if (segmentInput?.length > 1) {
      setDashboardFiltersSearchList(
        dashboardFiltersList?.filter((item) =>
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


  const getFilterHeaderText = (name: DashboardAppliedFiltersEnum) => {
    switch (selectedFilter) {
        case DashboardAppliedFiltersEnum.CATEGORY:
          return 'Categories'
        case DashboardAppliedFiltersEnum.PRODUCT:
          return 'Products'
        case DashboardAppliedFiltersEnum.STATE:
          return 'States'
        case DashboardAppliedFiltersEnum.DISTRICT:
          return 'Districts'
        case DashboardAppliedFiltersEnum.PINCODE:
          return 'Pincodes'
        default:
          return ''
      }
  }

  const selectedSegmentList =
    dashboardFiltersSearchList?.length > 0
      ? dashboardFiltersSearchList
      : dashboardFiltersList;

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
    getFilterHeaderText
  };
};
