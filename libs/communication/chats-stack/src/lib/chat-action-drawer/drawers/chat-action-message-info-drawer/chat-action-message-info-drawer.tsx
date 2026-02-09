import React, { useContext } from 'react';
import './chat-action-message-info-drawer.scss';
import { SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';
import { ChatSVGS, isOwnMessage } from '@zonofi/chats-common';
import { MessageInsight } from './components/message-insight';
import { useChatActionMessageInfoDrawer } from './hooks/useChatActionMessageInfoDrawer';
import { MessageInsightDetails } from './components/message-insight-details';
import { MessageTemplate } from '@zonofi/chats-web';
import {
  getChannelById,
  getChatActionDrawer,
  useAppSelector,
  dispatch,
  updateActionToastData,
  actionToastContent,
  MultiToastType,
} from '@zonofi/seller-rtk-store';
import { MessageEnvelope } from '@zonofi/common';
import { COMMS_SVGS } from '../../../assets';

export const ChatActionMessageInfoDrawer: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { selectedMsgState, setSelectedMsgState, onCloseActionDrawer, onBack } =
    useChatActionMessageInfoDrawer();
  const { channel, message, uuid, publisher } = actionDrawer?.msgEnvolope || {};
  const { sId } = message || {};
  const currentChannel = useAppSelector(getChannelById(channel ?? ''));

  const isOwn = isOwnMessage(sId || uuid || publisher || '', currentChannel);

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    const actionToastContentData = actionToastContent({
      actionPerformed: 'copied',
      entity: 'text',
    });
    dispatch(
      updateActionToastData({
        visibility: true,
        title: actionToastContentData.title,
        description: actionToastContentData.description,
        type: MultiToastType.SUCCESS,
      })
    );
  };

  console.log('actionDrawer', actionDrawer);

  return (
    <div className="chat-action-message-info-drawer">
      <div className="chat-action-message-info-header">
        <COMMS_SVGS.CloseCross
          color={colors.gray.primary}
          className="close-cross-icon"
          onClick={onCloseActionDrawer}
        />
        <span className="comms-font-size-regular message-info-header">
          <div
            className="comms-font-size-regular"
            style={theme.fontConfig.semiBold}
          >
            Message Info{' '}
          </div>
          {actionDrawer?.msgEnvolope?.message?.user?.mobile && (
            <div
              className="comms-font-size-regular message-info-mobile"
              style={{
                ...theme.fontConfig.regular,
                color: colors.gray.primary,
              }}
            >
              <span>
                Phone: {actionDrawer?.msgEnvolope?.message?.user?.mobile}
              </span>
              <COMMS_SVGS.CopyIcon
                className="copy-icon"
                onClick={() => {
                  handleCopy(
                    actionDrawer?.msgEnvolope?.message?.user?.mobile || ''
                  );
                }}
              />
            </div>
          )}
          {actionDrawer?.msgEnvolope?.message?._id && (
            <div
              style={{
                color: colors.gray.primary,
                ...theme.fontConfig.regular,
              }}
              className="comms-font-size-small message-info-id"
            >
              <div className="message-info-id-text">
                ID : {actionDrawer?.msgEnvolope?.message?._id}
              </div>
              <COMMS_SVGS.CopyIcon
                className="copy-icon"
                onClick={() => {
                  handleCopy(actionDrawer?.msgEnvolope?.message?._id || '');
                }}
              />
            </div>
          )}
        </span>
      </div>
      <div
        className="chat-action-message-info-preview"
        style={{
          backgroundImage: `url(https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/chat-background.svg)`,
          backgroundRepeat: 'repeat',
          backgroundColor: '#FCF9F3',
        }}
      >
        <MessageTemplate
          envelope={actionDrawer?.msgEnvolope as MessageEnvelope}
          customStyles={{
            boxShadow: 'rgba(11, 20, 26, 0.13) 0px 1px 0.5px',
            padding: '4px',
            maxWidth: '250px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            background: 'rgb(219, 233, 255)',
          }}
        />
      </div>
      <div className="chat-action-message-info-options">
        {/* <FailedToSend /> */}
        {selectedMsgState?.id !== '' ? (
          <MessageInsightDetails
            onBack={onBack}
            selectedStatus={selectedMsgState.id}
          />
        ) : (
          isOwn && (
            <MessageInsight
              selectedMsgId={actionDrawer?.msgEnvolope?.message?._id || ''}
              onSelectMsgState={(val) =>
                setSelectedMsgState({
                  id: val?.id,
                  title: val?.title,
                })
              }
            />
          )
        )}
      </div>
    </div>
  );
};
