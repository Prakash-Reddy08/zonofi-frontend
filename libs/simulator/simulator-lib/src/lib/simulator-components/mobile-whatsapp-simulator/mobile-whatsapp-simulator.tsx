import React from 'react';
import './mobile-whatsapp-simulator.scss';
import { useMobileWhatsappSimulator } from './hooks/use-mobile-whatsapp-simulator';
import {
  CountriesList,
  CustomInputTextArea,
  CustomSwipeableDrawer,
  WhatsappChatMenu,
} from './components';
import { JTBD_PNGS, JTBD_SVGS } from '../../assets';
import { WhatsappChatSimulator } from './components/whatspp-chat-simulator/whatsapp-chat-simulator';
import { ZonoMoneySimulator } from '../../zono-money-simulator/zono-money-simulator';
import { SimulatorScreenEnum } from '../../common/interface';

export const MobileWhatsappSimulator: React.FC = () => {
  const {
    changeToZonoMoneySimulator,
    chatContainerRef,
    closeCountriesDrawer,
    containerRef,
    countryDrawerOpen,
    firmName,
    groupedMessages,
    handleKeyDown,
    hideInput,
    inputRef,
    menuItems,
    msgText,
    onCloseMenu,
    onMenuClick,
    onMenuItemClick,
    onSendMenuClick,
    openCountriesDrawer,
    openMenu,
    publishChatMessage,
    publishQuickReply,
    selectedCountry,
    sendWhatsappMessage,
    setMsgText,
    setSelectedCountry,
    setSimulatorScreen,
    simulatorScreen,
    quickReply,
    zonoMoneyUrl,
    chatWidgetTheme,
  } = useMobileWhatsappSimulator();

  return (
    <div className="mobile-whatsapp-simulator tertiary-font-regular">
      <div
        className="profile-bar"
        style={{ background: chatWidgetTheme?.branding?.primaryColor }}
      >
        <img
          src={
            chatWidgetTheme?.branding?.homeScreenLogo ?? JTBD_PNGS.ProfileIcon
          }
          alt=""
          className="profile-bar-icon"
        />
        <div className="profile-bar-details">
          <span className="details-heading tertiary-font-bold">{firmName}</span>
        </div>
      </div>
      <div
        className="mobile-whatsapp-simulator-body"
        style={{
          background: chatWidgetTheme?.colors?.chatBackgroundColor,
        }}
        ref={containerRef}
      >
        <WhatsappChatSimulator
          changeToZonoMoneySimulator={changeToZonoMoneySimulator}
          chatContainerRef={chatContainerRef}
          closeCountriesDrawer={closeCountriesDrawer}
          countryDrawerOpen={countryDrawerOpen}
          groupedMessages={groupedMessages}
          onMenuClick={onMenuClick}
          openCountriesDrawer={openCountriesDrawer}
          publishInputMessage={publishChatMessage}
          publishQuickReply={publishQuickReply}
          selectedCountry={selectedCountry}
        />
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
      {openMenu && (
        <CustomSwipeableDrawer
          open={openMenu}
          onClose={onCloseMenu}
          maxHeight="80%"
          height="80%"
        >
          <WhatsappChatMenu
            items={menuItems}
            onMenuItemClick={onMenuItemClick}
            onSendClick={onSendMenuClick}
            quickReply={quickReply}
          />
        </CustomSwipeableDrawer>
      )}
      <ZonoMoneySimulator
        onClose={() => {
          setSimulatorScreen(SimulatorScreenEnum.WHATSAPP);
        }}
        open={simulatorScreen === SimulatorScreenEnum.ZONOMONEY}
        zonoMoneyUrl={zonoMoneyUrl}
      />
    </div>
  );
};
