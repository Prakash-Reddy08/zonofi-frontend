import { useEffect, useMemo, useState } from 'react';
import {
  Scheduler,
  ScreenNameEnums,
  SiftScreenEnum,
  getAppliedFilters,
  getAppliedFiltersByScreen,
  getSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ToastType } from '@zonofi/shared';
import { useUserViewPreferenceUtils } from '@zonofi/seller-utilities';
import moment from 'moment';

interface SuccessModal {
  successMsg: string;
  heading: string;
  open: boolean;
}

interface ToastMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
}

interface ReportCoreHookProps {
  fetchReport: (val: string) => void;
  initialSortValue: string;
  SiftScreenType?: SiftScreenEnum;
  pageSize?: number;
  pageNo?: number;
  sortBy?: string;
  sortDirection?: string;
}

export const useReportCore = ({
  fetchReport,
  initialSortValue,
  SiftScreenType,
  pageNo,
  pageSize,
  sortBy,
  sortDirection,
}: ReportCoreHookProps) => {
  //   const { startDate, endDate } = useAppSelector(
  //     getEpochRangeWithScreen(EpochScreenType.REPORT)
  //   );
  const { userViewPreference, getPreferences, getUserViewPreferenceResponse } =
    useUserViewPreferenceUtils(ScreenNameEnums.REPORTS_SCREEN);
  const { startDate, endDate } = useMemo(() => {
    const { startDate, endDate } = userViewPreference?.dateRange || {};
    return {
      startDate: startDate
        ? new Date(startDate)
        : new Date(moment().startOf('week').toDate()),
      endDate: endDate
        ? new Date(endDate)
        : new Date(moment().format('YYYY-MM-DD')),
    };
  }, [userViewPreference]);
  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenType)
  );
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchText = useAppSelector(getSearchKey);
  //   const [sortBy, setSortBy] = useState(initialSortValue);
  //   const [sortDirection, setSortDirection] = useState('DESC');
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [showSearchedResults, setShowSearchedResults] = useState(false);
  //   const [pageNo, setPageNo] = useState(1);
  //   const [pageSize, setPageSize] = useState(20);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [viewSchedulersDrawerOpen, setViewSchedulersDrawerOpen] =
    useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState<Scheduler>();
  const [successModal, setSuccessModal] = useState<SuccessModal>({
    successMsg: '',
    heading: '',
    open: false,
  });

  const [toastMsg, setToastMsg] = useState<ToastMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const onSelectPage = (pageSize: number) => {
    // setPageSize(pageSize);
    // setPageNo(1);
  };

  useEffect(() => {
    getPreferences();
  }, []);

  useEffect(() => {
    if (searchText && searchText?.length > 2) {
      setShowSearchCard(true);
      fetchReport('search');
    }
    if (searchText?.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchText]);

  useEffect(() => {
    if (showSearchedResults) {
      fetchReport('enter');
    }
  }, [searchText]);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    setShowSearchedResults(true);
  };

  useEffect(() => {
    if (
      getUserViewPreferenceResponse?.isFetching ||
      getUserViewPreferenceResponse?.isUninitialized
    )
      return;
    fetchReport('fetch');
  }, [
    pageNo,
    pageSize,
    sortDirection,
    sortBy,
    startDate,
    endDate,
    JSON.stringify(appliedSiftFilters),
    JSON.stringify(appliedFilters),
    getUserViewPreferenceResponse,
  ]);

  console.log('appliedSiftFilters: ', appliedSiftFilters);

  return {
    showSearchedResults,
    setShowSearchedResults,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo: () => {},
    showSearchCard,
    setShowSearchCard,
    sortDirection,
    setSortDirection: () => {},
    setDrawerOpen,
    drawerOpen,
    setViewSchedulersDrawerOpen,
    viewSchedulersDrawerOpen,
    setSelectedSchedule,
    selectedSchedule,
    setSuccessModal,
    successModal,
    setToastMsg,
    toastMsg,
    isSearchShow,
    handleKeyEnter,
    searchText,
    setSortBy: () => {},
    sortBy,
    startDate,
    endDate,
  };
};
