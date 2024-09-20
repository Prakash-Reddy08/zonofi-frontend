import { useState } from 'react';
import { Scheduler } from '@zonofi/seller-rtk-store';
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

export const useReportCore = () => {
  const defaultInitialDates = {
    startDate: new Date(moment().subtract(30, 'days').format()),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };
  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const [sortBy, setSortBy] = useState('orderdate');

  const [sortDirection, setSortDirection] = useState('DESC');
  const [showSearchCard, setShowSearchCard] = useState(true);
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
    sortBy,
    setSortBy,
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
  };
};
