import React from 'react';
import {
  View,
  StyleSheet,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { colors, fonts, globalStyles } from '../styles';
import { ACTUAL_WIDTH } from '../constants';
import { Text } from '../common';

/* eslint-disable-next-line */
export interface IconInfoBoxProps {
  headerText: string;
  subText: string;
  subTextColor: string;
  Icon: React.ReactNode;
  isLoading: boolean;
  containerStyles?: StyleProp<ViewStyle>;
  headerStyle?: StyleProp<ViewStyle>;
  headerTextStyle?: StyleProp<TextStyle>;
  subSubView?: React.ReactNode;
  subHeaderText?: string;
  subHeaderTextStyle?: StyleProp<TextStyle>;
  isShowSubSubView?: boolean;
}

export const IconInfoBox: React.FC<IconInfoBoxProps> = ({
  headerText,
  Icon,
  subText,
  subTextColor = colors['lightTheme'].textPrimary,
  isLoading,
  containerStyles,
  headerStyle,
  headerTextStyle,
  subHeaderText,
  subHeaderTextStyle,
  subSubView,
  isShowSubSubView,
}) => {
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
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.mB18,
          headerStyle,
        ]}
      >
        <View>
          <Text
            style={[
              styles.header,
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].grey },
              headerTextStyle,
            ]}
            ellipsizeMode="tail"
            numberOfLines={2}
          >
            {headerText}
          </Text>
          {subHeaderText && (
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                {
                  color: colors['lightTheme'].grey87Opacity,
                },
                subHeaderTextStyle,
              ]}
            >
              {subHeaderText}
            </Text>
          )}
        </View>
        {Icon}
      </View>
      <View style={[globalStyles.gap6]}>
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
              globalStyles.ttHovesDemiBold24,
              {
                color: subTextColor,
              },
            ]}
          >
            {subText}
          </Text>
        )}
        {isShowSubSubView && subSubView}
      </View>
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
    lineHeight: 18,
    flexWrap: 'wrap',
    flexShrink: 1,
    // maxWidth: '50%',
  },
  subText: { ...fonts.ttHovesBold, fontSize: 24 },
});
