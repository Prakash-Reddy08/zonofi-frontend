import { colors, ThemeContext, LoadingSpinner, Tag } from '@zonofi/shared';
import _, { debounce } from 'lodash';
import React, { useContext, useEffect, useRef } from 'react';
import {
  FlatList,
  TouchableOpacity,
  View,
  StyleSheet,
  TextInput,
  Text,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  addSearchKeyToList,
  dispatch,
  getSearchKey,
  getSearchKeyList,
  updateSearchActive,
  updateSearchKey,
  updateSearchKeyList,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import EmptyView from '../empty-view/empty-view';
import { Z_SVGS } from '../assets';

/* eslint-disable-next-line */
export interface CustomSearchBarProps {
  data?: any[];
  handleKeyEnter?: () => void;
  renderSearchCard?: (item: any, search: string) => JSX.Element;
  showSearchCard?: boolean;
  viewColor?: string;
  placeholderText?: string;
  getSearch?: (text: string) => void;
  onCancelSearch?: () => void;
  isLoading?: boolean;
  multipleKeys?: boolean;
  borderless?: boolean;
}

export const CustomSearchBar: React.FC<CustomSearchBarProps> = ({
  data,
  handleKeyEnter,
  renderSearchCard,
  showSearchCard = false,
  viewColor = 'transparent',
  placeholderText,
  getSearch,
  onCancelSearch,
  isLoading,
  multipleKeys = false,
  borderless = false,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const searchText = useAppSelector(getSearchKey);
  const searchList = useAppSelector(getSearchKeyList);

  const onCancel = () => {
    if (multipleKeys) {
      dispatch(updateSearchKeyList([]));
    }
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
    getSearch && getSearch(searchText ?? '');
  }, [searchText]);

  const handleKeyDown = (e: any) => {
    if (e.nativeEvent.key === 'Enter') {
      if (multipleKeys && searchText) {
        dispatch(addSearchKeyToList(searchText));
        dispatch(updateSearchKey(''));
      }
      handleKeyEnter && handleKeyEnter();
    }
    if (
      multipleKeys &&
      e.nativeEvent.key === ' ' &&
      searchText &&
      !_.isEmpty(searchText)
    ) {
      dispatch(addSearchKeyToList(searchText));
      dispatch(updateSearchKey(''));
      inputRef.current?.clear();
    }
  };

  const functionDebounce = debounce((txt) => {
    dispatch(updateSearchKey(txt.trim()));
    dispatch(updateSearchActive(true));
  }, 400);

  const handleChange = (txt: string) => {
    functionDebounce(txt);
  };

  const removeSearchKey = (item: string) => {
    const temp = searchList?.filter((x) => x !== item) ?? [];
    dispatch(updateSearchKeyList(temp));
  };

  return (
    <View style={{ position: 'relative', flex: 1 }}>
      <View
        style={[
          styles.container,
          { borderWidth: borderless ? 0 : 1, backgroundColor: viewColor },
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
          {multipleKeys &&
            searchList?.map((item: string) => (
              <Tag
                style={theme.searchKeyTags}
                label={item}
                iconRight={
                  <Icon
                    type="entypo"
                    name="cross"
                    size={12}
                    color={theme.searchKeyTags.text}
                    onPress={() => removeSearchKey(item)}
                    style={{ alignSelf: 'center' }}
                  />
                }
              />
            ))}
          <TextInput
            style={{
              width: '90%',
              color: theme.text.primary,
              ...theme.fontConfig.semiBold,
            }}
            onKeyPress={handleKeyDown}
            onChangeText={handleChange}
            ref={inputRef}
            placeholder={placeholderText}
            placeholderTextColor={'rgba(0,0,0,0.5)'}
          />
        </View>
        {multipleKeys ? (
          <Text
            style={{
              ...theme.fontConfig.regular,
              color: colors.grey.color,
              fontSize: 10,
            }}
          >
            <Icon
              type="antdesign"
              name="enter"
              size={8}
              color={colors.grey.color}
            />{' '}
            Press Enter
          </Text>
        ) : (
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
      {showSearchCard &&
        renderSearchCard &&
        !_.isUndefined(searchText) &&
        !_.isEmpty(searchText) && (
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
            {isLoading ? (
              <View
                style={{
                  width: wp(90),
                  height: hp(55),
                }}
              >
                <LoadingSpinner size={'large'} />
              </View>
            ) : !_.isEmpty(data) ? (
              searchText?.length > 2 && (
                <FlatList
                  data={data}
                  renderItem={({ item }) => renderSearchCard(item, searchText)}
                  scrollEnabled={true}
                  nestedScrollEnabled={true}
                  contentContainerStyle={{
                    maxHeight: hp(30),
                  }}
                />
              )
            ) : (
              searchText.length > 2 && (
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
              )
            )}
          </View>
        )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // height: 35,
    borderWidth: 1,
    borderColor: '#5281B080',
    flexDirection: 'row',
    borderRadius: 6,
    // paddingVertical: 8,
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
