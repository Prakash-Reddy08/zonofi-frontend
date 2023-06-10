import { View, Text, StyleSheet } from 'react-native';
import React, { useContext } from 'react';
import { Font, ThemeContext } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface DetailsItemProps {
  heading: string;
  value?: string;
  list?: JSX.Element;
  headingFont?: Font;
  valueFont?: Font;
  textColor?: string;
  fontSize?: number;
  padding?: boolean;
  headingColor?: string;
  textDecoration?: boolean;
}

export const DetailsItem: React.FC<DetailsItemProps> = ({
  heading,
  value,
  list,
  headingFont,
  valueFont,
  textColor,
  fontSize,
  padding,
  headingColor,
  textDecoration = false,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={[
        styles.container,
        {
          marginVertical: padding ? 8 : 16,
        },
      ]}
    >
      <Text
        style={[
          styles.heading,
          headingFont ?? theme.fontConfig.bold,
          {
            color: headingColor ? headingColor : theme.text.primary,
            opacity: 0.4,
            paddingBottom: padding ? 0 : 6,
          },
        ]}
      >
        {heading}
      </Text>
      {value && (
        <Text
          style={[
            valueFont ?? theme.fontConfig.regular,
            {
              color: textColor ?? theme.text.primary,
              fontSize: fontSize ?? 16,
              textDecorationLine: textDecoration ? 'underline' : 'none',
            },
          ]}
        >
          {value}
        </Text>
      )}
      {list && <View>{list}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  heading: {
    fontSize: 12,
  },
});
export default DetailsItem;
