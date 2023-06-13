import { DateRangeCalendar, SVGS } from '@zonofi/commerce-design-system';
import { StringInputItemOptions } from '@zonofi/seller-rtk-store';
import { SmartFilter } from '@zonofi/seller-utilities';
import {
  CustomPopUp,
  ThemeContext,
  colors,
  customizeSvg,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useRef, useState } from 'react';
import { View, StyleSheet, Text, SectionList } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput } from 'react-native-paper';
import ProductSearchCard from '../product-search-card/product-search-card';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import {
  CartOrder,
  Orderline,
} from '../extended-orders-cart/extended-orders-cart';
import moment from 'moment';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface CartFiltersProps {
  searchData: { title: CartOrder; data: Orderline[] }[];
  onSearch: (searchKey: string) => void;
}

export const CartFilters: React.FC<CartFiltersProps> = ({
  searchData,
  onSearch,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [text, setText] = useState('');

  return (
    <View>
      <View
        style={[
          styles.row,
          { backgroundColor: theme.primary },
          {
            borderRadius: 4,
            paddingVertical: 9,
            paddingHorizontal: 15,
            marginVertical: 9,
            height: 38,
          },
        ]}
      >
        <Icon
          type={'feather'}
          name={'search'}
          size={16}
          color={colors.gray.primary}
        />
        <TextInput
          style={{ height: 38, fontSize: 16, lineHeight: 21, width: '90%' }}
          theme={{
            colors: {
              primary: colors.transparent.color,
              text: theme.text.primary,
              accent: colors.transparent.color,
              background: colors.transparent.color,
            },
            fonts: {
              regular: theme.fontConfig.semiBold,
            },
          }}
          underlineColor={colors.transparent.color}
          value={text}
          onChangeText={(txt) => {
            setText(txt);
            onSearch(txt);
          }}
          placeholder="Search by PO number, SKU, Product title"
          placeholderTextColor={colors.eerieBlack.opacity25}
        />
      </View>
      {!_.isEmpty(text) && text.length > 2 && !_.isElement(searchData) && (
        <View
          style={[
            { backgroundColor: theme.accordian.closeTitleBackground },
            {
              position: 'absolute',
              marginTop: 40,
              borderRadius: 6,
              shadowColor: '#000000',
              shadowOffset: {
                width: 0,
                height: 3,
              },
              shadowOpacity: 0.29,
              shadowRadius: 10,
              elevation: 3,
              width: '100%',
              height: hp(45),
            },
          ]}
        >
          <SectionList
            sections={searchData}
            renderItem={({ item, index }) => (
              <ProductSearchCard
                key={index}
                name={item.product.name}
                sku={item.skuCode}
                pts={item.price}
                moq={item.moq}
                enableDivider={true}
              />
            )}
            renderSectionHeader={({ section: { title } }) => (
              <View
                style={[
                  { backgroundColor: theme.accordian.openTitleBackground },
                  {
                    paddingVertical: 12,
                    paddingHorizontal: 15,
                    flexDirection: 'row',
                    alignItems: 'center',
                  },
                ]}
              >
                <Text
                  style={[
                    { ...theme.fontConfig.bold, color: theme.text.primary },
                    { fontSize: 12, lineHeight: 21 },
                  ]}
                >
                  {title.title}
                </Text>
                <Text
                  style={[
                    {
                      ...theme.fontConfig.regular,
                      color: theme.text.primary,
                    },
                    { fontSize: 12, lineHeight: 21 },
                  ]}
                >
                  {` | Created on ${moment(title.createdDate).format(
                    'DD/MM/YYYY, hh:mm A'
                  )} | `}
                </Text>
                <OrderTypeTag orderType={title.orderType} />
              </View>
            )}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paddingV16: { paddingVertical: 16 },
  icon: {
    paddingVertical: 9,
    borderRadius: 6,
    paddingHorizontal: 15,
    marginHorizontal: 7,
    borderWidth: 1,
  },
});

export default CartFilters;
