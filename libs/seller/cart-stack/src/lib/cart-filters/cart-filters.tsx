import { colors, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useState, useCallback } from 'react';
import {
  FlatList,
  TouchableOpacity,
  View,
  Text,
  TextInput,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { getSearchKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { EmptyView } from '@zonofi/shared';
import { CART_SVGS } from '../assets';
// import './cart-filters.css';
import EStyleSheet from 'react-native-extended-stylesheet';
import { textInputValidate } from '@zonofi/common';

/* eslint-disable-next-line */
export interface CartFiltersProps {
  data?: any[];
  renderSearchCard?: (item: any, search: string) => JSX.Element;
  getSearch: (text: string) => void;
  filterRef: any;
}

export const CartFilters: React.FC<CartFiltersProps> = ({
  data,
  renderSearchCard,
  getSearch,
  filterRef,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getSearchText = useAppSelector(getSearchKey);
  const [text, setText] = useState(getSearchText);

  const onCancel = () => {
    setText('');
  };

  // Debounced function to handle search
  const debouncedGetSearch = useCallback(
    _.debounce((searchText: string) => {
      getSearch && getSearch(searchText);
    }, 300), // 300ms debounce delay
    [getSearch]
  );

  const handleTextChange = (text: string) => {
    if (textInputValidate(text).success) {
      setText(text);
      debouncedGetSearch(text);
    }
  };

  // React.useEffect(() => {
  //   getSearch && getSearch(text ?? '');
  // }, [text]);

  return (
    <View style={{ position: 'relative' }}>
      <View
        style={[
          styles.container,
          { backgroundColor: theme.table.linearGradient.primary },
        ]}
      >
        <View style={styles.inputBox}>
          <Icon
            type={'feather'}
            name={'search'}
            size={20}
            color={colors.gray.primary}
          />
          <TextInput
            ref={filterRef}
            value={text}
            onChangeText={handleTextChange}
            placeholder={'Search by Product SKU, Product title'}
            placeholderTextColor={'rgba(0,0,0,0.5)'}
            nativeID="cart-filters-search-text"
            style={[
              {
                paddingLeft: 5,
                ...theme.fontConfig.semiBold,
                flex: 1,
              },
            ]}
            autoComplete="off"
          />
          {/* <TextInput
            ref={filterRef}
            value={text}
            onChangeText={(text) => {
              if (textInputValidate(text).success) {
                setText(text);
              }
            }}
            placeholder={'Search by Product SKU, Product title'}
            placeholderTextColor={'rgba(0,0,0,0.5)'}
            nativeID="cart-filters-search-text"
            style={[
              {
                paddingLeft: 5,
                ...theme.fontConfig.semiBold,
                flex: 1,
              },
            ]}
            autoComplete="off"
          /> */}
        </View>
        {!_.isEmpty(text) && (
          <TouchableOpacity onPress={onCancel}>
            <Icon
              type={'antdesign'}
              name={'close'}
              color={theme.text.primary}
              size={20}
            />
          </TouchableOpacity>
        )}
      </View>
      {renderSearchCard && !_.isUndefined(text) && !_.isEmpty(text) && (
        <View
          style={[
            {
              backgroundColor: theme.enableEdit
                ? theme.table.card
                : colors.white.color,
            },
            styles.searchDropDown,
          ]}
        >
          {!_.isEmpty(data) && text.length > 2 && (
            <Text
              style={{
                marginTop: 15,
                marginLeft: 15,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
              }}
            >{`  Search results for Products`}</Text>
          )}
          {!_.isEmpty(data) ? (
            text?.length > 2 && (
              <FlatList
                data={data}
                renderItem={({ item }) => renderSearchCard(item, text)}
                scrollEnabled={true}
                nestedScrollEnabled={true}
                contentContainerStyle={{
                  maxHeight: hp(30),
                }}
              />
            )
          ) : (
            <View
              style={{
                width: '100%',
                height: hp(55),
              }}
            >
              <EmptyView
                image={CART_SVGS.NoSearchResults}
                header={'No Search Results Found.'}
                subHeader={' '}
              />
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 8,
    height: 35,
    borderWidth: 1,
    borderColor: '#5281B080',
    flexDirection: 'row',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  searchDropDown: {
    position: 'absolute',
    top: 42,
    borderRadius: 6,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    width: '100%',
    shadowOpacity: 0.29,
    shadowRadius: 10,
    elevation: 3,
  },
});

export default CartFilters;
