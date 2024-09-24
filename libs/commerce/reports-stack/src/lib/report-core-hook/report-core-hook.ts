import { useEffect, useState } from 'react';
import {
  Scheduler,
  getSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ToastType } from '@zonofi/shared';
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
}

export const useReportCore = ({
  fetchReport,
  initialSortValue,
}: ReportCoreHookProps) => {
  const defaultInitialDates = {
    startDate: new Date(moment().subtract(30, 'days').format()),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };
  const [sortBy, setSortBy] = useState(initialSortValue);
  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const searchText = useAppSelector(getSearchKey);
  const [sortDirection, setSortDirection] = useState('DESC');
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [showSearchedResults, setShowSearchedResults] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [openCalender, setOpenCalender] = useState(false);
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

  const renderSearchCard = (item: any, searchKey: string) => {
    return null;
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
  }, [pageNo, pageSize, sortDirection, JSON.stringify(dateSelectionRange)]);

  return {
    dateSelectionRange,
    setDateSelectionRange,
    showSearchedResults,
    setShowSearchedResults,
    renderSearchCard,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo,
    showSearchCard,
    setShowSearchCard,
    openCalender,
    setOpenCalender,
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
