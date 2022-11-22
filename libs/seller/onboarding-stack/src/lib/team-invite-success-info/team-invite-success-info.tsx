import { getTeamInvites, getWorkspace } from '@zonofi/seller-rtk-store';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import React from 'react';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { useAppSelector } from '@zonofi/seller-utilities';

/* eslint-disable-next-line */
export interface TeamInviteSuccessInfoProps {}

export const TeamInviteSuccessInfo: React.FC<
  TeamInviteSuccessInfoProps
> = () => {
  const data = useAppSelector(getTeamInvites)[0]?.senderWorkspace?.companyName;

  return (
    <View style={{ alignItems: 'center', justifyContent: 'space-between' }}>
      <Icon
        name="checkcircle"
        type="antdesign"
        color={colors.white.color}
        size={200}
        style={{ paddingVertical: hp(3) }}
      />
      <Text
        style={{
          color: colors.white.color,
          ...fontConfig.default.semiBold,
          fontSize: 22,
          textAlign: 'center',
        }}
      >
        {Strings.ADDED_TO_TEAM}
      </Text>
      <Text
        style={{
          color: colors.white.color,
          ...fontConfig.default.semiBold,
          fontSize: 30,
          textAlign: 'center',
        }}
      >
        {data}
      </Text>
      <View style={{ marginVertical: hp(5), width: widthPercentageToDP(75) }}>
        <Text
          style={{
            color: colors.white.color,
            ...fontConfig.default.condensedRegular,
            fontSize: 16,
            textAlign: 'center',
          }}
        >
          {Strings.TEAM_COLLABORATION}
        </Text>
      </View>
    </View>
  );
};

export default TeamInviteSuccessInfo;
