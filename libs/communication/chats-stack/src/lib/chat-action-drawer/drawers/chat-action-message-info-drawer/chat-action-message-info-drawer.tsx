import React, { useContext } from 'react';
import './chat-action-message-info-drawer.scss';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';
import { ChatSVGS } from '@zonofi/chats-common';
import { MessageInsight } from './components/message-insight';
import { useChatActionMessageInfoDrawer } from './hooks/useChatActionMessageInfoDrawer';
import { MessageInsightDetails } from './components/message-insight-details';
import { MessageTemplate } from '@zonofi/chats-web';
import { getChatActionDrawer, useAppSelector } from '@zonofi/seller-rtk-store';

export const ChatActionMessageInfoDrawer: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { selectedMsgState, setSelectedMsgState, onCloseActionDrawer, onBack } =
    useChatActionMessageInfoDrawer();
  console.log('actionDrawer', actionDrawer);

  return (
    <div className="chat-action-message-info-drawer">
      <div className="chat-action-message-info-header">
        {/* {selectedMsgState?.id !== '' ? (
          <img
            src={SHARED_SVGS.ArrowUp}
            color={colors.gray.primary}
            onClick={() => setSelectedMsgState({ id: '', title: '' })}
            style={{
              width: 16,
              height: 16,
              cursor: 'pointer',
              rotate: '90deg',
            }}
          />
        ) : (
          <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onCloseActionDrawer}
            style={{ width: 16, height: 16, cursor: 'pointer' }}
          />
        )} */}
        <COMMS_SVGS.CloseCross
          color={colors.gray.primary}
          onClick={onCloseActionDrawer}
          style={{ width: 16, height: 16, cursor: 'pointer' }}
        />
        <span
          className="comms-font-size-regular"
          style={{
            ...theme.fontConfig.semiBold,
            display: 'flex',
            flexDirection: 'row',
          }}
        >
          Message Info{' '}
          {actionDrawer?.msgEnvolope?.message?._id && (
            <div
              style={{
                marginLeft: 4,
                display: 'flex',
                alignItems: 'flex-end',
                flexDirection: 'row',
                flexWrap: 'wrap',
              }}
              className="comms-font-size-small"
            >
              <div className="comms-font-size-small" style={{ marginRight: 4 }}>
                |
              </div>{' '}
              <div
                className="comms-font-size-small"
                style={{ wordBreak: 'break-all' }}
              >
                id : {actionDrawer?.msgEnvolope?.message?._id}
              </div>
            </div>
          )}
          {/* {selectedMsgState?.id !== ''
            ? selectedMsgState?.title
            : 'Message Info'} */}
        </span>
      </div>
      <div
        className="chat-action-message-info-preview"
        style={{
          backgroundImage: `url(${ChatSVGS.ChatBackground})`,
          backgroundRepeat: 'repeat',
          backgroundColor: '#FCF9F3',
        }}
      >
        <MessageTemplate
          envelope={actionDrawer?.msgEnvolope}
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
          <MessageInsightDetails onBack={onBack} />
        ) : (
          <MessageInsight
            selectedMsgId={actionDrawer?.msgEnvolope?.message?._id}
            onSelectMsgState={(val) =>
              setSelectedMsgState({
                id: val?.id,
                title: val?.title,
              })
            }
          />
        )}
      </div>
    </div>
  );
};
