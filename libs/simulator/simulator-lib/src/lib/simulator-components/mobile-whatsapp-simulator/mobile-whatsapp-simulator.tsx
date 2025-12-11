import React from 'react';
import './mobile-whatsapp-simulator.scss';
import {
  CountriesList,
  CustomInputTextArea,
  CustomSwipeableDrawer,
  WhatsappChatMenu,
  ZoTooltip,
} from './components';
import { JTBD_PNGS, JTBD_SVGS } from '../../assets';
import { WhatsappChatSimulator } from './components/whatspp-chat-simulator/whatsapp-chat-simulator';
import { ZonoMoneySimulator } from '../../zono-money-simulator/zono-money-simulator';
import { SimulatorScreenEnum } from '../../common/interface';
import { useWidgetContext } from './hooks/widget-context-provider';
import { isColorDark } from '@zonofi/simulator-common';

export const MobileWhatsappSimulator: React.FC = () => {
  const {
    closeCountriesDrawer,
    containerRef,
    countryDrawerOpen,
    firmName,
    handleKeyDown,
    hideInput,
    inputRef,
    isUrlLoading,
    menuItems,
    msgText,
    onCloseMenu,
    onMenuItemClick,
    onSendMenuClick,
    openMenu,
    selectedCountry,
    sendWhatsappMessage,
    setMsgText,
    setSelectedCountry,
    setSimulatorScreen,
    simulatorScreen,
    simulatorUrlDomain,
    quickReply,
    zonoMoneyUrl,
    chatWidgetTheme,
  } = useWidgetContext();

  return (
    <div className="mobile-whatsapp-simulator tertiary-font-regular">
      <div
        className="profile-bar"
        style={{ background: chatWidgetTheme?.branding?.primaryColor }}
      >
        <ZoTooltip
          title={firmName}
          arrowDirection="bottom"
          theme="dark"
          hideIcon={true}
        >
          <img
            src={
              chatWidgetTheme?.branding?.homeScreenLogo ?? JTBD_PNGS.ProfileIcon
            }
            alt=""
            className="profile-bar-icon"
          />
        </ZoTooltip>
        <ZoTooltip
          title={firmName}
          arrowDirection="bottom"
          theme="dark"
          hideIcon={true}
        >
          <span
            className="profile-details-heading tertiary-font-bold"
            style={{
              color: isColorDark(chatWidgetTheme?.branding?.primaryColor)
                ? '#fff'
                : '#000',
            }}
          >
            {firmName}
          </span>
        </ZoTooltip>
      </div>
      <div
        className="mobile-whatsapp-simulator-body"
        style={{
          background: chatWidgetTheme?.colors?.chatBackgroundColor,
        }}
        ref={containerRef}
      >
        <WhatsappChatSimulator />
      </div>
      <div className="mobile-whatsapp-simulator-footer">
        <div
          className="chat-bar"
          style={{
            background: chatWidgetTheme?.colors?.senderTextColor,
          }}
        >
          {!hideInput && (
            <>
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
                    fontSize: '16px',
                    background:
                      chatWidgetTheme?.colors?.inputTextAreaBackgroundColor,
                    resize: 'none',
                    overflow: 'hidden',
                    outline: 'none',
                    lineHeight: '24px',
                    letterSpacing: '0.2px',
                    // marginLeft: '10px !important',
                    margin: '0px !important',
                    // padding: '0px 12px',
                    borderRadius: '21px',
                  }}
                  inputFieldProps={{
                    onKeyDown: handleKeyDown,
                  }}
                  placeholder="Ask me anything"
                  ref={inputRef}
                />
              </div>
              <div
                className="chat-bar-send"
                onClick={() => sendWhatsappMessage()}
                style={{
                  backgroundColor: chatWidgetTheme?.branding?.primaryColor,
                }}
              >
                <img
                  src={JTBD_SVGS.SendIcon}
                  alt=""
                  width={16}
                  height={18}
                  className="chat-bar-send-icon"
                />
              </div>
            </>
          )}
        </div>
      </div>
      {
        <CustomSwipeableDrawer
          open={countryDrawerOpen}
          onClose={closeCountriesDrawer}
          height="60%"
          maxHeight="60%"
        >
          <CountriesList
            closeCountriesDrawer={closeCountriesDrawer}
            selectedCountry={selectedCountry}
            setSelectedCountry={setSelectedCountry}
            showCountryCode={true}
          />
        </CustomSwipeableDrawer>
      }
      <CustomSwipeableDrawer
        open={openMenu}
        onClose={onCloseMenu}
        maxHeight="80%"
        height="80%"
      >
        <WhatsappChatMenu
          items={menuItems}
          onClose={onCloseMenu}
          onMenuItemClick={onMenuItemClick}
          onSendClick={onSendMenuClick}
          quickReply={quickReply}
        />
      </CustomSwipeableDrawer>
      <ZonoMoneySimulator
        isLoading={isUrlLoading}
        onClose={() => {
          setSimulatorScreen(SimulatorScreenEnum.WHATSAPP);
        }}
        open={simulatorScreen === SimulatorScreenEnum.ZONOMONEY}
        simulatorUrlDomain={simulatorUrlDomain}
        zonoMoneyUrl={zonoMoneyUrl}
      />
    </div>
  );
};
