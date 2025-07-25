import React from 'react';
import { Plan, SelectedScreen } from './payment-modal';

type PaymentScreenProps = {
  setCurrentScreen: React.Dispatch<React.SetStateAction<SelectedScreen>>;
  setIsOpen: (open: boolean) => void;
  selectedPlan?: Plan | null;
  formatPrice: (inr: number, usd: number) => string;
};

export const PaymentScreen: React.FC<PaymentScreenProps> = ({
  setCurrentScreen,
  setIsOpen,
  selectedPlan,
  formatPrice,
}) => {
  return <div className="payment-modal-content"></div>;
};
