import { SVGS } from '@zonofi/commerce-design-system';
import { CustomSvg, ThemeContext, colors, hash } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/* eslint-disable-next-line */
export interface CartGroupHeaderProps {
  title: string;
  skuCount: number;
  expanded: boolean;
  onPress?: () => void;
  segment?: string;
}

const labelColors = [
  { background: '#DBD1F5', tagColor: '#24118A1A', text: '#24118A' },
  { background: '#EFFBDA', tagColor: '#7AA0491A', text: '#7AA049' },
  { background: '#F6DDD4', tagColor: '#A38E4E1A', text: '#A38E4E' },
  { background: '#DEF0FC', tagColor: '#862E291A', text: '#862E29' },
  { background: '#FDF6D6', tagColor: '#5E9A751A', text: '#5E9A75' },
  { background: '#F9E9D4', tagColor: '#8D532F1A', text: '#8D532F' },
  { background: '#F1D5D6', tagColor: '#862E291A', text: '#862E29' },
  { background: '#F1EFE6', tagColor: '#A38E4E1A', text: '#A38E4E' },
  { background: '#DFFBEF', tagColor: '#5E9A751A', text: '#5E9A75' },
];

export const CartGroupHeader: React.FC<CartGroupHeaderProps> = ({
  title,
  skuCount,
  expanded,
  onPress,
  segment = 'CFA',
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const labelColor = labelColors[hash(title, labelColors.length)];

  return (
    <TouchableOpacity
      disabled={_.isUndefined(onPress)}
      onPress={onPress}
      style={[
        {
          backgroundColor: labelColor.background,
          height: 32,
          flexDirection: 'row',
          alignItems: 'center',
          borderTopLeftRadius: 4,
          borderTopRightRadius: 4,
          width: 'fit-content',
          marginTop: 5,
        },
        !expanded && { borderBottomLeftRadius: 4, borderBottomRightRadius: 4 },
      ]}
    >
      <View
        style={{
          backgroundColor: labelColor.tagColor,
          alignItems: 'center',
          justifyContent: 'center',
          height: 32,
          borderTopLeftRadius: 4,
        }}
      >
        <Text
          style={{
            ...theme.fontConfig.bold,
            fontSize: 8,
            color: labelColor.text,
            transform: [{ rotate: '-90deg' }],
          }}
        >
          {segment}
        </Text>
      </View>
      <Text
        style={{
          ...theme.fontConfig.bold,
          fontSize: 12,
          color: colors.steelBlue.color,
          textDecorationLine: 'underline',
          marginLeft: 4,
          marginRight: 8,
        }}
      >
        {title}
      </Text>
      <Text
        style={{
          ...theme.fontConfig.bold,
          color: theme.text.primary,
          fontSize: 12,
        }}
      >
        {`| ${skuCount} SKU’s`}
      </Text>
      <View style={{ marginLeft: 16 }}>
        <CustomSvg
          svg={SVGS.DeleteIcon}
          colors={{ fill: theme.text.primary }}
        />
      </View>
      <View
        style={[
          { marginHorizontal: 16 },
          expanded && {
            transform: [{ rotate: '180deg' }],
          },
        ]}
      >
        <CustomSvg
          svg={SVGS.DownArrow}
          colors={{
            fill: theme.text.primary,
            stroke: theme.text.primary,
          }}
        />
      </View>
    </TouchableOpacity>
  );
};

export default CartGroupHeader;
