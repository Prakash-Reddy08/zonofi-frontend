import React, { useContext, useEffect, useMemo, useState } from 'react';
import { CustomSvg, Modal, ThemeContext } from '@zonofi/shared';
import './opt-in-modal.scss';
import { ChatSVGS } from '@zonofi/chats-common';
import { getConfigValue } from '@zonofi/common';
import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';

interface OptInModalProps {
  open: boolean;
  onClickClose: () => any;
}

export const OptInModal: React.FC<OptInModalProps> = ({
  open,
  onClickClose,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspaceName = useAppSelector(getWorkspace).spaceName;
  const wapp_platform_number = getConfigValue('WAPP_PLATFORM_NUMBER');
  const [copied, setCopied] = useState(false);

  const messageToCopy = useMemo(() => {
    return `ZöTok\n- - - - - - - - - - - - - - - - - - - - - - - - - - - -\nYour seller Sridhar Inc. has sent you this message to enable the transactional and marketing communications.\nClick on the below link to enable the communications.\nhttps://api.whatsapp.com/send/?phone=${encodeURIComponent(
      wapp_platform_number || ''
    )}&text=Start`;
  }, [wapp_platform_number]);

  useEffect(() => {
    if (copied) {
      setTimeout(() => {
        setCopied(false);
      }, 1500);
    }
  }, [copied]);

  return (
    <Modal
      open={open}
      onClickClose={onClickClose}
      customModalStyle={{
        width: '28%',
        paddingTop: '2%',
        paddingBottom: '2%',
        paddingHorizontal: 25,
      }}
      modalContent={
        <div className="opt-in-modal">
          <span
            className="opt-in-modal-title comms-font-size-sub-heading"
            style={theme.fontConfig.semiBold}
          >
            Share Link
          </span>
          <span
            className="opt-in-modal-description comms-font-size-regular"
            style={theme.fontConfig.regular}
          >
            Click on the below “copy message” button to copy the message. Send
            the copied message to the buyer personal WhatsApp.
          </span>
          <div
            className="opt-in-modal-body"
            style={{
              backgroundImage: `url(${ChatSVGS.ChatBackground})`,
              backgroundRepeat: 'repeat',
              backgroundColor: '#FCF9F3',
            }}
          >
            <div className="opt-in-modal-msg">
              <span
                className="comms-font-size-small"
                style={{ ...theme.fontConfig.regular, color: '#1D8459' }}
              >
                You
              </span>
              <span
                className="comms-font-size-small"
                style={{ ...theme.fontConfig.semiBold, color: '#1D1D22' }}
              >
                ZöTok
              </span>
              <span>
                - - - - - - - - - - - - - - - - - - - - - - - - - - - -
              </span>
              <span
                className="comms-font-size-small"
                style={theme.fontConfig.regular}
              >
                Your seller <b>{workspaceName}</b> has sent you this message to
                enable the transactional and marketing communications.
                <br />
                <br />
                Click on the below link to enable the communications.
                <br />
                <br />
                https://api.whatsapp.com/send/?phone=
                {encodeURIComponent(wapp_platform_number || '')}&text=Start
              </span>
            </div>
          </div>
          <div className="opt-in-modal-footer">
            <span
              className={`opt-in-modal-footer-btn  comms-font-size-regular ${
                copied ? 'opt-in-modal-footer-btn-copied' : ''
              }`}
              style={theme.fontConfig.regular}
              onClick={() => {
                navigator.clipboard.writeText(messageToCopy);
                setCopied(true);
              }}
            >
              {copied ? null : (
                <CustomSvg
                  svg={ChatSVGS.CopyGreyComponent}
                  colors={{ fill: '#fff' }}
                />
              )}
              {copied ? 'Copied' : 'Copy Message'}
            </span>
          </div>
        </div>
      }
    />
  );
};
