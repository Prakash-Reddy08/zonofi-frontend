import { ThemeContext, hash } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface CartCfaHeaderProps {
  cfaName: string;
  skuCount: number;
  expanded: boolean;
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

export const CartCfaHeader: React.FC<CartCfaHeaderProps> = ({
  cfaName,
  skuCount,
  expanded,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const labelColor = labelColors[hash(cfaName, labelColors.length)];

  return (
    <View style={{ backgroundColor: labelColor.background, height: 32 }}>
      <View
        style={{
          backgroundColor: labelColor.tagColor,
          paddingHorizontal: 2,
          alignItems: 'center',
          justifyContent: 'center',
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
          CFA
        </Text>
      </View>
    </View>
  );
};

export default CartCfaHeader;
