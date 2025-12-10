import React from 'react';
import './bot-settings.scss';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { Copy, Check } from 'lucide-react';
import {
  ZoButton,
  ZoInputText,
  ZoInputTextArea,
  ZoSelect,
  ZoSwitch,
  ZoToast,
  ZoTooltip,
} from '@zonofi/zo-components';
import { useBotSettings } from './hooks/use-bot-settings';
import Menu from '@mui/material/Menu';
import { ColorPicker } from './components/color-picker';
import { isColorDark } from '@zonofi/common';

export const BotSettings: React.FC = () => {
  const {
    chatWidgetSettings,
    closePrimaryColorPicker,
    colors,
    companyName,
    copied,
    copyTheScript,
    deleteHomeScreenLogo,
    deleteLauncherLogo,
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
    updateBotName,
    updateChatWidgetSettings,
    updateIsCustomBotName,
    updateLauncherBottomSpacing,
    updateLancherPosition,
    updateLauncherSideSpacing,
    updateLaunchMessageContent,
    updateLanuchMessageEnabled,
    updatePrimaryColor,
    updatePrimaryColorPalette,
    widgetScript,
    zoToastObj,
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
          <div className="bot-settings-section-horizontal">
            <div className="bot-settings-section-horizontal-item">
              <div className="bot-settings-section-horizontal-item-text">
                <span className="bot-settings-section-horizontal-item-text-heading primary-font-semibold">
                  Launcher Logo
                </span>
                <span className="bot-settings-section-horizontal-item-text-description primary-font-regular">
                  Show your logo on your Messenger's launcher. Square images
                  (PNG, JPG, or GIF 72×72px) with transparent backgrounds work
                  best.
                </span>
              </div>
              <div className="bot-settings-section-horizontal-item-logo">
                {chatWidgetSettings?.branding?.launcherLogo ? (
                  <ZoTooltip
                    title={
                      <div className="logo-tooltip">
                        <img
                          src={SHARED_SVGS.CloudUploadIcon}
                          alt=""
                          width={20}
                          height={20}
                          className="logo-tooltip-icon"
                          onClick={handleLauncherLogoSelect}
                        />
                        <img
                          src={SHARED_SVGS.DeleteWhiteIcon}
                          alt=""
                          width={20}
                          height={20}
                          className="logo-tooltip-icon"
                          onClick={deleteLauncherLogo}
                        />
                      </div>
                    }
                    hideIcon={true}
                  >
                    <img
                      src={chatWidgetSettings?.branding?.launcherLogo}
                      alt=""
                      width={48}
                      height={48}
                    />
                  </ZoTooltip>
                ) : (
                  <div
                    className="upload-btn"
                    onClick={handleLauncherLogoSelect}
                  >
                    <img
                      src={SHARED_SVGS.CloudUploadBlue}
                      alt=""
                      className="upload-btn-icon"
                    />
                  </div>
                )}
              </div>
              <input
                type="file"
                ref={launcherLogoRef}
                onChange={handleLauncherLogoUpload}
                accept=".jpg,.png,.jpeg"
                style={{ display: 'none' }}
              />
            </div>

            <div className="bot-settings-section-horizontal-seperator" />
            <div className="bot-settings-section-horizontal-item">
              <div className="bot-settings-section-horizontal-item-text">
                <span className="bot-settings-section-horizontal-item-text-heading primary-font-semibold">
                  Chat Header Logo
                </span>
                <span className="bot-settings-section-horizontal-item-text-description primary-font-regular">
                  Add PNG, JPG, or GIF. Your logo may be resized to fit the
                  header.
                </span>
              </div>
              <div className="bot-settings-section-horizontal-item-logo">
                {chatWidgetSettings?.branding?.homeScreenLogo ? (
                  <ZoTooltip
                    title={
                      <div className="logo-tooltip">
                        <img
                          src={SHARED_SVGS.CloudUploadIcon}
                          alt=""
                          width={20}
                          height={20}
                          className="logo-tooltip-icon"
                          onClick={handleHomeScreenLogoSelect}
                        />
                        <img
                          src={SHARED_SVGS.DeleteWhiteIcon}
                          alt=""
                          width={20}
                          height={20}
                          className="logo-tooltip-icon"
                          onClick={deleteHomeScreenLogo}
                        />
                      </div>
                    }
                    hideIcon={true}
                  >
                    <img
                      src={chatWidgetSettings?.branding?.homeScreenLogo}
                      alt=""
                      width={48}
                      height={48}
                    />
                  </ZoTooltip>
                ) : (
                  <div
                    className="upload-btn"
                    onClick={handleHomeScreenLogoSelect}
                  >
                    <img
                      src={SHARED_SVGS.CloudUploadBlue}
                      alt=""
                      className="upload-btn-icon"
                    />
                  </div>
                )}
              </div>
              <input
                type="file"
                ref={homeScreenLogoRef}
                onChange={handleHomeScreenLogoUpload}
                accept=".jpg,.png,.jpeg"
                style={{ display: 'none' }}
              />
            </div>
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
                Bot Name
              </span>
              <span className="bot-settings-section-header-text-description primary-font-regular">
                Turn this on to display bot name for the response messages.
              </span>
            </div>
            <div className="bot-settings-section-header-switch">
              <ZoSwitch
                checked={chatWidgetSettings?.botName?.isCustom ?? false}
                onClick={updateIsCustomBotName}
              />
            </div>
          </div>
          <div className="bot-settings-section-body">
            <ZoInputText
              onBlur={() => {}}
              name=""
              customZoInputContainerStyle={{
                width: '250px',
                ...(!chatWidgetSettings?.botName?.isCustom && {
                  backgroundColor: '#F5F5F5',
                  cursor: 'not-allowed',
                }),
              }}
              value={chatWidgetSettings?.botName?.name}
              inputFieldProps={{
                onChange: (e) => {
                  updateBotName(e.target.value);
                },
                disabled: !chatWidgetSettings?.botName?.isCustom,
              }}
            />
          </div>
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
                updateLaunchMessageContent(e.target.value);
              }}
              value={chatWidgetSettings?.launchMessage?.content}
              placeholder="Type Message here..."
              inputTextAreaStyle={{
                fontSize: '14px',
                height: '80px',
                transition: 'all 0.3s ease-in-out',
              }}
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
              Embed Chat Widget
            </span>
            <span className="bot-settings-section-header-description primary-font-regular">
              Add the following script to your website to enable the chat
              launcher. <b>Where to place it?:</b> Paste the code{' '}
              <b>just before the closing</b> <b>&lt;body/&gt;</b> tag on your
              website
            </span>
          </div>
          <div className="code-snippet-container">
            <div className="code-snippet-header">
              <span></span>
              <button
                className="copy-btn"
                onClick={copyTheScript}
                title="Copy to clipboard"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span className="copy-text">
                  {copied ? 'Copied' : 'Copy code'}
                </span>
              </button>
            </div>
            <pre className="code-snippet-body">
              <code>{widgetScript}</code>
            </pre>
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
                <div className="profile-bar-content">
                  <img
                    src={chatWidgetSettings?.branding?.homeScreenLogo}
                    alt=""
                    className="profile-bar-content-icon"
                  />
                  <span
                    className="profile-bar-content-text tertiary-font-semibold"
                    style={{
                      color: isColorDark(
                        chatWidgetSettings?.branding?.primaryColor
                      )
                        ? '#FFFFFF'
                        : '#000000',
                    }}
                  >
                    {companyName}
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
                  <SHARED_SVGS.SendIconComponent
                    className="send-btn-icon"
                    color={
                      isColorDark(chatWidgetSettings?.branding?.primaryColor)
                        ? '#FFFFFF'
                        : '#000000'
                    }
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
      <ZoToast
        displayToast={zoToastObj.displayToast}
        toastMessage={zoToastObj.toastMessage}
        startAdornment={<SHARED_SVGS.VerificationSuccess />}
      />
    </div>
  );
};
