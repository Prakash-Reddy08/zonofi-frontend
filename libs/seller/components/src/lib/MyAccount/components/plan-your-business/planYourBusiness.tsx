import React, { useEffect, useMemo, useState } from 'react';
import { GetString, ZoButton, Slider } from '@zonofi/zo-components';
import './planYourBusiness.scss';
import {
  dispatch,
  getWorkspace,
  PlanAndSubscriptionDetails,
  updateIsPaymentModalOpen,
  updateIsWabaSetupDrawerOpen,
  useAppSelector,
  useLazyGetBillingAndPlanDetailsQuery,
  useLazyGetBusinessPlanDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { Button } from '@mui/material';
import moment from 'moment';
import { PaymentModal } from '@zonofi/seller-tour-stack';

interface PlanYourBusinessProps {
  onSelect: (planCode: string) => void;
  updatePlanAPIResponse: any;
}

enum PlanName {
  On_Demand = 'On Demand',
  Prepaid_Basic = 'Basic - Prepaid',
  Prepaid_Pro = 'Pro - Prepaid',
  ' Enterprise Plan ' = 'Enterprise',
}

export const PlanYourBusiness: React.FC<PlanYourBusinessProps> = ({
  onSelect,
  updatePlanAPIResponse,
}) => {
  // local states

  return (
    <PaymentModal
      isPaymentScreen={true}
      onSetupWaba={() => {
        dispatch(updateIsPaymentModalOpen(false));
        dispatch(updateIsWabaSetupDrawerOpen(true));
      }}
      setIsOpen={() => dispatch(updateIsPaymentModalOpen(false))}
    />
  );
};
