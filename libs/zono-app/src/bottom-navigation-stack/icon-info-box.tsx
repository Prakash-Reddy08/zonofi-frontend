import React from 'react';
import {
  View,
  StyleSheet,
  ,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { colors, fonts, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { Text } from '../common';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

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
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  return (
    <>
      {isLoading ? (
        <>
          <ShimmerView
            height={ACTUAL_HEIGHT * 0.122}
            width={ACTUAL_WIDTH * 0.4}
            visible={false}
            shimmerStyle={[globalStyles.mH8, globalStyles.borderRd16]}
          />
        </>
      ) : (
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
              globalStyles.mB16,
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
                    globalStyles.ttHovesMedium14,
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
            <Text
              style={[
                styles.subText,
                globalStyles.ttHovesDemiBold20,
                {
                  color: subTextColor,
                },
              ]}
            >
              {subText}
            </Text>
            {isShowSubSubView && subSubView}
          </View>
        </View>
      )}
    </>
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
