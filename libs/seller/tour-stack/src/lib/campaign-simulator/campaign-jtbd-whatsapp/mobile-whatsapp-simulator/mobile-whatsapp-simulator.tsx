import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './mobile-whatsapp-simulator.scss';
import { ZoInputText } from '@zonofi/zo-components';
import { WhatsappChatSimulator } from '../whatspp-chat-simulator/whatsapp-chat-simulator';

interface MobileWhatsappSimulatorProps {
  dummy?: never;
}
export const MobileWhatsappSimulator: React.FC<
  MobileWhatsappSimulatorProps
> = ({ dummy }) => {
  const workspace = useAppSelector(getWorkspace);
  return (
    <div className="mobile-whatsapp-simulator primary-font-regular">
      <div className="mobile-whatsapp-simulator-header">
        <div className="status-bar">
          <div className="status-bar-left">
            <span className="status-bar-left-time primary-font-semibold">
              9:41
            </span>
          </div>
          <div className="status-bar-right">
            <img
              src={SHARED_PNGS.StatusBarIcons}
              alt=""
              className="status-bar-right-icons"
            />
          </div>
        </div>
        <div className="profile-bar">
          <div className="profile-bar-left">
            <img
              src={SHARED_SVGS.BackBlueIcon}
              alt=""
              className="profile-bar-left-back"
            />
            <div className="profile-bar-left-data">
              <img
                src={SHARED_PNGS.ProfileIcon}
                alt=""
                className="profile-bar-left-data-icon"
              />
              <div className="profile-bar-left-data-details">
                <span className="details-heading primary-font-semibold">
                  {workspace?.spaceName ?? '-'}
                </span>
                <span className="details-description">
                  tap here for contact info
                </span>
              </div>
            </div>
          </div>
          <div className="profile-bar-right">
            <img
              src={SHARED_SVGS.VideoCallIcon}
              alt=""
              className="profile-bar-right-icon"
            />
            <img
              src={SHARED_SVGS.AudioCallIcon}
              alt=""
              className="profile-bar-right-icon"
            />
          </div>
        </div>
      </div>
      <div
        className="mobile-whatsapp-simulator-body"
        style={{
          background: `url(${SHARED_PNGS.MobileWhatsappBackground})`,
        }}
      >
        <WhatsappChatSimulator />
      </div>
      <div className="mobile-whatsapp-simulator-footer">
        <div className="chat-bar">
          <img src={SHARED_SVGS.AddMediaIcon} alt="" className="chat-bar-add" />
          <div className="chat-bar-input">
            <ZoInputText
              name=""
              onBlur={() => {}}
              placeholder="Ask me anything"
              endAdornment={<img src={SHARED_SVGS.StickersBlueIcon} alt="" />}
            />
          </div>
        </div>
        <div className="footer-navigation" />
      </div>
    </div>
  );
};
