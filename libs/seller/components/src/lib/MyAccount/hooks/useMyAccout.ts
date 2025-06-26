import { useEffect, useState } from 'react';
import { SVGS } from '../../Assets';
import {
  getWorkspace,
  TrackEventType,
  useAppSelector,
  useLazyGetBillingAndPlanDetailsQuery,
  finService,
} from '@zonofi/seller-rtk-store';

export const useMyAccount = () => {
  const workspaceData = useAppSelector(getWorkspace);
  const tabs = [
    { tabName: 'General', tabIcon: SVGS.GeneralIconComponent },
    { tabName: 'Plans & Subscriptions', tabIcon: SVGS.TouchIcon },
    { tabName: 'Credits', tabIcon: SVGS.WalletIconComponent },
    { tabName: 'Manage Account', tabIcon: SVGS.ManageAccount },
  ];
  const [getCreditAndBillilngAPI, getCreditAndBillilngAPIResponse] =
    useLazyGetBillingAndPlanDetailsQuery();
  const [selectedTab, setSelectedTab] = useState(0);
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
  };
};
