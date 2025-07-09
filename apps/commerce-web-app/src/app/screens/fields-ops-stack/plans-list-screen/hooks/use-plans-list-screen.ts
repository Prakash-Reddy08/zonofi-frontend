import React, { useEffect, useMemo, useState } from 'react';
import {
  EpochScreenType,
  MultiToastType,
  ScreenNameEnums,
  dispatch,
  getActionToastData,
  getEpochRangeWithScreen,
  getSearchKey,
  getWorkspaceId,
  updateActionToastData,
  updateSearchActive,
  useAppSelector,
  useDeleteBeatPlanMutation,
  useLazyGetBeatPlanByFilterQuery,
} from '@zonofi/seller-rtk-store';
import moment, { Moment } from 'moment';
import {
  useReactTableCell,
  useUserViewPreferenceUtils,
} from '@zonofi/seller-utilities';
import { beatPlanConfig } from '../../config/beat-plan';
import { beatPlanNonPeriodicConfig } from '../../config/beat-plan-non-periodic-config';
import { CFA_COMMERCE_ROUTES_VARIABLES } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';

export const usePlansListScreen = () => {
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [getBeatPlanByFilter, beatPlanByFilterRes] =
    useLazyGetBeatPlanByFilterQuery();
  const [dispalySearchResult, setDisplaySearchResult] = useState(false);
  const searchText = useAppSelector(getSearchKey);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [currentMonth, setCurrentMonth] = useState<Moment>(moment());
  const monthStart = currentMonth.clone().startOf('month').format('YYYY-MM-DD');
  const monthEnd = currentMonth.clone().endOf('month').format('YYYY-MM-DD');
  const dateSelectionRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.BEAT_PLANS)
  );
  const [deleteBeatPlan, deleteBeatPlanRes] = useDeleteBeatPlanMutation();
  const [isPeriodic, setIsPeriodic] = useState(true);
  const actionToastData = useAppSelector(getActionToastData);
  const [warningModal, setWarningModal] = useState({
    open: false,
    heading: '',
    description: '',
    onClick: () => {},
    varient: '',
  });
  const navigate = useNavigate();

  const {
    userViewPreference,
    updatePreferences,
    getPreferences,
    getUserViewPreferenceResponse,
    pageNo,
  } = useUserViewPreferenceUtils(ScreenNameEnums.BEAT_PLANS);

  const prevMonth = () =>
    setCurrentMonth((m) => m.clone().subtract(1, 'month'));
  const nextMonth = () => setCurrentMonth((m) => m.clone().add(1, 'month'));

  const { pageSize, dateRange } = useMemo(() => {
    const { pageNo, pageSize, dateRange } = userViewPreference;
    return {
      pageNo: pageNo || 1,
      pageSize: pageSize || 10,
      dateRange: {
        startDate: dateRange?.startDate
          ? new Date(dateRange?.startDate)
          : dateSelectionRange.startDate,
        endDate: dateRange?.endDate
          ? new Date(dateRange?.endDate)
          : dateSelectionRange.endDate,
      },
    };
  }, [userViewPreference]);

  const getRange = ({ startDate, endDate }): string => {
    const s = new Date(startDate),
      e = new Date(endDate);
    const days = Math.floor((+e - +s) / 86_400_000) + 1;
    const fmt = (d: Date) =>
      [d.getDate(), d.getMonth() + 1, d.getFullYear()]
        .map((n) => String(n).padStart(2, '0'))
        .join('/');
    return `(${fmt(s)} - ${fmt(e)}) - ${days} Days`;
  };

  const onSelectPage = (pageSize: number) => {
    updatePreferences({ pageSize, pageNo: 1 });
  };

  useEffect(() => {
    if (deleteBeatPlanRes?.isSuccess) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Beat plan deleted successfully`,
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
      fetchBeatPlanFilter();
    } else if (deleteBeatPlanRes?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Failed to delete Beat plan`,
          description: '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [deleteBeatPlanRes]);

  const fetchBeatPlanFilter = (searchKey?: string) => {
    getBeatPlanByFilter({
      ...(!_.isEmpty(searchKey) ? { searchKey } : {}),
      sellerWorkspaceId: workspaceId,
      startDate: monthStart,
      endDate: monthEnd,
      pageNo: pageNo,
      pageSize: pageSize,
      isPeriodic: isPeriodic,
    });
  };

  useEffect(() => {
    if (!getUserViewPreferenceResponse.isFetching) {
      fetchBeatPlanFilter();
    }
  }, [
    getUserViewPreferenceResponse,
    dateRange,
    pageNo,
    pageSize,
    currentMonth,
    isPeriodic,
  ]);

  const handleKeyEnter = () => {
    if (searchText?.length > 0) {
      setDisplaySearchResult(true);

      fetchBeatPlanFilter(searchText);
    }
  };

  useEffect(() => {
    onSelectPage(10);
  }, [isPeriodic]);

  useEffect(() => {
    if (beatPlanByFilterRes?.data && beatPlanByFilterRes?.isSuccess) {
      setTotalCount(beatPlanByFilterRes?.data?.totalCount);
      setStartRecord(beatPlanByFilterRes?.data?.startRecord);
      setEndRecord(beatPlanByFilterRes?.data?.endRecord);
    }
  }, [beatPlanByFilterRes]);

  const beatPlansListViewData = {
    isLoading:
      beatPlanByFilterRes?.isLoading || beatPlanByFilterRes?.isFetching,
    isFailure: beatPlanByFilterRes?.isError,
    data: beatPlanByFilterRes?.data?.beatPlans,
  };

  const columns = useReactTableCell(
    isPeriodic ? beatPlanConfig : beatPlanNonPeriodicConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );
  const onClearSearch = () => {
    dispatch(updateSearchActive(false));
    setDisplaySearchResult(false);
    fetchBeatPlanFilter();
  };
  const navigateToBeatPlanDetails = (id: string) => {
    navigate(CFA_COMMERCE_ROUTES_VARIABLES.FIELD_OPS_BEAT_PLAN_EDIT(id));
  };

  const onDeleteBeatPlan = (id: string) => {
    deleteBeatPlan({
      id: id,
      sellerWorkspaceId: workspaceId,
    });
  };

  return {
    handleKeyEnter,
    columns,
    beatPlansListViewData,
    setIsPeriodic,
    actionToastData,
    warningModal,
    setWarningModal,
    startRecord,
    endRecord,
    totalCount,
    updatePreferences,
    pageNo,
    pageSize,
    onSelectPage,
    onClearSearch,
    navigateToBeatPlanDetails,
    navigate,
    onDeleteBeatPlan,
    isPeriodic,
    prevMonth,
    nextMonth,
    currentMonth,
    isSearchEntered: searchText?.length > 0,
    dispalySearchResult,
    searchText,
    getRange,
  };
};
