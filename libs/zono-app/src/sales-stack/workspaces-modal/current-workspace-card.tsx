import React from 'react';
import { View } from 'react-native';
import { Avatar, Divider, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';
import { SVGS } from '../../assets';
import Icon from 'react-native-easy-icon';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';

export const CurrentWorkspaceCard: React.FC = () => {
  const currentWorkspace = useAppSelector(getWorkspace);

  return (
    <View style={[globalStyles.pH16, globalStyles.alCentJcCenter]}>
      <Avatar
        size={60}
        title={currentWorkspace?.spaceName}
        styles={[globalStyles.borderRd20]}
        labelStyles={[
          globalStyles.ttHovesRegular16,
          { color: colors['lightTheme'].jetBlack },
        ]}
      />
      <Icon
        type={'octicon'}
        name={'check-circle-fill'}
        size={20}
        color={colors['lightTheme'].checkGreen}
        style={[
          globalStyles.posAbsolute,
          {
            top: ACTUAL_HEIGHT * 0.046,
            left: ACTUAL_WIDTH * 0.534,
          },
        ]}
      />
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          globalStyles.mT8,
          { color: colors['lightTheme'].black },
        ]}
      >
        {currentWorkspace?.spaceName}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular14,
          globalStyles.mT4,
          { color: colors['lightTheme'].ironGray },
        ]}
      >
        {currentWorkspace?.code}
      </Text>
      <Divider
        style={[
          globalStyles.mT12,
          {
            height: 1.5,
            backgroundColor: colors['lightTheme'].snowColor,
          },
        ]}
      />
    </View>
  );
};
