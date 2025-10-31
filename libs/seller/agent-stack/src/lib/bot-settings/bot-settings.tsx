import React from 'react';
import './bot-settings.scss';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import {
  ZoButton,
  ZoInputText,
  ZoInputTextArea,
  ZoSelect,
  ZoSwitch,
} from '@zonofi/zo-components';
import { useBotSettings } from './hooks/use-bot-settings';
import Menu from '@mui/material/Menu';
import { ColorPicker } from './components/color-picker';

export const BotSettings: React.FC = () => {
  const {
    chatWidgetSettings,
    closePrimaryColorPicker,
    colors,
    copied,
    copyTheScript,
    handleHomeScreenLogoSelect,
    handleHomeScreenLogoUpload,
    handleLauncherLogoSelect,
    handleLauncherLogoUpload,
    homeScreenLogoRef,
    isSettingsChanged,
    isUpdatingSettings,
    launcherLogoRef,
    onPrimaryColorPickerClick,
    positions,
    primaryColorPickerOpen,
    primaryColorRef,
    updateChatWidgetSettings,
    updateLauncherBottomSpacing,
    updateLancherPosition,
    updateLauncherSideSpacing,
    updateLaunchMessageContent,
    updateLanuchMessageEnabled,
    updatePrimaryColor,
    updatePrimaryColorPalette,
    updateWelcomeMessage,
    widgetScript,
  } = useBotSettings();

  return (
    <div className="bot-settings">
      <div className="bot-settings-container">
        <div className="bot-settings-section">
          <div className="bot-settings-section-header">
            <span className="bot-settings-section-header-title primary-font-semibold">
              Branding
            </span>
          </div>
          <div className="bot-settings-section-item">
            <div className="bot-settings-section-item-text">
              <span className="bot-settings-section-item-text-heading primary-font-semibold">
                Primary Color
              </span>
              <span className="bot-settings-section-item-text-description primary-font-regular">
                Used in buttons, links message bubbles & more to highlight &
                emphasize
              </span>
            </div>
            <div className="bot-settings-section-item-colors">
              {colors.map((color) => {
                const selectedColor =
                  chatWidgetSettings?.branding?.primaryColor;
                return (
                  <div
                    className="color-palette"
                    style={{
                      backgroundColor: color,
                    }}
                    onClick={() => {
                      updatePrimaryColor(color);
                    }}
                  >
                    {color === selectedColor && (
                      <img src={SHARED_SVGS.WhiteTick} alt="" />
                    )}
                  </div>
                );
              })}
              <div
                ref={primaryColorRef}
                onClick={onPrimaryColorPickerClick}
                style={{
                  background: `url(${SHARED_SVGS.ColorPalette})`,
                }}
                className="color-picker"
              >
                {!colors.find(
                  (color) =>
                    color === chatWidgetSettings?.branding?.primaryColor
                ) && <img src={SHARED_SVGS.WhiteTick} alt="" />}
              </div>
            </div>
            <div className="bot-settings-section-item-color">
              <ZoInputText
                onBlur={() => {}}
                name=""
                value={chatWidgetSettings?.branding?.primaryColor}
                inputFieldProps={{
                  onChange: (e) => {
                    const val = e.target.value;
                    if (/^#?[0-9A-Fa-f]{0,6}$/.test(val) && val.length < 8) {
                      updatePrimaryColor(val);
                    } else {
                      updatePrimaryColor(
                        chatWidgetSettings?.branding?.primaryColor
                      );
                    }
                  },
                }}
                endAdornment={
                  <div
                    className="input-color-palette"
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '100%',
                      backgroundColor:
                        chatWidgetSettings?.branding?.primaryColor,
                      flexShrink: 0,
                    }}
                  />
                }
              />
            </div>
            <Menu
              id="basic-menu"
              anchorEl={primaryColorRef.current}
              open={primaryColorPickerOpen}
              onClose={closePrimaryColorPicker}
              MenuListProps={{
                style: {
                  paddingBottom: 0,
                  paddingTop: 0,
                },
              }}
            >
              <ColorPicker
                color={chatWidgetSettings?.branding?.primaryColor}
                onChangeComplete={updatePrimaryColorPalette}
              />
            </Menu>
          </div>
          <div className="bot-settings-section-seperator" />
          <div className="bot-settings-section-item">
            <div className="bot-settings-section-item-text">
              <span className="bot-settings-section-item-text-heading primary-font-semibold">
                Home Screen Logo
              </span>
              <span className="bot-settings-section-item-text-description primary-font-regular">
                Add PNG, JPG, or GIF. Your logo may be resized to fit the
                header.
              </span>
            </div>
            <div
              className="bot-settings-section-item-logo"
              onClick={handleHomeScreenLogoSelect}
            >
              <img
                src={chatWidgetSettings?.branding?.homeScreenLogo}
                alt=""
                width={48}
                height={48}
              />
            </div>
            <input
              type="file"
              ref={homeScreenLogoRef}
              onChange={handleHomeScreenLogoUpload}
              accept=".jpg,.png,.jpeg"
              style={{ display: 'none' }}
            />
          </div>
          <div className="bot-settings-section-seperator" />
          <div className="bot-settings-section-item">
            <div className="bot-settings-section-item-text">
              <span className="bot-settings-section-item-text-heading primary-font-semibold">
                Launcher Logo
              </span>
              <span className="bot-settings-section-item-text-description primary-font-regular">
                Show your logo on your Messenger's launcher. Square images (PNG,
                JPG, or GIF 72×72px) with transparent backgrounds work best.
              </span>
            </div>
            <div
              className="bot-settings-section-item-logo"
              onClick={handleLauncherLogoSelect}
            >
              <img
                src={chatWidgetSettings?.branding?.launcherLogo}
                alt=""
                width={48}
                height={48}
              />
            </div>
            <input
              type="file"
              ref={launcherLogoRef}
              onChange={handleLauncherLogoUpload}
              accept=".jpg,.png,.jpeg"
              style={{ display: 'none' }}
            />
          </div>
          {/* <div className="bot-settings-section-seperator" />
          <div className="bot-settings-section-item">
            <div className="bot-settings-section-item-text">
              <span className="bot-settings-section-item-text-heading primary-font-semibold">
                Header Background
              </span>
              <span className="bot-settings-section-item-text-description primary-font-regular">
                Add solid color for your Header Background.
              </span>
            </div>
            <div
              className="bot-settings-section-item-picker"
              ref={headerBackgroundRef}
              onClick={onHeaderBackgroundPickerClick}
            >
              <span className="bot-settings-section-item-picker-text primary-font-regular">
                {chatWidgetSettings?.branding?.headerBackground}
              </span>
              <span
                className="bot-settings-section-item-picker-color"
                style={{
                  backgroundColor:
                    chatWidgetSettings?.branding?.headerBackground,
                }}
              />
            </div>
            <Menu
              id="basic-menu"
              anchorEl={headerBackgroundRef.current}
              open={headerBackgroundPickerOpen}
              onClose={closeHeaderBackgroundPicker}
              MenuListProps={{
                style: {
                  paddingBottom: 0,
                  paddingTop: 0,
                },
              }}
            >
              <ColorPicker
                color={chatWidgetSettings?.branding?.headerBackground}
                onChangeComplete={updateHeaderBackground}
              />
            </Menu>
          </div> */}
        </div>
        <div className="bot-settings-section">
          <div className="bot-settings-section-header">
            <div className="bot-settings-section-header-text">
              <span className="bot-settings-section-header-text-title primary-font-semibold">
                Show dynamic welcome message by default
              </span>
              <span className="bot-settings-section-header-text-description primary-font-regular">
                Turn this on to display a dynamic welcome message automatically.
                Turn it off to add and customize your own welcome message.
              </span>
            </div>
            <div className="bot-settings-section-header-switch">
              <ZoSwitch
                checked={chatWidgetSettings?.launchMessage?.enabled ?? false}
                onClick={updateLanuchMessageEnabled}
              />
            </div>
          </div>
          <div className="bot-settings-section-body">
            <ZoInputTextArea
              onChange={(e) => {
                if (chatWidgetSettings?.launchMessage?.enabled) {
                  updateLaunchMessageContent(e.target.value);
                } else {
                  updateWelcomeMessage(e.target.value);
                }
              }}
              value={
                chatWidgetSettings?.launchMessage?.enabled
                  ? chatWidgetSettings?.launchMessage?.content
                  : chatWidgetSettings?.welcomeMessage
              }
              placeholder="Type Message here..."
              inputTextAreaStyle={{
                fontSize: '14px',
                height: '80px',
                transition: 'all 0.3s ease-in-out',
                ...(chatWidgetSettings?.launchMessage?.enabled
                  ? { backgroundColor: '#F5F5F5' }
                  : {}),
              }}
              disabled={chatWidgetSettings?.launchMessage?.enabled}
            />
          </div>
        </div>
        <div className="bot-settings-section">
          <div className="bot-settings-section-header vertical-header">
            <span className="bot-settings-section-header-title primary-font-semibold">
              Launcher Position
            </span>
            <span className="bot-settings-section-header-description primary-font-regular">
              Adjust your launcher’s positioning on computers & tablets
            </span>
          </div>
          <div className="bot-settings-section-options">
            <div className="option-item">
              <span className="option-item-text primary-font-semibold">
                Position
              </span>
              <div className="option-item-body">
                <ZoSelect
                  options={positions}
                  value={
                    positions.find(
                      (item) =>
                        item.value === chatWidgetSettings?.launcher?.position
                    )?.label
                  }
                  onSelectValue={(value) => {
                    updateLancherPosition(value);
                  }}
                  placeholder={''}
                  customInputStyle={{
                    width: '95px',
                    borderRadius: '50px',
                  }}
                />
              </div>
            </div>
            <div className="option-item">
              <span className="option-item-text primary-font-semibold">
                Side spacing
              </span>
              <div className="option-item-body">
                <ZoInputText
                  onBlur={() => {}}
                  name=""
                  customZoInputContainerStyle={{
                    width: '50px',
                  }}
                  value={chatWidgetSettings?.launcher?.sideSpacing}
                  inputType="number"
                  inputFieldProps={{
                    onChange: (e) => {
                      const value = Number(e.target.value);
                      updateLauncherSideSpacing(value);
                    },
                  }}
                />
                <span className="option-item-body-text primary-font-regular">
                  px
                </span>
              </div>
            </div>
            <div className="option-item">
              <span className="option-item-text primary-font-semibold">
                Bottom spacing
              </span>
              <div className="option-item-body">
                <ZoInputText
                  onBlur={() => {}}
                  name=""
                  customZoInputContainerStyle={{
                    width: '50px',
                  }}
                  value={chatWidgetSettings?.launcher?.bottomSpacing}
                  inputType="number"
                  inputFieldProps={{
                    onChange: (e) => {
                      const value = Number(e.target.value);
                      updateLauncherBottomSpacing(value);
                    },
                  }}
                />
                <span className="option-item-body-text primary-font-regular">
                  px
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="bot-settings-section">
          <div className="bot-settings-section-header vertical-header">
            <span className="bot-settings-section-header-title primary-font-semibold">
              Almost Done
            </span>
            <span className="bot-settings-section-header-description primary-font-regular">
              Now paste the code below at the end of your <b>&lt;body/&gt;</b>{' '}
              tag on your website
            </span>
          </div>
          <div className="bot-settings-section-block">
            <div className="bot-settings-section-block-header">
              <div className="bot-settings-section-block-header-left">
                <div className="bot-settings-section-block-header-left-circle red-circle" />
                <div className="bot-settings-section-block-header-left-circle yellow-circle" />
                <div className="bot-settings-section-block-header-left-circle green-circle" />
              </div>
              <div className="bot-settings-section-block-header-right">
                <ZoButton
                  onClick={() => {
                    copyTheScript();
                  }}
                  className="copy-btn tertiary-font-semibold"
                  label={copied ? 'Copied' : 'Copy'}
                />
              </div>
            </div>
            <div className="bot-settings-section-block-script">
              <span className="code-script tertiary-font-regular">
                {widgetScript}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="bot-settings-preview">
        <div className="bot-settings-preview-container">
          <span className="bot-settings-preview-heading primary-font-semibold">
            Bot Preview
          </span>
          <div
            className="bot-settings-preview-body"
            style={{
              ...(chatWidgetSettings?.launcher?.position === 'right'
                ? { alignItems: 'flex-end' }
                : { alignItems: 'flex-start' }),
            }}
          >
            <div className="bot-settings-preview-body-mobile">
              <div
                className="profile-bar"
                style={{
                  backgroundColor: chatWidgetSettings?.branding?.primaryColor,
                }}
              >
                <img
                  src={SHARED_SVGS.ToggleOpen}
                  alt=""
                  className="profile-bar-back"
                />
                <div className="profile-bar-content">
                  <img
                    src={chatWidgetSettings?.branding?.homeScreenLogo}
                    alt=""
                    className="profile-bar-content-icon"
                  />
                  <span className="profile-bar-content-text tertiary-font-semibold">
                    Agri Tech Pvt
                  </span>
                </div>
              </div>
              <div
                className="bot-settings-preview-body-mobile-body"
                style={{
                  background: `url(${SHARED_PNGS.MobileWhatsappBackground})`,
                }}
              />
              <div className="bot-settings-preview-body-mobile-footer">
                <div className="chat-input">
                  <span className="chat-input-text tertiary-font-regular">
                    Ask me anything
                  </span>
                </div>
                <div
                  className="send-btn"
                  style={{
                    backgroundColor: chatWidgetSettings?.branding?.primaryColor,
                  }}
                >
                  <img
                    src={SHARED_SVGS.SendIcon}
                    alt=""
                    className="send-btn-icon"
                  />
                </div>
              </div>
            </div>
            <div className="bot-settings-preview-body-logo">
              <img
                src={chatWidgetSettings?.branding?.launcherLogo}
                alt=""
                width={48}
                height={48}
              />
            </div>
          </div>
        </div>
        {isSettingsChanged && (
          <ZoButton
            onClick={() => {
              if (!isUpdatingSettings) updateChatWidgetSettings();
            }}
            label="Save Changes"
            className="bot-settings-preview-button"
            isLoading={isUpdatingSettings}
          />
        )}
      </div>
    </div>
  );
};
