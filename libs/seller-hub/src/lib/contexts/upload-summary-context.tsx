import React, { createContext, useContext, useState, ReactNode } from 'react';
import { BottomModalProps } from '../components';
import { SelectCustomers } from '../components/select-customers/select-customers';
import { SelectIntent } from '../components/select-intent/select-intent';
import { DeleteMessage } from '../components/delete-message/delete-message';

interface FieldOpsUploadSummaryScreenContextValue extends BottomModalProps {
  openModal: (config: Partial<BottomModalProps>) => void;
  closeModal: () => void;
  openSelectCustomerModal: () => void;
  openChangeIntentModal: () => void;
  openDeleteModal: () => void;
}

const FieldOpsUploadSummaryScreenContext = createContext<
  FieldOpsUploadSummaryScreenContextValue | undefined
>(undefined);

const initialModalState: BottomModalProps = {
  isVisible: false,
  title: '',
  children: null,
  leftText: '',
  onLeftAction: undefined,
  showHeader: false,
  showDivider: false,
  bottomButton: '',
  onBottomAction: () => {},
};
export const FieldOpsUploadSummaryScreenProvider: React.FC<{
  children: ReactNode;
}> = ({ children }) => {
  const [modalState, setModalState] =
    useState<BottomModalProps>(initialModalState);

  const openModal = (config: Partial<BottomModalProps>) => {
    setModalState({
      ...modalState,
      ...config,
      isVisible: true,
    });
  };

  const closeModal = () => {
    setModalState({ ...initialModalState });
  };

  const openSelectCustomerModal = () => {
    openModal({
      title: 'Select Customer',
      children: <SelectCustomers />,
      leftText: 'Close',
      onLeftAction: closeModal,
      showHeader: true,
      showDivider: true,
      bottomButton: 'Assign',
      onBottomAction: () => {},
    });
  };

  const openChangeIntentModal = () => {
    openModal({
      title: 'Change Intent',
      children: <SelectIntent />,
      leftText: 'Close',
      onLeftAction: closeModal,
      showHeader: true,
      showDivider: true,
      bottomButton: 'Change',
      onBottomAction: () => {},
    });
  };
  const openDeleteModal = () => {
    openModal({
      children: <DeleteMessage />,
      onLeftAction: closeModal,
      showHeader: false,
      showDivider: false,
    });
  };

  return (
    <FieldOpsUploadSummaryScreenContext.Provider
      value={{
        ...modalState,
        openModal,
        closeModal,
        openSelectCustomerModal,
        openChangeIntentModal,
        openDeleteModal,
      }}
    >
      {children}
    </FieldOpsUploadSummaryScreenContext.Provider>
  );
};

export const useFieldOpsUploadSummaryScreen =
  (): FieldOpsUploadSummaryScreenContextValue => {
    const ctx = useContext(FieldOpsUploadSummaryScreenContext);
    if (!ctx) {
      throw new Error(
        'useFieldOpsUploadSummaryScreen must be used within FieldOpsUploadSummaryScreenProvider'
      );
    }
    return ctx;
  };
