import { DateRangeCalendar } from '@zonofi/commerce-design-system';
import { StringInputItemOptions } from '@zonofi/seller-rtk-store';
import { SmartFilter } from '@zonofi/seller-utilities';
import { CustomPopUp, ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useRef, useState } from 'react';
import { TouchableOpacity, View, StyleSheet, Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput } from 'react-native-paper';
import { widthPercentageToDP } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface CartFiltersProps {
  dateSelectionRange: { startDate: Date; endDate: Date };
  setDateSelectionRange: (val: { startDate: Date; endDate: Date }) => void;
  searchData: any[];
  onSearch: (searchKey: string) => void;
}

export const CartFilters: React.FC<CartFiltersProps> = ({
  dateSelectionRange,
  setDateSelectionRange,
  searchData,
  onSearch,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [highlight, setHighlight] = useState(false);
  const [openCalendar, setOpenCalendar] = useState(false);
  const [text, setText] = useState('');
  const ref = useRef() as any;

  return (
    <View
      style={[
        styles.row,
        { paddingHorizontal: 9, justifyContent: 'space-between' },
      ]}
    >
      <View>
        <View
          style={[
            styles.row,
            { backgroundColor: theme.linearGradient.primary },
            {
              borderRadius: 4,
              paddingVertical: 9,
              paddingHorizontal: 15,
              marginHorizontal: 7,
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
            style={{ height: 38, fontSize: 16, lineHeight: 21 }}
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
        {!_.isEmpty(text) && text.length > 2 && !_.isEmpty(searchData) && <></>}
      </View>
      <View>
        <View style={styles.row}>
          <SmartFilter
            highlight={highlight}
            setHighlight={setHighlight}
            baseColor={theme.linearGradient.primary}
            stringInputItemOptions={[StringInputItemOptions.skuCode]}
          />
          <TouchableOpacity
            style={[
              styles.icon,
              openCalendar
                ? theme.filterButton.selected
                : {
                    backgroundColor: theme.linearGradient.primary,
                    borderColor: theme.linearGradient.primary,
                  },
            ]}
            onPress={() => setOpenCalendar(true)}
          >
            <Icon
              type={'antdesign'}
              name={'calendar'}
              size={18}
              color={openCalendar ? theme.filter.highlight : theme.filter.text}
            />
          </TouchableOpacity>
        </View>
        {openCalendar && (
          <DateRangeCalendar
            closeDialog={() => {
              setOpenCalendar(false);
              ref?.current?.close();
            }}
            startDate={dateSelectionRange.startDate}
            endDate={dateSelectionRange.endDate}
            setDateSelectionRange={setDateSelectionRange}
          />
        )}
      </View>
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
