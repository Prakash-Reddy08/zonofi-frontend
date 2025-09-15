import React from 'react';
import './zo-sync-purchase-nudge-modal.scss';
import { ZoButton } from '@zonofi/zo-components';
import {
  dispatch,
  updateChosenPlanInMyAccount,
  updateInfoModal,
  updateIsPaymentModalOpen,
  updateOverlay,
} from '@zonofi/seller-rtk-store';
import { PNGS } from '../../Assets';
import { plans } from '../../MyAccount';

interface ZoSyncPaymentNudgeModalProps {
  setContentIndex: (val: number) => void;
}
export const ZoSyncPaymentNudgeModal: React.FC<
  ZoSyncPaymentNudgeModalProps
> = ({ setContentIndex }) => {
  return (
    <div
      className="zo-sync-payment-nudge-modal-overlay"
      onClick={() => {
        dispatch(updateInfoModal(null));
      }}
    >
      <div className="zo-sync-payment-nudge-modal">
        <div className="zo-sync-payment-nudge-modal-text">
          <img src={PNGS.MagicStar} width={140} height={140} alt="magic star" />
          <div
            className="zo-sync-payment-nudge-modal-text"
            style={{ paddingTop: '36px' }}
          >
            <span className="zo-sync-payment-nudge-modal-text-header primary-font-semibold">
              ZoSync is part of our Premium Plans
            </span>
            <span className="zo-sync-payment-nudge-modal-text-description primary-font-regular">
              You don’t have an active plan. Purchase a plan to start syncing
              your ERP with ZöTok.
            </span>
          </div>
        </div>
        <div className="zo-sync-payment-nudge-modal-footer">
          <ZoButton
            onClick={() => {
              dispatch(updateInfoModal(null));
            }}
            className="zo-sync-payment-nudge-modal-footer-secondary primary-font-semibold closeBtn"
            label={'Close'}
          />
          <ZoButton
            onClick={() => {
              dispatch(updateOverlay(true));
              dispatch(updateIsPaymentModalOpen(true));
              setContentIndex(5);
              dispatch(updateInfoModal(null));
            }}
            className="zo-sync-payment-nudge-modal-footer-primary primary-font-semibold"
            label={'Purchase Plan'}
          />
        </div>
      </div>
    </div>
  );
};
