import React from 'react';
import './planYourBusiness.scss';
import {
  dispatch,
  getWorkspace,
  updateIsPaymentModalOpen,
  updateIsWabaSetupDrawerOpen,
  useAppSelector,
  useLazyGetBillingAndPlanDetailsQuery,
} from '@zonofi/seller-rtk-store';

import { PaymentModal } from '@zonofi/seller-tour-stack';

export const PlanYourBusiness: React.FC = () => {
  // local states
  const workspace = useAppSelector(getWorkspace);
  const [getBillingAndPlanDetailsAPI, getBillingAndPlanDetailsAPIResponse] =
    useLazyGetBillingAndPlanDetailsQuery();

  React.useEffect(() => {
    getBillingAndPlanDetailsAPI({
      sellerWorkspaceId: workspace.id,
    });
  }, []);

  return (
    <PaymentModal
      isPaymentScreen={true}
      currentPlan={
        getBillingAndPlanDetailsAPIResponse?.data?.planAndSubscriptionDetails
          ?.subscription?.subscriptionId
      }
      onSetupWaba={() => {
        dispatch(updateIsPaymentModalOpen(false));
        dispatch(updateIsWabaSetupDrawerOpen(true));
      }}
      setIsOpen={() => dispatch(updateIsPaymentModalOpen(false))}
    />
  );
};
