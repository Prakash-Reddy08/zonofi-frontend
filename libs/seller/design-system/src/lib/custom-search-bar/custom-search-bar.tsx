import { colors, ThemeContext, LoadingSpinner } from '@zonofi/shared';
import _, { debounce } from 'lodash';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, TouchableOpacity, View, StyleSheet } from 'react-native';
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
import EmptyView from '../empty-view/empty-view';
import { Z_SVGS } from '../assets';

/* eslint-disable-next-line */
export interface CustomSearchBarProps {
  data?: any[];
  handleKeyEnter: () => void;
  renderSearchCard?: (item: any, search: string) => JSX.Element;
  showSearchCard?: boolean;
  viewColor?: string;
  placeholderText?: string;
  title: string;
  getSearch?: (text: string) => void;
  headerType?: string;
  onCancelSearch?: () => void;
  isLoading?: boolean
}

export const CustomSearchBar: React.FC<CustomSearchBarProps> = ({
  data,
  handleKeyEnter,
  renderSearchCard,
  showSearchCard = false,
  viewColor = 'transparent',
  placeholderText,
  title,
  getSearch,
  headerType,
  onCancelSearch,
  isLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getSearchText = useAppSelector(getSearchKey);
  const [text, setText] = useState(getSearchText);

  const onCancel = () => {
    setText('');
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    onCancelSearch && onCancelSearch();
  };

  const inputRef = useRef(null) as any;
  useEffect(() => {
    // Focus on the input field when the component mounts
    inputRef.current?.focus();
  }, []);

  React.useEffect(() => {
    getSearch && getSearch(text ?? '');
    text?.length === 0 && dispatch(updateSearchKey(''));
  }, [text]);

  const onSubmit = (searchText: string) => {
    if (searchText.length > 2) {
      dispatch(updateSearchKey(searchText));
      dispatch(updateSearchActive(true));
    }
  };

  const handleKeyDown = (e: any) => {
    if (e.nativeEvent.key === 'Enter') {
      handleKeyEnter();
    }
  };

  const functionDebounce = debounce((txt) => {
    dispatch(updateSearchKey(txt));
    dispatch(updateSearchActive(true));
  }, 400);
  const handleChange = (txt: string) => {
    functionDebounce(txt);
  };

  return (
    <View style={{ position: 'relative', flex: 1 }}>
      <View
        style={[
          styles.container,
          {
            backgroundColor: viewColor,
          },
        ]}
      >
        <View style={[styles.inputBox]}>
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
            // value={text}
            onKeyPress={handleKeyDown}
            onChangeText={handleChange}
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
        !_.isUndefined(getSearchText) &&
        !_.isEmpty(getSearchText) && (
          <View
            style={[
              styles.searchDropDown,
              {
                backgroundColor: theme.enableEdit
                  ? theme.table.card
                  : colors.white.color,
                width: wp(90),
              },
            ]}
          >
            {/* {!_.isEmpty(data) && text.length > 2 && (
              <Text
                style={{
                  marginTop: 15,
                  marginLeft: 15,
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 16,
                }}
              >
                {`  Search results for ${title}`}
              </Text>
            )} */}
            {isLoading ?
              <View
                style={{
                  width: wp(90),
                  height: hp(55),
                }}
              >
                <LoadingSpinner size={'large'} />
              </View>
              :
              !_.isEmpty(data)
                ? getSearchText?.length > 2 && (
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
                : getSearchText.length > 2 && (
                  <View
                    style={{
                      width: wp(90),
                      height: hp(55),
                    }}
                  >
                    <EmptyView
                      image={Z_SVGS.NoSearchResults}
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
    height: '100%',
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
    shadowOpacity: 0.29,
    shadowRadius: 10,
    elevation: 3,
  },
});

export default CustomSearchBar;
