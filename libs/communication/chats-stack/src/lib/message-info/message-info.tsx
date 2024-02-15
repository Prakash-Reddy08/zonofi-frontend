import Icon from 'react-native-easy-icon';
import React from 'react';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { displayDateTime } from '@zonofi/comms-helpers';
import _ from 'lodash';
import { getAllChannels, useAppSelector } from '@zonofi/seller-rtk-store';
import { ChannelTypeEnum } from '@zonofi/shared';

interface MessageInfoProps {
  userName: string;
  timetoken: string;
  channel: string;
  edited?: boolean;
  seen?: number;
  delivered?: number;
}

export const MessageInfo: React.FC<MessageInfoProps> = ({
  userName,
  timetoken,
  channel,
  edited,
  seen,
  delivered,
}) => {
  const dateTime = displayDateTime(timetoken);
  const currentChannel = useAppSelector(getAllChannels)[channel];
  const channelType = currentChannel?.type;

  return (
    <div className="pn-msg__title">
      <span className="pn-msg__author">{userName}</span>
      <Icon name="dot-single" type="entypo" size={12} color="#808285" />
      <span className="pn-msg__time">{dateTime}</span>
      {channelType === ChannelTypeEnum.CUSTOMER &&
        !_.isUndefined(delivered) &&
        !_.isUndefined(seen) && (
          <>
            <Icon name="dot-single" type="entypo" size={12} color="#808285" />
            <span className="pn-msg__status">
              <COMMS_SVGS.Eye style={{ marginRight: 4 }} />
              {`${seen}/${delivered}`}
            </span>
          </>
        )}
      {edited && (
        <>
          <Icon name="dot-single" type="entypo" size={12} color="#808285" />
          <span className="pn-msg__edited">Edited</span>
        </>
      )}
    </div>
  );
};
