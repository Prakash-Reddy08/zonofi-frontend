import React from 'react';
import { View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Avatar } from '../common';
import { Strings } from '../constants';

interface ChannelInfoProps {
  channelName: string;
  profilePic: string;
  distributorCode?: string;
  membersCount?: number;
  role?: string;
  teamMember?: boolean;
}

export const ChannelInfo: React.FC<ChannelInfoProps> = ({
  channelName,
  profilePic,
  distributorCode,
  membersCount,
  role,
  teamMember,
}) => {
  return (
    <View
      style={[
        globalStyles.flexColAlCenterJcCenter,
        globalStyles.mB20,
        globalStyles.mT10,
      ]}
    >
      <Avatar
        size={100}
        title={channelName}
        labelStyles={[globalStyles.ttHovesDemiBold34]}
        profileUrl={profilePic}
      />
      <Text
        style={[
          globalStyles.ttHovesDemiBold20,
          globalStyles.mT12,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {channelName}
      </Text>
      {!!distributorCode && (
        <Text
          style={[
            globalStyles.ttHovesRegular16,
            globalStyles.mT8,
            {
              color: colors['lightTheme'].darkGrey,
            },
          ]}
        >
          {`${
            distributorCode
              ? distributorCode + ' ' + Strings.DOT_SEPERATOR_M + ' '
              : ''
          }${membersCount} ${Strings.MEMBERS2}`}
        </Text>
      )}
      {teamMember && (
        <Text
          style={[
            globalStyles.ttHovesRegular16,
            globalStyles.mT8,
            {
              color: colors['lightTheme'].darkGrey,
            },
          ]}
        >
          {`${Strings.TEAM_MEMBER} • ${role}`}
        </Text>
      )}
    </View>
  );
};
