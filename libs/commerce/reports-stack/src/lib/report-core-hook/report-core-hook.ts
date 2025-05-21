import { useEffect, useState } from 'react';
import {
  EpochScreenType,
  Scheduler,
  SiftScreenEnum,
  getAppliedFilters,
  getAppliedFiltersByScreen,
  getEpochRangeWithScreen,
  getSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ToastType } from '@zonofi/shared';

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
}

export const useReportCore = ({
  fetchReport,
  initialSortValue,
  SiftScreenType,
}: ReportCoreHookProps) => {
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REPORT)
  );
  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenType)
  );
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchText = useAppSelector(getSearchKey);
  const [sortBy, setSortBy] = useState(initialSortValue);
  const [sortDirection, setSortDirection] = useState('DESC');
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [showSearchedResults, setShowSearchedResults] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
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
    setPageSize(pageSize);
    setPageNo(1);
  };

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
    fetchReport('fetch');
  }, [
    pageNo,
    pageSize,
    sortDirection,
    startDate,
    endDate,
    JSON.stringify(appliedSiftFilters),
    JSON.stringify(appliedFilters),
  ]);

  console.log('appliedSiftFilters: ', appliedSiftFilters);

  return {
    showSearchedResults,
    setShowSearchedResults,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo,
    showSearchCard,
    setShowSearchCard,
    sortDirection,
    setSortDirection,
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
    setSortBy,
    sortBy,
  };
};
