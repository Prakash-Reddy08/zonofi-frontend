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
  let statuses = msgEnvolope?.actions?.['status'];
  if (msgEnvolope?.actions?.['orderStatus']?.['SubmittedByCustomer']) {
    //@ts-ignore
    statuses = {
      ...statuses,
      ...msgEnvolope?.actions?.['orderStatus'],
    };
  }

  const statusesKeys = statuses && Object.keys(statuses);

  let states = [
    {
      id: 'MESSAGE_SEEN',
      icon: COMMS_SVGS.MessageInfoSeen,
      title: 'Seen',
      count: 0,
    },
    // {
    //   id: '',
    //   icon: COMMS_SVGS.MessageInfoNotDelivered,
    //   title: 'Not Delivered',
    //   count: 400,
    // },
    {
      id: 'MESSAGE_DELIVERED',
      icon: COMMS_SVGS.MessageInfoDelivered,
      title: 'Delivered',
      count: 0,
    },

    // {
    //   id: '',
    //   icon: COMMS_SVGS.MessageInfoNotSent,
    //   title: 'Not Sent',
    //   count: 200,
    // },
    {
      id: 'MESSAGE_SENT',
      icon: COMMS_SVGS.MessageInfoSent,
      title: 'Sent',
      count: 0,
    },
    {
      id: 'SubmittedByCustomer',
      icon: COMMS_SVGS.MessageInfoSent,
      title: 'Order & Submitted',
      count: 0,
    },
  ];
  console.log(states, statusesKeys, 'states statusKeys 1');

  states = states?.map((state) => {
    if (statusesKeys?.includes('SubmittedByCustomer')) {
      statusesKeys?.push('SubmittedByCustomer');
    }

    if (
      statusesKeys?.includes('MESSAGE_SEEN') &&
      !statusesKeys?.includes('MESSAGE_DELIVERED')
    ) {
      statusesKeys?.push('MESSAGE_DELIVERED');
    }
    if (statusesKeys?.includes(state?.id)) {
      return {
        ...state,
        count: state?.count + 1,
      };
    }
    return state;
  });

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
      {/* <div>
        <span
          className="comms-font-size-regular chat-action-message-info-insight-title"
          style={theme.fontConfig.semiBold}
        >
          {channel?.teamMembers?.length} MEMBERS
        </span>
      </div> */}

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
                    <img
                      src={SHARED_SVGS.ArrowUp}
                      className="chat-action-message-info-arrow"
                    />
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
