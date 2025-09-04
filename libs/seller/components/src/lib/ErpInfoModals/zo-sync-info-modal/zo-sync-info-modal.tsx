import React from 'react';
import './zo-sync-info-modal.scss';
import { ZoButton } from '@zonofi/zo-components';
import {
  dispatch,
  InfoModalEnum,
  updateInfoModal,
} from '@zonofi/seller-rtk-store';

interface ZoSyncInfoModalProps {}
export const ZoSyncInfoModal: React.FC<ZoSyncInfoModalProps> = () => {
  return (
    <div
      className="zo-sync-info-modal-overlay"
      onClick={() => {
        dispatch(updateInfoModal(null));
      }}
    >
      <div className="zo-sync-info-modal" onClick={(e) => e.stopPropagation()}>
        <div className="zo-sync-info-modal-content">
          <span className="zo-sync-info-modal-content-header primary-font-semibold">
            Integrate Your ERP
          </span>
          <span className="zo-sync-info-modal-content-sub-header primary-font-semibold">
            Boost Your Business with ZoSync
          </span>
          <div className="zo-sync-info-modal-content-text">
            <span className="zo-sync-info-modal-content-text-header primary-font-semibold">
              Seamless ERP Integration
            </span>
            <span className="zo-sync-info-modal-content-text-description primary-font-regular">
              ZoSync connects your ERP system directly with ZöTok, ensuring your
              data stays accurate and up to date. No manual entries, no
              delays—just smooth, real-time synchronization between your sales,
              inventory, and accounting records.
            </span>
          </div>
          <div className="zo-sync-info-modal-content-text">
            <span className="zo-sync-info-modal-content-text-header primary-font-semibold">
              Real-Time Ledger Updates
            </span>
            <span className="zo-sync-info-modal-content-text-description primary-font-regular">
              With ZoSync, your ledger balances and transactions are always
              current. As soon as your ERP updates, the information reflects in
              ZöTok, enabling faster decisions and accurate financial tracking.
            </span>
            <br />
            <span className="zo-sync-info-modal-content-text-description primary-font-regular">
              ✓ Automation That Saves Time
            </span>
            <span className="zo-sync-info-modal-content-text-description primary-font-regular">
              ✓ By removing repetitive manual tasks, ZoSync frees your team to
              focus on sales, customer engagement, and business growth rather
              than data maintenance. ✓ Better Customer Communication
            </span>
            <span className="zo-sync-info-modal-content-text-description primary-font-regular">
              ✓ Better Customer Communication
            </span>
            <span className="zo-sync-info-modal-content-text-description primary-font-regular">
              ✓ Accurate ledger and inventory data allows you to provide timely
              payment reminders, resolve disputes quickly, and improve trust
              with your customers.
            </span>
          </div>
          <div className="zo-sync-info-modal-content-text">
            <span className="zo-sync-info-modal-content-text-header primary-font-semibold">
              Key Benefits at a Glance
            </span>
            <span className="zo-sync-info-modal-content-text-description primary-font-regular">
              <span role="img" aria-label="sync">
                🔄
              </span>{' '}
              Auto-sync between ERP and ZöTok in real time
            </span>
            <span className="zo-sync-info-modal-content-text-description primary-font-regular">
              <span role="img" aria-label="sync">
                📊
              </span>{' '}
              Accurate ledgers for better financial clarity
            </span>
            <span className="zo-sync-info-modal-content-text-description primary-font-regular">
              <span role="img" aria-label="sync">
                ⏳
              </span>{' '}
              Time savings through automation{' '}
            </span>
            <span className="zo-sync-info-modal-content-text-description primary-font-regular">
              <span role="img" aria-label="sync">
                🤝
              </span>{' '}
              Improved customer trust with up-to-date info{' '}
            </span>
            <span className="zo-sync-info-modal-content-text-description primary-font-regular">
              <span role="img" aria-label="sync">
                📦
              </span>{' '}
              Inventory sync for precise order management{' '}
            </span>
          </div>
        </div>
        <div className="zo-sync-info-modal-footer">
          <span className="zo-sync-info-modal-footer-text primary-font-semibold">
            Activate ZoSync to integrate with your ERP.
          </span>
          <div className="zo-sync-info-modal-footer-button">
            <ZoButton
              onClick={() => {
                dispatch(updateInfoModal(null));
              }}
              className="zo-sync-info-modal-footer-button-secondary primary-font-semibold closeBtn"
              label={'Close'}
            />
            <ZoButton
              onClick={() => {
                dispatch(
                  updateInfoModal(InfoModalEnum.ZO_SYNC_PURCHACE_NUDGE_MODAL)
                );
              }}
              className="zo-sync-info-modal-footer-button-primary primary-font-semibold"
              label={'Activate ZoSync'}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
