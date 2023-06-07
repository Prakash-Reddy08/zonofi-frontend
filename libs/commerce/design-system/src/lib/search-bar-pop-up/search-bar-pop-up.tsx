import { colors, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import //   dispatch,
//   getSearchActive,
//   getSearchKey,
//   UpdateProps,
//   updateSearchActive,
//   updateSearchKey,
//   useAppSelector,
'@zonofi/seller-rtk-store';
import EmptyView from '../empty-view/empty-view';
import { SVGS } from '../assets';

/* eslint-disable-next-line */
export interface SearchBarPopUpProps {
  heading?: string;
  search?: boolean;
  setSearch?: (value: boolean) => void;
  searchText?: string;
  setSearchText?: (value: string) => void;
  data?: any;
  left?: JSX.Element;
  right?: JSX.Element;
  setSelectedId?: (id: number) => void;
  setIsOpen?: (state: boolean) => void;
  handleKeyEnter?: () => void;
  
  renderSearchCard?: (item: any, search: string) => JSX.Element;
  onClickCancel: (value: any) => void;
}

export const SearchBarPopUp: React.FC<SearchBarPopUpProps> = ({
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
  handleKeyEnter,
  
  renderSearchCard,
  onClickCancel
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  //   const getSearchText = useAppSelector(getSearchKey);
  const [text, setText] = useState('');
  const onCancel = () => {
    setText('');
    setSearchText && setSearchText('');
    // dispatch(updateSearchKey(''));
    // dispatch(updateSearchActive(false));
  };
  //   const getSearch = useAppSelector(getSearchActive);
  const inputRef = useRef(null);

  useEffect(() => {
    // Focus on the input field when the component mounts
    inputRef.current.focus();
  }, []);
  const onSubmit = (searchText: string) => {
    if (searchText.length > 2) {
      setSearchText && setSearchText(searchText);
      //   dispatch(updateSearchKey(searchText));
      //   dispatch(updateSearchActive(true));
    }
  };

  const handleKeyDown = (e: any) => {
    if (e.nativeEvent.key === 'Enter') {
      handleKeyEnter && handleKeyEnter();
    }
  };

  return (
    <>
      <View style={styles.root}>
        <View style={styles.container}>
          <Icon
            type={'feather'}
            name={'search'}
            size={20}
            style={{ marginRight: 10 }}
            color={colors.gray.primary}
          />
          <TextInput
            // theme={{
            //   colors: {
            //     primary: colors.transparent.color,
            //     text: theme.text.primary,
            //     accent: colors.transparent.color,
            //     background: colors.transparent.color,
            //   },
            //   fonts: {
            //     regular: { fontFamily: theme.fontConfig.semiBold.fontFamily },
            //   },
            // }}
            // underlineColor={colors.transparent.color}
            style={{ width: '100%' }}
            value={text}
            onKeyPress={handleKeyDown}
            onChangeText={(txt) => {
              setText(txt);
              onSubmit(txt);
            }}
            onSubmitEditing={() =>{}}
            ref={inputRef}
          />
          <TouchableOpacity onPress={onCancel}>
            <Icon
              type={'antdesign'}
              name={'close'}
              color={theme.text.primary}
              size={20}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.cancel}>
          <Text
            style={[
              styles.cancelText,
              {
                color: colors.steelBlue.color,
                fontFamily: theme.fontConfig.medium.fontFamily,
              },
            ]}
            onPress={() => onClickCancel(null)}
          >
            Cancel
          </Text>
        </View>
      </View>
      {!_.isEmpty(text) && (
        <View
          style={[
            styles.emptyBox,
            {
              backgroundColor: theme.enableEdit
                ? theme.table.card
                : colors.white.color,
            },
          ]}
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
      {_.isEmpty(data) && !_.isEmpty(text) && (
        <View
          style={[
            styles.emptyBox,
            {
              backgroundColor: theme.enableEdit
                ? theme.table.card
                : colors.white.color,
            },
          ]}
        >
          <EmptyView
            image={SVGS.NoSearchResults}
            header={'No Search Results Found.'}
            subHeader={' '}
          />
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    padding: '1%'
  },
  container: {
    width: '90%',
    borderWidth: 1,
    borderColor: '#5281B080',
    flexDirection: 'row',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  cancel: {
    width: '10%',
  },
  cancelText: {
    marginHorizontal: 'auto',
  },
  emptyBox: {
    position: 'absolute',
    top: '100%',
    // marginTop: 50,
    border: '1px solid #C9CCD680',
    borderRadius: 4,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 10,
    elevation: 3,
    width: '100%',
    height: '35vh',
  },
});
