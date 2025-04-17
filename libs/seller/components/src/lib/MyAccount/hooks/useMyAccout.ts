import { useState } from 'react';
import { SVGS } from '../../Assets';

export const useMyAccount = () => {
  const tabs = [{ tabName: 'General', tabIcon: SVGS.GeneralIconComponent }];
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
  };
};
