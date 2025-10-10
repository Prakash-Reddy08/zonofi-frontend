import { useEffect, useMemo, useState } from 'react';
import { SVGS } from '../../Assets';
import {
  getWorkspace,
  getWorkspaceId,
  TrackEventType,
  useAppSelector,
  useLazyGetBillingAndPlanDetailsQuery,
  useGetBillingSummaryMutation,
  useTrackEventMutation,
  finService,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useGetPlansData } from '@zonofi/seller-utilities';

export const useMyAccount = () => {
  const workspaceData = useAppSelector(getWorkspace);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const tabs = [
    { tabName: 'General', tabIcon: SVGS.GeneralIconComponent },
    { tabName: 'Plans & Subscriptions', tabIcon: SVGS.TouchIcon },
    { tabName: 'Credits', tabIcon: SVGS.WalletIconComponent },
    { tabName: 'Manage Account', tabIcon: SVGS.ManageAccount },
  ];
  const [getCreditAndBillilngAPI, getCreditAndBillilngAPIResponse] =
    useLazyGetBillingAndPlanDetailsQuery();
  const [getBillingSummary, billingSummary] = useGetBillingSummaryMutation();
  const { fetchPlans, currency, plans, isEntrepreneurPlan } = useGetPlansData();

  const [selectedTab, setSelectedTab] = useState(0);
  const [pageNo, setPageNo] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    modalType: 'CompanyEdit' | 'ContactEdit' | 'OtherEdit' | null;
  }>({
    isOpen: false,
    modalType: null,
  });
  const onCloseModal = () => {
    setModalState({
      isOpen: false,
      modalType: null,
    });
  };
  const openCompanyEdit = () => {
    setModalState({
      isOpen: true,
      modalType: 'CompanyEdit',
    });
  };
  const openContactEdit = () => {
    setModalState({
      isOpen: true,
      modalType: 'ContactEdit',
    });
  };
  const openOtherDetailsEdit = () => {
    setModalState({
      isOpen: true,
      modalType: 'OtherEdit',
    });
  };

  const getCreditAndBillilngAPICall = () => {
    getCreditAndBillilngAPI({
      sellerWorkspaceId: workspaceData.id,
    });
  };
  useEffect(() => {
    getCreditAndBillilngAPICall();
  }, []);

  useEffect(() => {
    if (modalState.isOpen) {
      finService.trackEvent(TrackEventType.SETTINGS_VIEW_EDIT);
    }
  }, [modalState.isOpen]);

  useEffect(() => {
    getBillingSummary({
      params: {
        sellerWorkspaceId: sellerWorkspaceId,
      },
      body: {
        filters: {
          startDate: moment(dateSelectionRange?.startDate).format('YYYY-MM-DD'),
          endDate: moment(dateSelectionRange?.endDate).format('YYYY-MM-DD'),
          pageNo: pageNo,
          pageSize: pageSize,
        },
      },
    });
  }, [pageNo, pageSize, dateSelectionRange]);

  useEffect(() => {
    fetchPlans();
  }, []);

  const minAmountValue = useMemo(() => {
    const plan = plans.find((x) => isEntrepreneurPlan(x.plan_code));
    return plan?.recurring_price ?? 0;
  }, [plans]);

  return {
    tabs,
    selectedTab,
    setSelectedTab,
    modalState,
    setModalState,
    openCompanyEdit,
    onCloseModal,
    openContactEdit,
    openOtherDetailsEdit,
    getCreditAndBillilngAPICall,
    getCreditAndBillilngAPIResponse,
    getBillingSummary,
    billingSummary,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    dateSelectionRange,
    setDateSelectionRange,
    currency,
    minAmountValue,
  };
};
