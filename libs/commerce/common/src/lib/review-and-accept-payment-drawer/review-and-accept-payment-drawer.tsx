import React from 'react';
import DrawerWrapper from '../drawer-wrapper/drawer-wrapper';
import './review-and-accept-payment-drawer.scss';
import { Avatar } from '@zonofi/chats-web';
import { SVGS } from '@zonofi/commerce-design-system';
import { colors } from '@zonofi/shared';
import { PaymentProof } from './components/payment-proof';
import { PaymentDetails } from './components/payment-details';

export const ReviewAcceptPaymentDrawer: React.FC = () => {
  return (
    <DrawerWrapper open={true} onClose={() => {}} width="90%">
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
          <PaymentProof />
          <PaymentDetails />
        </div>
      </div>
    </DrawerWrapper>
  );
};
