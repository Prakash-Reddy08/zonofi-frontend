import { hash } from '@zonofi/common';
import { ThemeContext, Tag } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';

/* eslint-disable-next-line */
export interface HeaddivisionsTagsProps {
  headDivisionName?: string;
  inList?: boolean;
}

export const HeaddivisionsTags: React.FC<HeaddivisionsTagsProps> = ({
  headDivisionName = '',
  inList,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const styles = Object.values(theme.orderStatusTags);

  const tagStyleIndex = hash(headDivisionName, styles.length);

  const tagStyle = styles[tagStyleIndex];

  return (
    <View style={{ marginHorizontal: -4 }}>
      <Tag
        style={tagStyle}
        label={headDivisionName}
        borderless={true}
        letterSpacing={true}
        truncate={inList ? 25 : undefined}
      />
    </View>
  );
};

export default HeaddivisionsTags;
