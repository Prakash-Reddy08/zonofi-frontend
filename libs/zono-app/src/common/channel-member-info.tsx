import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Avatar } from './avatar';
import { Strings } from '../constants';
import { camelCase, startCase } from 'lodash';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { Text } from './text';

interface ChannelMemberInfoProps {
  channelName: string;
  profilePic: string;
  distributorCode?: string;
  membersCount?: number;
  role?: string;
  teamMember?: boolean;
  address?: string;
  userStatus?: string;
  isActive?: boolean;
}

const StatusValue = {
  A: Strings.INVITE_ACCEPTED,
  P: Strings.INVITE_NOT_ACCEPTED,
  N: Strings.NOT_INVITED,
};

const CustomerStatus = ({ status }: { status: string }) => {
  const statusText = StatusValue[status];

  if (!statusText) return null;

  const statusIcon = {
    A: <SVGS.Verified />,
    P: (
      <Icon
        type={'entypo'}
        name={'back-in-time'}
        color={colors['lightTheme'].pumpkinOrange}
        size={14}
      />
    ),
    N: null,
  }[status];

  return (
    <View style={[globalStyles.flexRowAlCenter]}>
      {statusIcon}
      <Text
        style={[
          globalStyles.ttHovesRegular16,
          globalStyles.mL5,
          { color: colors['lightTheme'].darkGrey },
        ]}
      >
        {statusText}
      </Text>
    </View>
  );
};

export const ChannelMemberInfo: React.FC<ChannelMemberInfoProps> = ({
  channelName,
  profilePic,
  distributorCode,
  membersCount,
  role,
  teamMember,
  address,
  userStatus,
  isActive,
}) => {
  return (
    <View
      style={[
        globalStyles.alignItemsCenter,
        globalStyles.mB20,
        globalStyles.mT20,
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
          { color: colors['lightTheme'].primaryTextBlack },
        ]}
      >
        {channelName}
      </Text>
      {distributorCode && (
        <View
          style={[
            globalStyles.flexRowAlCenterJcCenter,
            {
              width: '70%',
            },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesRegular16,
              globalStyles.mT8,
              { color: colors['lightTheme'].darkGrey },
            ]}
          >
            {distributorCode}
          </Text>
          {(membersCount || address) && (
            <Text
              style={[
                globalStyles.ttHovesRegular16,
                globalStyles.mT6,
                globalStyles.mH4,
                { color: colors['lightTheme'].darkGrey },
              ]}
            >
              {Strings.DOT_SEPERATOR_M}
            </Text>
          )}
          {membersCount && (
            <Text
              style={[
                globalStyles.ttHovesRegular16,
                globalStyles.mT8,
                { color: colors['lightTheme'].darkGrey },
              ]}
            >
              {`${membersCount} ${Strings.MEMBERS2}`}
            </Text>
          )}
          {address && (
            <Text
              style={[
                globalStyles.ttHovesRegular16,
                globalStyles.mT8,
                { color: colors['lightTheme'].darkGrey, textAlign: 'center' },
              ]}
            >
              {address}
            </Text>
          )}
        </View>
      )}
      {teamMember && (
        <Text
          style={[
            globalStyles.ttHovesRegular16,
            globalStyles.mT8,
            { color: colors['lightTheme'].darkGrey },
          ]}
        >
          {`${Strings.TEAM_MEMBER} • ${startCase(camelCase(role))}`}
        </Text>
      )}
      {userStatus && (
        <View
          style={[
            globalStyles.flexRow,
            globalStyles.alignSelfCenter,
            globalStyles.mT5,
          ]}
        >
          <CustomerStatus status={userStatus} />
          {!isActive && (
            <View style={[globalStyles.flexRowAlCenter]}>
              <Text>{` ${Strings.DOT_SEPERATOR_M} `}</Text>
              <View
                style={[
                  globalStyles.WH16,
                  globalStyles.borderRd100,
                  globalStyles.alignItemsCenter,
                  globalStyles.justifyContentCenter,
                  {
                    backgroundColor: colors['lightTheme'].raddishOrange,
                  },
                ]}
              >
                <SVGS.LockIcon />
              </View>
              <Text
                style={[
                  globalStyles.ttHovesRegular16,
                  globalStyles.mL5,
                  { color: colors['lightTheme'].darkGrey },
                ]}
              >
                {` ${Strings.USER_LOCK}`}
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};
