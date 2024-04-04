import {
  StyleProp,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, globalStyles, fonts } from '../styles';
import React from 'react';
import { Strings } from '../constants';
import _ from 'lodash';
import { Copilot, InviteUserType } from '../types';
import { getUserData, useAppSelector } from '@zonofi/seller-rtk-store';

interface IconTextBoxProps {
  Icon: React.ReactNode;
  text: string;
  onPress?: () => void;
  copilot?: Copilot;
  comingSoon?: boolean;
  alignment?: 'row' | 'col';
  textStyle?: StyleProp<TextStyle>;
}

export const IconTextBox: React.FC<IconTextBoxProps> = ({
  Icon,
  text,
  onPress,
  copilot,
  comingSoon = false,
  alignment = 'row',
  textStyle = [globalStyles.poppinSemiBold16, globalStyles.mT4],
}) => {
  const isSalesRoleEnabled =
    useAppSelector(getUserData)?.inviteUserType === InviteUserType.SALES;

  return (
    <TouchableOpacity
      {...copilot}
      disabled={_.isUndefined(onPress)}
      onPress={onPress}
      style={[
        globalStyles.flex1,
        globalStyles.borderRd8,
        globalStyles.mL4,
        {
          backgroundColor: isSalesRoleEnabled
            ? colors['lightTheme'].secondary
            : 'transparent',
        },
        isSalesRoleEnabled && globalStyles.shadowGrey90Effect,
      ]}
    >
      {comingSoon && (
        <View
          style={[
            !isSalesRoleEnabled && {
              position: 'absolute',
              zIndex: 9999,
              alignSelf: 'center',
            },
            isSalesRoleEnabled && globalStyles.pV2,
            {
              backgroundColor: isSalesRoleEnabled
                ? colors['lightTheme'].cashyGreenOpacity20
                : '#b3b9c433',
            },
            globalStyles.topBorderR8,
          ]}
        >
          <Text
            style={[
              !isSalesRoleEnabled && {
                ...fonts.ttHovesDemiBold,
                fontSize: 8,
              },
              isSalesRoleEnabled && globalStyles.poppinSemiBold6,
              globalStyles.textAlignCenter,
              {
                color: isSalesRoleEnabled
                  ? colors['lightTheme'].cashyGreen
                  : '#172B4D',
              },
            ]}
          >
            {Strings.COMING_SOON.toUpperCase()}
          </Text>
        </View>
      )}
      <View
        style={[
          alignment === 'row'
            ? globalStyles.flexRowAlCenter
            : globalStyles.flexColAlCenterJcCenter,
          globalStyles.pH4,
          globalStyles.pB12,
          globalStyles.gap12,
          !comingSoon && isSalesRoleEnabled && globalStyles.pT14,
        ]}
      >
        {Icon}
        <Text
          style={[
            textStyle,
            // globalStyles.mT4,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {text}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
