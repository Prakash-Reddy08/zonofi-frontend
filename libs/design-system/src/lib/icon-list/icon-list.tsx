import React from 'react';

import { View, Text, TextStyle, StyleProp, ViewStyle } from 'react-native';
import { List } from 'react-native-paper';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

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
}

export const IconList: React.FC<IconListProps> = ({
  list,
  sectionHeader,
  sectionHeaderStyle,
  listItemTextStyle,
  iconStyle,
}) => {
  return (
    <List.Section style={{ width: wp(90) }}>
      {sectionHeader && (
        <List.Subheader style={sectionHeaderStyle}>
          {sectionHeader}
        </List.Subheader>
      )}
      {list.map((value, index) => (
        <List.Item
          key={index}
          titleNumberOfLines={3}
          titleStyle={listItemTextStyle}
          title={value.text}
          left={() => (
           
            <List.Icon
              icon={value.icon.type}
              color={value.icon.color}
              style={iconStyle}
            />
          )}
        />
      ))}
    </List.Section>
  );
};
