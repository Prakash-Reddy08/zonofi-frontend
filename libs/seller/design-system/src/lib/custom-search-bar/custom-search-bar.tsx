import {
  colors,
  ThemeContext,
  LoadingSpinner,
  KeyboardItemMetaData,
  scrollToItem,
  Tag,
  textInputValidate,
} from '@zonofi/shared';
import _, { debounce } from 'lodash';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  TouchableOpacity,
  View,
  StyleSheet,
  TextInput,
  Text,
  Image,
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
  updateActiveKeyboardHandler,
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
  renderSearchCard?: (
    item: any,
    search: string,
    keyboardItemMetaData?: KeyboardItemMetaData
  ) => JSX.Element;
  showSearchCard?: boolean;
  viewColor?: string;
  placeholderText?: string;
  getSearch?: (text: string) => void;
  onCancelSearch?: () => void;
  isLoading?: boolean;
  multipleKeys?: boolean;
  borderless?: boolean;
  searchKeyboardHandler?: boolean;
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
  searchKeyboardHandler = false,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const searchText = useAppSelector(getSearchKey);
  const searchList = useAppSelector(getSearchKeyList);
  const [check, setCheck] = useState(false);

  const [currentActiveIndex, setCurrentActiveIndex] = useState(-1);

  const containerRef = useRef<any>(null);
  const listItemRefs = useRef<any[]>([]);

  const [keyboardItemMetaData, setSearchItemMetaData] = useState<
    KeyboardItemMetaData[]
  >([]);

  const onCancel = () => {
    dispatch(updateSearchKeyList([]));
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    onCancelSearch && onCancelSearch();
  };

  const inputRef = useRef<TextInput>(null);
  useEffect(() => {
    // Focus on the input field when the component mounts
    inputRef?.current?.focus();
  }, []);

  React.useEffect(() => {
    getSearch && getSearch(searchText ?? '');
  }, [searchText]);

  useEffect(() => {
    if (check && handleKeyEnter) {
      handleKeyEnter();
      setCheck(false);
    }
  }, [check]);

  const handleKeyDown = (e: any) => {
    if (multipleKeys) {
      if (
        searchText &&
        !_.isEmpty(searchText) &&
        (e.code === 'Space' || e.code === 'Enter')
      ) {
        dispatch(addSearchKeyToList(searchText));
        dispatch(updateSearchKey(''));
        inputRef?.current?.clear();
        inputRef?.current?.focus();
        e.code === 'Enter' && setCheck(true);
      } else if (
        e.code === 'Backspace' &&
        searchList &&
        !_.isEmpty(searchList) &&
        _.isEmpty(searchText)
      ) {
        e.nativeEvent.preventDefault();
        const updatedSearchList = [...searchList];
        updatedSearchList.pop();
        dispatch(updateSearchKeyList(updatedSearchList));
      }
    }
    if (e.code === 'Enter' && handleKeyEnter) {
      inputRef?.current?.clear();
      handleKeyEnter();
    } else if (e.code === 'Tab') {
      e.nativeEvent.preventDefault();
      inputRef?.current?.blur();
      listItemRefs?.current[0]?.focus();
      const tempArr = keyboardItemMetaData?.slice();
      if (tempArr && tempArr[0]) {
        tempArr[0].keyboardEditQty = true;
      }
      setSearchItemMetaData(tempArr);
      setCurrentActiveIndex(0);
    } else if (e.nativeEvent.key === 'Escape') {
      onCancel();
    }
  };

  const functionDebounce = debounce((txt) => {
    dispatch(updateSearchKey(txt.trim()));
    dispatch(updateSearchActive(true));
  }, 400);

  const handleChange = (txt: string) => {
    if (textInputValidate(txt).success) {
      functionDebounce(txt);
      setCurrentActiveIndex(-1);
    } else {
      inputRef?.current?.setNativeProps({ text: searchText });
    }
  };

  const removeSearchKey = (item: string) => {
    const temp = searchList?.filter((x) => x !== item) ?? [];
    dispatch(updateSearchKeyList(temp));
  };

  const handleKeyEvents = (event: KeyboardEvent) => {
    // Custom Search list handler
    const container = containerRef.current;

    if (container) {
      let newCurrentIndex = currentActiveIndex;

      if (event.shiftKey && event.code === 'Tab') {
        event.preventDefault();
        if (currentActiveIndex !== 0) {
          newCurrentIndex = Math.max(currentActiveIndex - 1, 0);
          const tempArr = keyboardItemMetaData?.slice();
          if (tempArr) {
            tempArr[newCurrentIndex].keyboardEditQty = true;
          }
          setSearchItemMetaData(tempArr);
          scrollToItem(containerRef, listItemRefs, newCurrentIndex);
        } else {
          const tempArr = keyboardItemMetaData?.slice();
          if (tempArr) {
            tempArr[newCurrentIndex].keyboardEditQty = false;
            tempArr[newCurrentIndex].keyboardIsActive = false;
          }
          listItemRefs?.current[0].blur();
          inputRef?.current?.focus();
          setSearchItemMetaData(tempArr);
        }
      } else if (event.code === 'Tab') {
        event.preventDefault();
        newCurrentIndex = Math.min(
          currentActiveIndex + 1,
          (data?.length ?? 0) - 1
        );
        const tempArr = keyboardItemMetaData?.slice();
        if (tempArr) {
          tempArr[newCurrentIndex].keyboardEditQty = true;
        }
        setSearchItemMetaData(tempArr);
        scrollToItem(containerRef, listItemRefs, newCurrentIndex);
      } else if (event.code === 'Enter') {
        event.preventDefault();
        const tempArr = keyboardItemMetaData?.slice();
        if (tempArr) {
          tempArr[currentActiveIndex].keyboardAddToCart = true;
        }
        setSearchItemMetaData(tempArr);
      }
      setCurrentActiveIndex(newCurrentIndex);
    }
  };

  useEffect(() => {
    if (searchKeyboardHandler) {
      dispatch(updateActiveKeyboardHandler(handleKeyEvents));
    }
  }, [data, keyboardItemMetaData, currentActiveIndex]);

  const keyboardCallback = (selectedIndex: number, keyCombination?: string) => {
    setSearchItemMetaData((prevState) => {
      const tempArr = prevState;
      let newCurrentIndex = selectedIndex;
      if (keyCombination === 'tab') {
        newCurrentIndex = Math.min(selectedIndex + 1, (data?.length ?? 0) - 1);
        tempArr[selectedIndex].keyboardEditQty = false;
        tempArr[newCurrentIndex].keyboardEditQty = true;
      } else if (keyCombination === 'shiftTab') {
        if (selectedIndex === 0) {
          tempArr[newCurrentIndex].keyboardEditQty = false;
          listItemRefs?.current[0].blur();
          inputRef?.current?.focus();
          newCurrentIndex = -1;
        } else {
          newCurrentIndex = Math.max(selectedIndex - 1, 0);
          tempArr[selectedIndex].keyboardEditQty = false;
          tempArr[newCurrentIndex].keyboardEditQty = true;
        }
      } else if (keyCombination === 'delete') {
        tempArr[newCurrentIndex].keyboardAddToCart = false;
      } else if (keyCombination === 'escape' || keyCombination === 'blur') {
        tempArr[newCurrentIndex].keyboardEditQty = false;
      } else if (keyCombination === 'click') {
        tempArr[newCurrentIndex].keyboardEditQty = true;
      }
      scrollToItem(containerRef, listItemRefs, newCurrentIndex);
      setCurrentActiveIndex(newCurrentIndex);
      return tempArr;
    });
  };

  useEffect(() => {
    const tempArr: KeyboardItemMetaData[] = [];
    data?.forEach((_item, index) => {
      tempArr.push({
        keyboardAddToCart: false,
        keyboardIsActive: false,
        keyboardEditQty: false,
        keyboardCallback: keyboardCallback,
        keyboardListIndex: index,
      });
    });
    setSearchItemMetaData(tempArr);
  }, [data]);

  return (
    <View style={{ position: 'relative', flex: 1 }}>
      <View
        style={[
          styles.container,
          { borderWidth: borderless ? 0 : 1, backgroundColor: viewColor },
        ]}
      >
        <View style={[styles.inputBox]}>
          <Image
            source={{ uri: Z_SVGS.SearchNew }}
            style={{ width: 32, height: 32 }}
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
                width: '100%',
              },
            ]}
          >
            {isLoading ? (
              <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                <LoadingSpinner size={'large'} />
              </View>
            ) : !_.isEmpty(data) ? (
              searchText?.length > 2 && (
                <View
                  style={{
                    maxHeight: 350,
                    overflow: 'scroll',
                  }}
                  ref={containerRef}
                >
                  {data?.map((item, index) => {
                    const isSelected = currentActiveIndex === index;
                    if (keyboardItemMetaData[index]) {
                      if (isSelected) {
                        keyboardItemMetaData[index].keyboardIsActive = true;
                      } else {
                        keyboardItemMetaData[index].keyboardIsActive = false;
                      }
                    }
                    return (
                      <View
                        key={index}
                        ref={(ref) => (listItemRefs.current[index] = ref)}
                      >
                        {renderSearchCard(
                          item,
                          searchText,
                          keyboardItemMetaData[index]
                        )}
                      </View>
                    );
                  })}
                </View>
              )
            ) : (
              // (
              //     <FlatList
              //       ref={scrollContainerRef}
              //       data={data}
              //       style={{
              //         maxHeight: hp(30),
              //       }}
              //       renderItem={({ item, index }) => {
              //         const isSelected = currentIndex === index;
              //         return (
              //           <View
              //             style={[
              //               isSelected ? styles.highlightedItem : {},
              //               { width: '90%' },
              //             ]}
              //             key={index}
              //             //@ts-ignore
              //             ref={(ref) => (listItemRefs.current[index] = ref)}
              //           >
              //             {renderSearchCard(item, text)}
              //           </View>
              //         );
              //       }}
              //       // scrollEnabled={true}
              //       // nestedScrollEnabled={true}
              //       // contentContainerStyle={{
              //       //   maxHeight: hp(30),
              //       // }}
              //     />
              //   )
              searchText.length > 2 && (
                <View
                  style={{
                    width: '100%',
                    height: hp(55),
                  }}
                >
                  <EmptyView
                    image={Z_SVGS.NoSearchResults}
                    header={'No Search Results Found'}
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
    paddingHorizontal: 5,
  },
  searchDropDown: {
    position: 'absolute',
    marginTop: 44,
    borderRadius: 6,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 3,
  },
  hoverEffect: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: '#53799F0D',
    transition: 'opacity .3s',
    opacity: 1,
    zIndex: 100,
  },
});

export default CustomSearchBar;
