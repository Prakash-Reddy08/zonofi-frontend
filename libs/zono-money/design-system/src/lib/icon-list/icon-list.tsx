import { isWeb } from '@zonofi/zono-money-helpers';
import React from 'react';

import {
  View,
  Text,
  TextStyle,
  StyleProp,
  ViewStyle,
  StyleSheet,
} from 'react-native';
import { List } from 'react-native-paper';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';

/* eslint-disable-next-line */
export interface IconListProps {
  list: {
    icon: { type: string; color: string };
    text: string;
  }[];
  isSectionHeader?: boolean;
  sectionHeader?: string;
  sectionHeaderStyle?: StyleProp<TextStyle>;
  listItemTextStyle?: StyleProp<TextStyle>;
  iconStyle?: StyleProp<ViewStyle>;
  fontColor?: string;
  fontType?: {
    fontFamily: string;
    fontWeight: any;
  };
  fontSize?: number;
  lineHeight?: number;
}

export const IconList: React.FC<IconListProps> = ({
  list,
  sectionHeader,
  sectionHeaderStyle,
  listItemTextStyle,
  iconStyle,
  fontColor = colors.zonoWhite.color,
  fontType = { fontFamily: 'CircularStd-Book', fontWeight: '400' },
  fontSize = 14,
  lineHeight = 18,
}) => {
  const textStyle = {
    fontSize: fontSize,
    color: fontColor,
    fontFamily: fontType?.fontFamily,
    fontWeight: fontType?.fontWeight,
    lineHeight: lineHeight,
  };

  const iconStyles = {
    backgroundColor: colors.lightvioletLineargradient.secondcolor,
    borderRadius: 50,
  };

  const sectionHeaderTextStyle = {
    fontSize: 18,
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
  };
  return (
    <List.Section style={{ width: wp(90) }}>
      {sectionHeader && (
        <List.Subheader
          style={
            isWeb()
              ? {
                  ...sectionHeaderTextStyle,
                }
              : sectionHeaderStyle
          }
        >
          {sectionHeader}
        </List.Subheader>
      )}
      {list.map((value, index) => (
        <List.Item
          key={index}
          titleNumberOfLines={3}
          titleStyle={
            isWeb()
              ? {
                  ...textStyle,
                }
              : listItemTextStyle
          }
          title={value.text}
          left={() => (
            <List.Icon
              icon={value.icon.type}
              color={value.icon.color}
              style={isWeb() ? { ...iconStyles } : iconStyle}
            />
          )}
        />
      ))}
    </List.Section>
  );
};
