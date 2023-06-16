import { colors, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { FlatList, TouchableOpacity, View, Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput } from 'react-native-paper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  dispatch,
  getSearchActive,
  getSearchKey,
  UpdateProps,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import EmptyView from '../empty-view/empty-view';
import { SVGS } from '../assets';

/* eslint-disable-next-line */
export interface CustomSearchBarProps {
  heading: string;
  search: boolean;
  setSearch: (value: boolean) => void;
  searchText: string;
  setSearchText?: (value: string) => void;
  data?: any;
  left?: JSX.Element;
  right?: JSX.Element;
  setSelectedId?: (id: number) => void;
  setIsOpen?: (state: boolean) => void;
  onOpenDrawer?: (obj: UpdateProps) => void;
  handleKeyEnter?: () => void;
  setIsSearched?: (value: boolean) => void;
  isSearched?: boolean;
  renderSearchCard?: (item: any, search: string) => JSX.Element;
  isShowSearchCard?: boolean
}

export const CustomSearchBar: React.FC<CustomSearchBarProps> = ({
  heading,
  search,
  setSearch,
  searchText,
  setSearchText,
  data,
  left,
  right,
  setSelectedId,
  setIsOpen,
  onOpenDrawer,
  handleKeyEnter,
  setIsSearched,
  isSearched,
  renderSearchCard,
  isShowSearchCard
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getSearchText = useAppSelector(getSearchKey);
  const [text, setText] = useState(getSearchText);
  const onCancel = () => {
    setSearch(!search);
    setText('');
    setIsSearched && setIsSearched(!isSearched);
    setSearchText && setSearchText('');
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
  };
  const getSearch = useAppSelector(getSearchActive);
  const inputRef = useRef(null);
  useEffect(() => {
    // Focus on the input field when the component mounts
    inputRef.current.focus();
  }, []);
  
  React.useEffect(() => {
    text?.length === 0 && setSearchText && setSearchText('');
  }, [text])
  const onSubmit = (searchText: string) => {
    // setSearchText && setSearchText(text.toLowerCase().replace(' ', ''));
    if (searchText.length > 2) {
      setSearchText && setSearchText(searchText);
      dispatch(updateSearchKey(searchText));
      dispatch(updateSearchActive(true));
    }
    console.log(getSearchText, 'getSearch');
  };

  const handleKeyDown = (e: any) => {
    if (e.nativeEvent.key === 'Enter') {
      handleKeyEnter && handleKeyEnter();
    }
  };

  return (
    <View style={{ position: 'relative' }}>
      <View
        style={{
          width: wp(62),
          height: 35,
          borderWidth: 1,
          borderColor: '#5281B080',
          flexDirection: 'row',
          borderRadius: 6,
          paddingVertical: 8,
          paddingHorizontal: 10,
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            width: wp(59),
          }}
        >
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
            onSubmitEditing={() =>
              heading === 'Schemes' &&
              //@ts-ignore
              setIsSearched(!isSearched)
            }
            ref={inputRef}
            // onKeyPress={(event) => {
            //   //@ts-ignore
            //   console.log(event.key);
            //   //@ts-ignore
            //   if (event.key === 'Enter') {
            //     onSubmit();
            //   }
            // }}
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
      {isShowSearchCard && !_.isEmpty(text) && (
        <View
          style={{
            position: 'absolute',
            backgroundColor: theme.enableEdit
              ? theme.table.card
              : colors.white.color,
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
          }}
        >
          {!_.isUndefined(text) && text?.length > 2 && renderSearchCard && (
            <FlatList
              data={data}
              renderItem={({ item }) => renderSearchCard(item, text)}
              scrollEnabled={true}
              nestedScrollEnabled={true}
              contentContainerStyle={{
                maxHeight: hp(30),
              }}
            />
          )}
        </View>
      )}
      {isShowSearchCard && _.isEmpty(data) && !_.isEmpty(text) && (
        <View
          style={{
            position: 'absolute',
            backgroundColor: theme.enableEdit
              ? theme.table.card
              : colors.white.color,
            marginTop: 50,
            borderRadius: 6,
            width: wp(90),
            height: hp(55),
            shadowColor: '#000000',
            shadowOffset: {
              width: 0,
              height: 3,
            },
            shadowOpacity: 0.29,
            shadowRadius: 10,
            elevation: 3,
            zIndex: 42000,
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
  );
};

export default CustomSearchBar;
