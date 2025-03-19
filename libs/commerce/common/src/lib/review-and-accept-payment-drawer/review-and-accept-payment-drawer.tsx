import React from 'react';
import DrawerWrapper from '../drawer-wrapper/drawer-wrapper';
import './review-and-accept-payment-drawer.scss';
import { Avatar } from '@zonofi/chats-web';
import { SVGS } from '@zonofi/commerce-design-system';
import { colors } from '@zonofi/shared';
import { PaymentDetails, PaymentProof, SelectInvoice } from './components';
import { useReviewAndAcceptPaymentDrawer } from './use-review-and-accept-payment-drawer';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';

export const ReviewAcceptPaymentDrawer: React.FC = () => {
  const currentChannel = useAppSelector(getCurrentChannel);
  const {
    formData,
    isLoading,
    onUpdateValue,
    selectedInvoices,
    setSelectedInvoices,
  } = useReviewAndAcceptPaymentDrawer();
  console.log('formData: ', formData);

  return (
    <DrawerWrapper open={true} onClose={() => {}} width="80%">
      <div className="review-and-accept-payment-drawer">
        <div className="review-and-accept-payment-drawer-header primary-font-semibold">
          <div className="header-left">
            <span>Review and Accept Payment from</span>
            <Avatar id="" size="mini" title="Kalavathi" />
            <span>Kalavathi</span>
          </div>

          <SVGS.CloseIconBlack
            color={colors.gray.primary}
            onClick={() => {}}
            style={{ cursor: 'pointer' }}
          />
        </div>
        <div className="review-and-accept-payment-drawer-body">
          <PaymentProof formData={formData} />
          <div className="review-and-accept-payment-drawer-body-section">
            <PaymentDetails formData={formData} onUpdateValue={onUpdateValue} />
            <SelectInvoice
              formData={formData}
              onUpdateValue={onUpdateValue}
              selectedInvoices={selectedInvoices}
              setSelectedInvoices={setSelectedInvoices}
            />
          </div>
        </div>
      </div>
    </DrawerWrapper>
  );
};
