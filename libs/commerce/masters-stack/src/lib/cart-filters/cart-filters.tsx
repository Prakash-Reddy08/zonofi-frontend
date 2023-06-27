import { colors, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  TouchableOpacity,
  View,
  StyleSheet,
  Text,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput } from 'react-native-paper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  dispatch,
  getSearchKey,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { EmptyView, SVGS  } from '@zonofi/commerce-design-system';

/* eslint-disable-next-line */
export interface CartFiltersProps {
  data?: any[];
  handleKeyEnter?: () => void;
  renderSearchCard?: (item: any, search: string) => JSX.Element;
  showSearchCard?: boolean;
  viewColor?: string;
  placeholderText?: string;
  title: string;
  getSearch: (text: string) => void;
}

export const CartFilters: React.FC<CartFiltersProps> = ({
  data,
  handleKeyEnter,
  renderSearchCard,
  showSearchCard = false,
  viewColor = 'transparent',
  placeholderText,
  title,
  getSearch,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getSearchText = useAppSelector(getSearchKey);
  const [text, setText] = useState(getSearchText);

  const onCancel = () => {
    setText('');
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
  };

  const inputRef = useRef(null) as any;
  useEffect(() => {
    // Focus on the input field when the component mounts
    inputRef.current?.focus();
  }, []);

  React.useEffect(() => {
    getSearch && getSearch(text ?? '')
  }, [text]);

  const onSubmit = (searchText: string) => {
    if (searchText.length > 2) {
      // dispatch(updateSearchKey(searchText));
      // dispatch(updateSearchActive(true));
    }
  };

  const handleKeyDown = (e: any) => {
    if (e.nativeEvent.key === 'Enter') {
      handleKeyEnter();
    }
  };

  return (
    <View style={{ position: 'relative' }}>
      <View style={[styles.container, { backgroundColor: viewColor }]}>
        <View style={styles.inputBox}>
          <Icon
            type={'feather'}
            name={'search'}
            size={20}
            style={{ marginRight: 10 }}
            color={colors.gray.primary}
          />
          <TextInput
            style={{ width: '90%' }}
            theme={{
              colors: {
                primary: colors.transparent.color,
                text: theme.text.primary,
                accent: colors.transparent.color,
                background: colors.transparent.color,
              },
              fonts: {
                regular: { fontFamily: theme.fontConfig.semiBold.fontFamily },
              },
            }}
            underlineColor={colors.transparent.color}
            value={text}
            onKeyPress={handleKeyDown}
            onChangeText={(txt) => {
              setText(txt);
              onSubmit(txt);
            }}
            ref={inputRef}
            placeholder={placeholderText}
            placeholderTextColor={'rgba(0,0,0,0.5)'}
          />
        </View>
        <TouchableOpacity onPress={onCancel}>
          <Icon
            type={'antdesign'}
            name={'close'}
            color={theme.text.primary}
            size={20}
          />
        </TouchableOpacity>
      </View>
      {showSearchCard &&
        renderSearchCard &&
        !_.isUndefined(text) &&
        !_.isEmpty(text) && (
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
              >{`  Search results for ${title}`}</Text>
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
                  image={SVGS.NoSearchResults}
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

const styles = StyleSheet.create({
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
    justifyContent: 'center',
    alignItems: 'center',
    width: '95%',
  },
  searchDropDown: {
    position: 'absolute',
    marginTop: 40,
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
