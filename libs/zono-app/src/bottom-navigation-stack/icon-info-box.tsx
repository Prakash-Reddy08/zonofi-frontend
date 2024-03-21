import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, fonts, globalStyles } from '../styles';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';

/* eslint-disable-next-line */
export interface IconInfoBoxProps {
  headerText: string;
  subText: string;
  subTextColor: string;
  Icon: React.ReactNode;
  isLoading: boolean;
}

export const IconInfoBox: React.FC<IconInfoBoxProps> = ({
  headerText,
  Icon,
  subText,
  subTextColor = colors['lightTheme'].textPrimary,
  isLoading,
}) => {
  const isZonoDigital = UltimateConfig.APP === AppName.ZONO_DIGITAL;

  return (
    <View
      style={[
        globalStyles.flexColumn,
        styles.container,
        globalStyles.shadowLight,
      ]}
    >
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mB18]}
      >
        <Text
          style={[
            styles.header,
            isZonoDigital && fonts.ttHovesMedium,
            { color: colors['lightTheme'].textSecondary },
          ]}
          ellipsizeMode="tail"
          numberOfLines={2}
        >
          {headerText}
        </Text>
        {Icon}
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
            isZonoDigital && fonts.ttHovesDemiBold,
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
    minWidth: 220,
  },
  header: {
    fontSize: 14,
    lineHeight: 18,
    ...fonts.poppinsMedium,
    marginRight: 40,
    flexWrap: 'wrap',
    flexShrink: 1,
    maxWidth: '40%',
  },
  subText: { ...fonts.poppinsBold, fontSize: 24 },
});
