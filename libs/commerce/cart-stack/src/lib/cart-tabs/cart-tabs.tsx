import { SVGS } from '@zonofi/commerce-design-system';
import { getSelectedCartTab, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
  Environment,
  OrderImportSourceEnum,
  ThemeContext,
  colors,
  getConfigValue,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { FunctionComponent, SVGProps, useContext } from 'react';
import { StyleSheet } from 'react-native';
import { Text, TouchableOpacity, View } from 'react-native';
import './cart-tabs.css';

/* eslint-disable-next-line */
export interface CartTabsProps {
  variant: 'continuous' | 'separated';
  uploadOrders: number;
  emailOrders: number;
  dterpOrders: number;
  onChangeTab: (id: OrderImportSourceEnum) => void;
}

export const CartTabs: React.FC<CartTabsProps> = ({
  variant,
  uploadOrders,
  emailOrders,
  dterpOrders,
  onChangeTab,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const selectedTab = useAppSelector(getSelectedCartTab);

  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;

  const countBadge = (count: number, id: OrderImportSourceEnum) => {
    const badgeStyles =
      id === OrderImportSourceEnum.UPLOAD
        ? theme.orderTypeTags.upload
        : id === OrderImportSourceEnum.EMAIL
        ? theme.orderTypeTags.email
        : id === OrderImportSourceEnum.DTERP
        ? theme.orderTypeTags.dterp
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

  const tabDetails = isZonoDigital
    ? [
        {
          icon: SVGS.SearchPropertyLarge,
          title: 'Manual Order',
          type: OrderImportSourceEnum.MANUAL,
        },
        {
          icon: SVGS.UploadFileLargeComponent,
          title: 'Upload Order',
          total: uploadOrders,
          type: OrderImportSourceEnum.UPLOAD,
        },
        {
          icon: SVGS.DTERPLargeComponent,
          title: 'DT-ERP / WhatsApp',
          total: dterpOrders,
          type: OrderImportSourceEnum.DTERP,
        },
      ]
    : [
        {
          icon: SVGS.SearchPropertyLarge,
          title: 'Manual Order',
          type: OrderImportSourceEnum.MANUAL,
        },
        {
          icon: SVGS.UploadFileLargeComponent,
          title: 'Upload Order',
          total: uploadOrders,
          type: OrderImportSourceEnum.UPLOAD,
        },
        {
          icon: SVGS.BotLargeComponent,
          title: 'Email Order',
          total: emailOrders,
          type: OrderImportSourceEnum.EMAIL,
        },
        {
          icon: SVGS.DTERPLargeComponent,
          title: 'DT-ERP / WhatsApp',
          total: dterpOrders,
          type: OrderImportSourceEnum.DTERP,
        },
      ];

  const tabButton = (
    id: OrderImportSourceEnum,
    icon: FunctionComponent<SVGProps<SVGSVGElement>>,
    title: string,
    totalOrders?: number
  ) => {
    const textColor =
      id === selectedTab ? theme.text.primary : colors.gray.primary;
    return (
      <TouchableOpacity
        key={id}
        onPress={() => onChangeTab(id)}
        style={{ flex: 1 }}
      >
        <View style={[styles.tab]}>
          <CustomSvg svg={icon} colors={{ fill: textColor }} />
          <Text
            style={[
              { color: textColor, ...theme.fontConfig.bold },
              variant === 'separated'
                ? styles.tabTextSeparated
                : styles.tabTextContinuous,
            ]}
            nativeID={
              variant === 'separated'
                ? 'cart-tabs-title-extended-text'
                : 'cart-tabs-title-mini-text'
            }
          >
            {title}
          </Text>
          {totalOrders ? countBadge(totalOrders, id) : null}
        </View>
        <View style={id === selectedTab && styles.selectedHighlight} />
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
      {tabDetails.map((tab) =>
        tabButton(tab.type, tab.icon, tab.title, tab.total)
      )}
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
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
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingBottom: 15,
  },
  tabTextSeparated: {
    lineHeight: 27,
    marginHorizontal: 8,
  },
  tabTextContinuous: {
    lineHeight: 21,
    marginHorizontal: 6,
  },
  selectedHighlight: {
    backgroundColor: colors.royalOrange.color,
    height: 4,
    borderRadius: 8,
    width: '90%',
    alignSelf: 'center',
  },
  separatedContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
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
    // justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
});

export default CartTabs;
