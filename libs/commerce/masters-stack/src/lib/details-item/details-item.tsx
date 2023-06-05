import { View, Text, StyleSheet } from 'react-native';
import React, { useContext } from 'react';
import { Font, ThemeContext } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface DetailsItemProps {
  heading: string;
  value?: string;
  list?: JSX.Element;
  font?: Font;
  textColor?: string;
  fontSize?: number;
}

export const DetailsItem: React.FC<DetailsItemProps> = ({
  heading,
  value,
  list,
  font,
  textColor,
  fontSize,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.heading,
          {
            fontFamily: theme.fontConfig.bold.fontFamily,
            color: theme.text.primary,
            opacity: 0.4,
          },
        ]}
      >
        {heading}
      </Text>
      {value && (
        <Text
          style={[
            font ?? theme.fontConfig.regular,
            {
              color: textColor ?? theme.text.primary,
              fontSize: fontSize ?? 16,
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
    marginVertical: 16,
  },
  heading: {
    fontSize: 12,
    paddingBottom: 6,
  },
});
export default DetailsItem;
