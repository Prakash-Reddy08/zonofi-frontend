import { TagStyle, ThemeContext, titleTruncate } from '@zonofi/shared';
import React, { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface TagProps {
  label: string;
  iconLeft?: JSX.Element | JSX.Element[] | string;
  iconRight?: JSX.Element | JSX.Element[] | string;
  style: TagStyle;
  letterSpacing?: boolean;
}

export const Tag: React.FC<TagProps> = ({
  label,
  iconLeft,
  iconRight,
  style,
  letterSpacing = false,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { text, ...tagStyles } = style;
  return (
    <View style={[tagStyles, styles.container]}>
      {iconLeft}
      <Text
        style={[
          { color: text, ...theme.fontConfig.semiBold },
          styles.text,
          letterSpacing && { letterSpacing: 1.2 },
          iconLeft && iconRight
            ? { marginHorizontal: 4 }
            : iconLeft
            ? { marginLeft: 4 }
            : iconRight
            ? { marginRight: 4 }
            : { marginHorizontal: 0 },
        ]}
      >
        {titleTruncate(label, 15)}
      </Text>
      {iconRight}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderWidth: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  text: { fontSize: 12, lineHeight: 18 },
});

export default Tag;
