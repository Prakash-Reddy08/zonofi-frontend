import { SVGS } from '@zonofi/commerce-design-system';
import { ThemeContext, colors, customizeSvg } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/* eslint-disable-next-line */
export interface CartTabsProps {
  variant: 'continuous' | 'separated';
  uploadOrders: number;
  emailOrders: number;
  selected: number;
  setSelected: (id: number) => void;
}

export const CartTabs: React.FC<CartTabsProps> = ({
  variant,
  uploadOrders,
  emailOrders,
  selected,
  setSelected,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const countBadge = (count: number, id: number) => {
    const textColor =
      id === selected ? theme.text.primary : colors.gray.primary;
    return (
      <View
        style={[
          {
            height: 19,
            width: 27,
            borderRadius: 19,
            alignItems: 'center',
            justifyContent: 'center',
          },
          {
            backgroundColor: theme.accordian.openTitleBackground,
          },
        ]}
      >
        <Text
          style={[
            { ...theme.fontConfig.bold, color: textColor },
            { fontSize: 12, lineHeight: 18 },
          ]}
        >
          {count}
        </Text>
      </View>
    );
  };

  const tabDetails = [
    { icon: SVGS.SearchPropertyLarge, title: 'Manual Order' },
    { icon: SVGS.UploadFileLarge, title: 'Upload Order', total: uploadOrders },
    { icon: SVGS.BotLarge, title: 'Email Order', total: emailOrders },
  ];

  const tabButton = (
    id: number,
    icon: string,
    title: string,
    totalOrders?: number
  ) => {
    const textColor =
      id === selected ? theme.text.primary : colors.gray.primary;
    return (
      <TouchableOpacity onPress={() => setSelected(id)}>
        <View
          style={{
            paddingHorizontal: 28,
            paddingVertical: 16,
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
          }}
        >
          {customizeSvg(icon, { fill: textColor })}
          <Text
            style={[
              { color: textColor, ...theme.fontConfig.bold },
              { fontSize: 20, lineHeight: 27, marginHorizontal: 8 },
            ]}
          >
            {title}
          </Text>
          {totalOrders && countBadge(totalOrders, id)}
        </View>
        <View
          style={
            id === selected && {
              backgroundColor: colors.royalOrange.color,
              height: 4,
              borderRadius: 8,
            }
          }
        />
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={[
        variant === 'separated' && {
          paddingHorizontal: 8,
          paddingVertical: 12,
          width: 'fit-content',
          borderTopRightRadius: 8,
          borderTopLeftRadius: 8,
        },
        {
          flexDirection: 'row',
          alignItems: 'center',
          borderBottomColor: colors.chineseWhite.color,
          borderBottomWidth: 2,
        },
        { backgroundColor: theme.primary },
      ]}
    >
      {tabDetails.map((tab, index) =>
        tabButton(index, tab.icon, tab.title, tab.total)
      )}
    </View>
  );
};

export default CartTabs;
