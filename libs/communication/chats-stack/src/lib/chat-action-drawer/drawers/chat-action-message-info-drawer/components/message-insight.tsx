import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext, useMemo } from 'react';
import { COMMS_SVGS } from '../../../../assets';
import { getChatActionDrawer, useAppSelector } from '@zonofi/seller-rtk-store';
import { ChatSVGS, useGetMessageData } from '@zonofi/chats-common';
import { isString } from 'lodash';
import { MessageEnvelope } from '@zonofi/common';

interface MessageInsightProps {
  onSelectMsgState: (selectedMsgState: { id: string; title: string }) => any;
  selectedMsgId: string;
}

export const MessageInsight: React.FC<MessageInsightProps> = ({
  onSelectMsgState,
  selectedMsgId,
}) => {
  const { theme } = useContext(ThemeContext);
  const { msgEnvolope } = useAppSelector(getChatActionDrawer) || {};
  const { failedToSend } = useGetMessageData(msgEnvolope as MessageEnvelope);
  const rawStatuses = msgEnvolope?.actions?.['status'] || {};
  const orderStatuses = msgEnvolope?.actions?.['orderStatus'] || {};

  // merge both sources if needed
  const statuses = {
    ...rawStatuses,
    ...(orderStatuses?.SubmittedByCustomer ? orderStatuses : {}),
  };

  // normalize keys: "MESSAGE_SEEN|uuid" -> "MESSAGE_SEEN"
  const normalizedKeys = Object.keys(statuses).map((key) => key.split('|')[0]);

  // build a frequency map { MESSAGE_SEEN: 1, MESSAGE_DELIVERED: 2, ... }
  const statusCountMap = normalizedKeys.reduce<Record<string, number>>(
    (acc, key) => {
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    },
    {}
  );

  // define base states once
  const baseStates = [
    {
      id: 'MESSAGE_SEEN',
      icon: COMMS_SVGS.MessageInfoSeen,
      title: 'Seen',
    },
    {
      id: 'MESSAGE_DELIVERED',
      icon: COMMS_SVGS.MessageInfoDelivered,
      title: 'Delivered',
    },
    {
      id: 'MESSAGE_SENT',
      icon: COMMS_SVGS.MessageInfoSent,
      title: 'Sent',
    },
    {
      id: 'SubmittedByCustomer',
      icon: COMMS_SVGS.MessageInfoSent,
      title: 'Order & Submitted',
    },
  ];

  // final computed states with counts
  const states = baseStates.map((state) => ({
    ...state,
    count: statusCountMap[state.id] || 0,
  }));

  const failedMsgDescription = useMemo(() => {
    if (isString(failedToSend)) {
      return failedToSend
        ?.slice(failedToSend?.indexOf('|'))
        ?.replace(/['"]+/g, '')
        ?.replace(/\|/g, '');
    }
    return failedToSend;
  }, [failedToSend]);

  console.log('selectedMsgId', selectedMsgId);

  return (
    <div className="chat-action-message-info-insight">
      {failedToSend && (
        <div className="chat-action-message-info-insight-failure-container">
          <img src={ChatSVGS.WarningRed} />
          <span
            className="comms-font-size-small chat-action-message-info-insight-failure-title"
            style={theme.fontConfig.semiBold}
          >
            Failed to send
          </span>
        </div>
      )}

      <div
        className="chat-action-message-info-insight-container"
        style={theme.fontConfig.regular}
      >
        {failedToSend ? (
          <span
            className="comms-font-size-regular chat-action-message-info-insight-failure-item"
            style={theme.fontConfig.regular}
          >
            {failedMsgDescription}
          </span>
        ) : (
          states?.map((state, index) => {
            return (
              <>
                <div
                  className="chat-action-message-info-insight-item"
                  onClick={() =>
                    state?.count !== 0 &&
                    onSelectMsgState({ id: state?.id, title: state?.title })
                  }
                >
                  <div className="chat-action-message-info-insight-1">
                    <img
                      src={state?.icon}
                      className="chat-action-message-info-icon"
                    />
                    <span className="comms-font-size-regular">
                      {state?.title}
                    </span>
                  </div>
                  <div className="chat-action-message-info-insight-2">
                    <span className="comms-font-size-regular">
                      {state?.count}
                    </span>
                    {state?.count !== 0 && (
                      <img
                        src={SHARED_SVGS.ArrowUp}
                        className="chat-action-message-info-arrow"
                      />
                    )}
                  </div>
                </div>
                {states?.length - 1 !== index && (
                  <div className="chat-action-divider" />
                )}
              </>
            );
          })
        )}
      </div>
    </div>
  );
};
