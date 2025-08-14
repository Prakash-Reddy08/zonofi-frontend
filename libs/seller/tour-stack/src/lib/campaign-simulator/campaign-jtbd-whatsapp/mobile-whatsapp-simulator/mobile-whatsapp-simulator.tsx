import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './mobile-whatsapp-simulator.scss';
import { useMobileWhatsappSimulator } from './hooks/use-mobile-whatsapp-simulator';
import { CustomInputTextArea } from './components';
import { MobileWhatsappSimulatorBody } from '../mobile-whatsapp-simulator-body/mobile-whatsapp-simulator-body';

interface MobileWhatsappSimulatorProps {
  changeToZonoMoneySimulator: (url: string) => void;
  setContentIndex: (val: number) => void;
}

export const MobileWhatsappSimulator: React.FC<
  MobileWhatsappSimulatorProps
> = ({ changeToZonoMoneySimulator, setContentIndex }) => {
  const {
    chatInputBorderRadius,
    customer,
    firmName,
    handleKeyDown,
    msgText,
    sendWhatsappMessage,
    setCustomer,
    setMsgText,
  } = useMobileWhatsappSimulator();

  return (
    <div className="mobile-whatsapp-simulator tertiary-font-regular">
      <div className="mobile-whatsapp-simulator-header">
        <div className="status-bar">
          <div className="status-bar-left">
            <span className="status-bar-left-time tertiary-font-semibold">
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
                <span className="details-heading tertiary-font-medium">
                  {firmName}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="mobile-whatsapp-simulator-body"
        style={{
          background: `url(${SHARED_PNGS.MobileWhatsappBackground})`,
        }}
      >
        <MobileWhatsappSimulatorBody
          changeToZonoMoneySimulator={changeToZonoMoneySimulator}
          customer={customer}
          setContentIndex={setContentIndex}
          setCustomer={setCustomer}
        />
      </div>
      <div className="mobile-whatsapp-simulator-footer">
        <div className="chat-bar">
          <img src={SHARED_SVGS.AddMediaIcon} alt="" className="chat-bar-add" />
          <div className="chat-bar-input">
            <CustomInputTextArea
              value={msgText}
              onChange={(e) => {
                setMsgText(e.target.value);
              }}
              minRows={1}
              maxRows={4}
              adornmentPosition="bottom"
              inputTextAreaStyle={{
                fontSize: '14px',
                borderRadius: chatInputBorderRadius,
                resize: 'none',
                overflow: 'hidden',
                outline: 'none',
              }}
              endAdornment={
                <img src={SHARED_SVGS.StickersBlueIcon} alt="" className="" />
              }
              inputFieldProps={{
                onKeyDown: handleKeyDown,
              }}
              placeholder="Message"
            />
          </div>
          <img
            src={SHARED_SVGS.SendBlueIcon}
            alt=""
            className="chat-bar-send"
            onClick={sendWhatsappMessage}
          />
        </div>
        <div className="footer-navigation">
          <div className="footer-navigation-bar" />
        </div>
      </div>
    </div>
  );
};
