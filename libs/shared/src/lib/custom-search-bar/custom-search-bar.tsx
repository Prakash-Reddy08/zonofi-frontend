import { colors } from '../colors/colors';
import { ThemeContext } from '../contexts/ThemeContext';
import { KeyboardItemMetaData } from '../helpers/useKeyPress';
import { scrollToItem } from '../helpers/useKeyPress';
import { Tag } from '../tag/tag';
import { KeyboardAction } from '../helpers/useKeyPress';
import { LoadingSpinner } from '../loading-spinner/loading-spinner';

import _, { debounce } from 'lodash';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { TouchableOpacity, View, TextInput, Text, Image } from 'react-native';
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
  updateSearchActiveScreen,
  updateSearchKey,
  updateSearchKeyList,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import EmptyView from '../empty-view/empty-view';
import { SHARED_SVGS } from '../assets';
import EStyleSheet from 'react-native-extended-stylesheet';
import { textInputValidate } from '@zonofi/common';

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
  showEnterIcon?: boolean;
  viewColor?: string;
  placeholderText?: string;
  getSearch?: (text: string) => void;
  onCancelSearch?: () => void;
  isLoading?: boolean;
  multipleKeys?: boolean;
  borderless?: boolean;
  searchKeyboardHandler?: boolean;
  iconSize?: number;
  containerWidth?: any;
  borderColor?: string;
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
  iconSize = 32,
  borderColor = '#5281B080',
  containerWidth,
  showEnterIcon,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const searchText = useAppSelector(getSearchKey);
  const searchList = useAppSelector(getSearchKeyList);
  const [check, setCheck] = useState(false);

  const containerRef = useRef<any>(null);
  const listItemRefs = useRef<any[]>([]);

  const [keyboardItemMetaData, setKeyboardItemMetaData] =
    useState<KeyboardItemMetaData>({
      keyboardAction: KeyboardAction.null,
      keyboardCallback: () => {},
      keyboardActiveIndex: -1,
      itemIndex: -1,
    });

  const onCancel = () => {
    dispatch(updateSearchKeyList([]));
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updateSearchActiveScreen(''));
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
      !showEnterIcon && inputRef?.current?.clear();
      handleKeyEnter();
    } else if (e.code === 'Tab') {
      e.nativeEvent.preventDefault();
      inputRef?.current?.blur();
      listItemRefs?.current[0]?.focus();
      setKeyboardItemMetaData((prevState) => {
        return {
          ...prevState,
          keyboardActiveIndex: 0,
          keyboardAction: KeyboardAction.null,
        };
      });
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
      setKeyboardItemMetaData((prevState) => {
        return {
          ...prevState,
          keyboardActiveIndex: -1,
        };
      });
    } else {
      inputRef?.current?.setNativeProps({ text: searchText });
    }
  };

  const removeSearchKey = (item: string) => {
    const temp = searchList?.filter((x) => x !== item) ?? [];
    dispatch(updateSearchKeyList(temp));
  };

  const handleKeyEvents = (event: KeyboardEvent) => {
    // Product list handler
    const container = containerRef.current;

    if (container) {
      let newCurrentIndex = keyboardItemMetaData.keyboardActiveIndex;
      if (event.shiftKey && event.code === 'Tab') {
        event.preventDefault();
        if (keyboardItemMetaData.keyboardActiveIndex !== 0) {
          newCurrentIndex = Math.max(
            keyboardItemMetaData.keyboardActiveIndex - 1,
            -1
          );
          setKeyboardItemMetaData((prevState) => {
            return {
              ...prevState,
              keyboardActiveIndex: newCurrentIndex,
              keyboardAction: KeyboardAction.null,
            };
          });
          scrollToItem(containerRef, listItemRefs, newCurrentIndex);
        } else {
          event.preventDefault();
          inputRef?.current?.focus();
          listItemRefs?.current[0]?.blur();
          setKeyboardItemMetaData((prevState) => {
            return {
              ...prevState,
              keyboardActiveIndex: -1,
              keyboardAction: KeyboardAction.null,
            };
          });
        }
      } else if (event.key === 'Tab') {
        event.preventDefault();
        newCurrentIndex = Math.min(
          keyboardItemMetaData.keyboardActiveIndex + 1,
          (data?.length ?? 0) - 1
        );
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardActiveIndex: newCurrentIndex,
            keyboardAction: KeyboardAction.null,
          };
        });
        scrollToItem(containerRef, listItemRefs, newCurrentIndex);
      } else if (event.code === 'Enter') {
        event.preventDefault();
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardAction: KeyboardAction.Enter,
          };
        });
      } else if (event.code === 'Delete') {
        event.preventDefault();
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardAction: KeyboardAction.Delete,
          };
        });
      } else if (event.altKey && event.key === 's') {
        dispatch(updateSearchActive(false));
      }
    }
  };

  useEffect(() => {
    if (searchKeyboardHandler) {
      document.addEventListener('keydown', handleKeyEvents);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyEvents);
    };
  }, [data, keyboardItemMetaData]);

  const keyboardCallback = (keyCombination: string, itemIndex: number) => {
    if (keyCombination === 'escape' || keyCombination === 'delete') {
      setKeyboardItemMetaData((prevState) => {
        return {
          ...prevState,
          keyboardAction: KeyboardAction.null,
        };
      });
    }
    scrollToItem(
      containerRef,
      listItemRefs,
      keyboardItemMetaData.keyboardActiveIndex
    );
  };

  useEffect(() => {
    setKeyboardItemMetaData((prevState) => {
      return {
        ...prevState,
        keyboardCallback: keyboardCallback,
        keyboardActiveIndex: 0,
      };
    });
  }, []);

  return (
    <View
      style={{
        position: 'relative',
        ...(containerWidth ? { width: containerWidth } : { flex: 1 }),
      }}
    >
      <View
        style={[
          styles.container,
          {
            borderWidth: borderless ? 0 : 1,
            backgroundColor: viewColor,
            borderColor,
          },
        ]}
      >
        <View style={[styles.inputBox]}>
          <Image
            source={{ uri: SHARED_SVGS.SearchNew }}
            style={{ width: iconSize, height: iconSize }}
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
          <>
            {showEnterIcon && (
              <img
                src={SHARED_SVGS.SearchEnter}
                alt="search-enter"
                style={{ marginRight: 4 }}
              />
            )}
            <TouchableOpacity onPress={onCancel}>
              <Icon
                type={'antdesign'}
                name={'close'}
                color={'#DD360C'}
                size={20}
              />
            </TouchableOpacity>
          </>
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
                    position: 'relative',
                    zIndex: 99999,
                  }}
                  ref={containerRef}
                >
                  {data?.map((item, index) => {
                    return (
                      <View
                        key={index}
                        ref={(ref) => (listItemRefs.current[index] = ref)}
                      >
                        {renderSearchCard(item, searchText, {
                          ...keyboardItemMetaData,
                          itemIndex: index,
                        })}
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
                    image={SHARED_SVGS.NoSearchResults}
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

const styles = EStyleSheet.create({
  container: {
    height: 36,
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
