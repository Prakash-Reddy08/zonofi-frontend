import { colors, fontConfig, Strings } from '@zonofi/shared';
import React from 'react';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface WorkspaceSuccessInfoProps {}

export const WorkspaceSuccessInfo: React.FC<WorkspaceSuccessInfoProps> = () => {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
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
          fontSize: 30,
          textAlign: 'center',
        }}
      >
        {Strings.FIRM_SUCCESS}
      </Text>
      <Text
        style={{
          color: colors.white.color,
          ...fontConfig.default.condensedRegular,
          fontSize: 14,
          textAlign: 'center',
        }}
      >
        {Strings.WORKSPACE_INTRO}
      </Text>
    </View>
  );
};

export default WorkspaceSuccessInfo;
