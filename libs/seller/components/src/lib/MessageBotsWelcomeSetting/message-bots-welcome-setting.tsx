import React, { useRef } from 'react';
import './message-bots-welcome-setting.scss';
import { ZoButton, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { MessageBotSettingContainer } from '../message-bot-setting-container';
import { TextareaAutosize } from '@mui/material';
import { useMessageBotWelcomeSetting } from './use-message-bot-welcome-setting';
import { TailSpin } from 'react-loader-spinner';
import Popup from 'reactjs-popup';
import { PopupActions } from 'reactjs-popup/dist/types';

export const MessageBotsWelcomeSetting: React.FC = () => {
  const navigate = useNavigate();
  const ref = useRef<PopupActions>(null);

  const {
    botDetails,
    updateValue,
    openOptionsPopUp,
    setOpenOptionsPopUp,
    fetchBotDetailsAPIResponse,
    onDeleteOption,
  } = useMessageBotWelcomeSetting();

  return (
    <div className="message-bots-welcome-setting primary-font-regular">
      <div className="message-bots-welcome-setting-header">
        <div
          className="message-bots-welcome-setting-header-title"
          onClick={() => {
            navigate(ALL_ROUTES.MESSAGE_BOTS.path);
          }}
        >
          <img src={SHARED_SVGS.LeftArrowIcon} />
          <span className="primary-font-semibold seller-font-size-sub-heading">
            Welcome Bot Settings
          </span>
        </div>
        <div className="message-bots-welcome-setting-header-btns">
          <ZoButton
            onClick={() => {
              navigate(ALL_ROUTES.MESSAGE_BOTS.path);
            }}
            label={'Cancel'}
            variant="secondary"
            disabled={
              fetchBotDetailsAPIResponse?.isLoading ||
              fetchBotDetailsAPIResponse?.isFetching
            }
          />
          <ZoButton
            onClick={() => {}}
            label={'Save'}
            disabled={
              fetchBotDetailsAPIResponse?.isLoading ||
              fetchBotDetailsAPIResponse?.isFetching
            }
          />
        </div>
      </div>
      <div className="message-bots-welcome-setting-body">
        {fetchBotDetailsAPIResponse?.isLoading ||
        fetchBotDetailsAPIResponse?.isFetching ? (
          <div className="message-bots-welcome-setting-body-loading">
            <TailSpin height={35} width={35} />
          </div>
        ) : (
          <div className="message-bots-welcome-setting-body-container">
            <MessageBotSettingContainer
              title="Bot Name"
              description="What will be your bot name"
            >
              <ZoInputText
                name="bot-name"
                placeholder="Welcome Bot"
                onBlur={() => {}}
                value={botDetails?.name}
                disabled={true}
                onKeyDown={(e, val) => updateValue('name', val)}
              />
            </MessageBotSettingContainer>

            <MessageBotSettingContainer
              title="Message"
              description="Enter the text for your message in the language that you’ve selected."
            >
              <div className="message-bots-welcome-setting-body-container-message">
                <TextareaAutosize
                  placeholder={`Hey\n\nYou are now connected to Zotok\nThank you for your service`}
                  minRows={10}
                  maxRows={10}
                  className="message-bots-welcome-setting-body-textarea primary-font-regular seller-font-size-regular"
                  value={botDetails?.message}
                  onChange={(e) => updateValue('message', e?.target?.value)}
                />
              </div>
            </MessageBotSettingContainer>
            <MessageBotSettingContainer
              title="Menu"
              description="Create buttons that let customers respond to your message or take action."
            >
              <div className="message-bots-welcome-setting-body-menu">
                {botDetails?.options?.map((i) => {
                  return (
                    <div className="message-bots-welcome-setting-body-menu-item">
                      <div className="message-bots-welcome-setting-body-menu-item-inputs">
                        <ZoSelect
                          onSelectValue={() => {}}
                          options={[]}
                          placeholder=""
                          value={i?.title?.en}
                        />
                        <ZoInputText
                          name="menu-option-description"
                          onBlur={() => {}}
                          value={i?.description?.en}
                        />
                      </div>
                      <div>
                        <img
                          src={SHARED_SVGS.DeleteIconRed}
                          width={22}
                          height={22}
                          onClick={() => onDeleteOption(i?.id)}
                          className="message-bots-welcome-setting-body-menu-item-delete"
                        />
                      </div>
                    </div>
                  );
                })}
                <div className="message-bots-welcome-setting-body-menu-item">
                  <Popup
                    open={openOptionsPopUp}
                    ref={ref}
                    trigger={
                      <ZoButton
                        label={'Add Button'}
                        variant="secondary"
                        size="small"
                        onClick={() => {
                          setOpenOptionsPopUp(!openOptionsPopUp);
                        }}
                      />
                    }
                    on={['click']}
                    position={'top left'}
                    arrow={false}
                    closeOnDocumentClick={true}
                  >
                    <div
                      className="options-menu"
                      style={{ background: '#fff' }}
                    ></div>
                  </Popup>
                </div>
              </div>
            </MessageBotSettingContainer>
          </div>
        )}
      </div>
    </div>
  );
};
