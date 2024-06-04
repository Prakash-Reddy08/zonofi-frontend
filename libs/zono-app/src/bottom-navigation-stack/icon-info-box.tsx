import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { colors, fonts, globalStyles } from '../styles';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';
import { ACTUAL_WIDTH } from '../constants';

/* eslint-disable-next-line */
export interface IconInfoBoxProps {
  headerText: string;
  subText: string;
  subTextColor: string;
  Icon: React.ReactNode;
  isLoading: boolean;
  containerStyles?: StyleProp<ViewStyle>;
}

export const IconInfoBox: React.FC<IconInfoBoxProps> = ({
  headerText,
  Icon,
  subText,
  subTextColor = colors['lightTheme'].textPrimary,
  isLoading,
  containerStyles,
}) => {
  const isZonoDigital = UltimateConfig.APP === AppName.ZONO_DIGITAL;

  return (
    <View
      style={[
        globalStyles.flexColumn,
        styles.container,
        globalStyles.shadowLight,
        containerStyles,
      ]}
    >
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mB18]}
      >
        <Text
          style={[
            styles.header,
            isZonoDigital && globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].grey },
          ]}
          ellipsizeMode="tail"
          numberOfLines={2}
        >
          {headerText}
        </Text>
        <Text> {Icon}</Text>
      </View>
      {isLoading ? (
        <ActivityIndicator
          color={colors?.lightTheme?.grey75Opacity}
          size={'large'}
          style={globalStyles.flexColumnAlFlexStart}
        />
      ) : (
        <Text
          style={[
            styles.subText,
            isZonoDigital && globalStyles.ttHovesDemiBold24,
            {
              color: subTextColor,
            },
          ]}
        >
          {subText}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginLeft: 10,
    minWidth: ACTUAL_WIDTH * 0.4,
  },
  header: {
    fontSize: 14,
    lineHeight: 18,
    ...fonts.ttHovesMedium,
    flexWrap: 'wrap',
    flexShrink: 1,
    maxWidth: '50%',
  },
  subText: { ...fonts.ttHovesBold, fontSize: 24 },
});
