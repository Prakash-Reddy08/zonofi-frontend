import { SVGS } from '@zonofi/commerce-design-system';
import { CustomSvg, ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
import { StyleSheet } from 'react-native';
import { Text, TouchableOpacity, View } from 'react-native';

/* eslint-disable-next-line */
export interface CartTabsProps {
  variant: 'continuous' | 'separated';
  uploadOrders: number;
  emailOrders: number;
  selected: number;
  onChangeTab: (id: number) => void;
}

export const CartTabs: React.FC<CartTabsProps> = ({
  variant,
  uploadOrders,
  emailOrders,
  selected,
  onChangeTab,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const countBadge = (count: number, id: number) => {
    const badgeStyles =
      id === 1
        ? theme.orderTypeTags.upload
        : id === 2
        ? theme.orderTypeTags.email
        : null;

    if (!_.isNull(badgeStyles) && count !== 0) {
      const { text, ...badge } = badgeStyles;
      return (
        <View style={[badge, styles.badge]}>
          <Text
            style={[
              { ...theme.fontConfig.bold, color: text },
              styles.badgeText,
            ]}
          >
            {count}
          </Text>
        </View>
      );
    } else return null;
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
      <TouchableOpacity key={id} onPress={() => onChangeTab(id)}>
        <View
          style={[
            styles.tab,
            {
              paddingHorizontal: variant === 'separated' ? 28 : 12,
            },
          ]}
        >
          <CustomSvg svg={icon} colors={{ fill: textColor }} />
          <Text
            style={[
              { color: textColor, ...theme.fontConfig.bold },
              variant === 'separated'
                ? styles.tabTextSeparated
                : styles.tabTextContinuous,
            ]}
          >
            {title}
          </Text>
          {totalOrders ? countBadge(totalOrders, id) : null}
        </View>
        <View style={id === selected && styles.selectedHighlight} />
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={[
        variant === 'separated'
          ? styles.separatedContainer
          : styles.continuousContainer,
        styles.container,
        { backgroundColor: theme.primary },
      ]}
    >
      {tabDetails.map((tab, index) =>
        tabButton(index, tab.icon, tab.title, tab.total)
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    height: 19,
    width: 27,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  badgeText: { fontSize: 12, lineHeight: 18 },
  tab: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  tabTextSeparated: { fontSize: 20, lineHeight: 27, marginHorizontal: 8 },
  tabTextContinuous: { fontSize: 16, lineHeight: 21, marginHorizontal: 6 },
  selectedHighlight: {
    backgroundColor: colors.royalOrange.color,
    height: 4,
    borderRadius: 8,
  },
  separatedContainer: {
    paddingHorizontal: 8,
    paddingVertical: 12,
    borderTopRightRadius: 8,
    borderTopLeftRadius: 8,
    borderBottomColor: colors.chineseWhite.color,
    borderBottomWidth: 2,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  continuousContainer: {
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
});

export default CartTabs;
