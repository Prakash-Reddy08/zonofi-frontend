import { colors, ThemeContext, useKeyPress, LoadingSpinner, KeyboardItemMetaData} from '@zonofi/shared';
import _, { debounce } from 'lodash';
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
import EmptyView from '../empty-view/empty-view';
import { Z_SVGS } from '../assets';

/* eslint-disable-next-line */
export interface CustomSearchBarProps {
  data?: any[];
  handleKeyEnter: () => void;
  renderSearchCard?: (item: any, search: string, keyboardItemMetaData?: KeyboardItemMetaData) => JSX.Element;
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
  const [text, setText] = useState('');

  const [currentActiveIndex, setCurrentActiveIndex] = useState(-1);

  const containerRef = useRef<any>(null);
  const listItemRefs = useRef<any[]>([]);

  const [keyboardItemMetaData, setSearchItemMetaData] = useState<KeyboardItemMetaData[]>([]);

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

  // useEffect(() => {
  //   getSearch && getSearch(text ?? '');
  //   text?.length === 0 && dispatch(updateSearchKey(''));
  // }, [text]);

  const onSubmit = (searchText: string) => {
    if (searchText.length > 2) {
      dispatch(updateSearchKey(searchText));
      dispatch(updateSearchActive(true));
    }
  };

  const handleKeyDown = (e: any) => {
    if (e.nativeEvent.key === 'Enter') {
      handleKeyEnter();
    } else if (e.code === 'Tab') {
      e.nativeEvent.preventDefault();
      inputRef.current?.blur();
      listItemRefs?.current[0].focus();
      const tempArr = keyboardItemMetaData?.slice();
      if (tempArr && tempArr[0]) {
        tempArr[0].keyboardEditQty = true;
      }
      setSearchItemMetaData(tempArr);
      setCurrentActiveIndex(0);
    } else if(e.nativeEvent.key === 'Escape'){
      onCancel();
    }
  };

  const functionDebounce = debounce((txt) => {
    dispatch(updateSearchKey(txt));
    dispatch(updateSearchActive(true));
  }, 400);
  const handleChange = (txt: string) => {
    functionDebounce(txt);
    setText(txt);
    setCurrentActiveIndex(-1);
  };

  useKeyPress(
    ['Enter', 'Backspace', 'Tab'],
    (event: KeyboardEvent) => {
      // Product list handler
      const container = containerRef.current;

      if (container) {
        let newCurrentIndex = currentActiveIndex;

        if (event.shiftKey && event.code === 'Tab') {
          if (currentActiveIndex !== 0) {
            newCurrentIndex = Math.max(currentActiveIndex - 1, 0);
            const tempArr = keyboardItemMetaData?.slice();
            if (tempArr) {
              tempArr[newCurrentIndex].keyboardEditQty = true;
            }
            setSearchItemMetaData(tempArr);
            scrollToItem(newCurrentIndex);
          } else {
            const tempArr = keyboardItemMetaData?.slice();
            if (tempArr) {
              tempArr[newCurrentIndex].keyboardEditQty = false;
              tempArr[newCurrentIndex].keyboardIsActive = false;
            }
            listItemRefs?.current[0].blur();
            inputRef.current?.focus();
            setSearchItemMetaData(tempArr);
          }
        } else if (event.code === 'Tab') {
          newCurrentIndex = Math.min(
            currentActiveIndex + 1,
            (data?.length ?? 0) - 1
          );
          const tempArr = keyboardItemMetaData?.slice();
          if (tempArr) {
            tempArr[newCurrentIndex].keyboardEditQty = true;
          }
          setSearchItemMetaData(tempArr);
          scrollToItem(newCurrentIndex);
        } else if (event.code === 'Enter') {
          const tempArr = keyboardItemMetaData?.slice();
          if (tempArr) {
            tempArr[currentActiveIndex].keyboardAddToCart = true;
          }
          setSearchItemMetaData(tempArr);
        }
        //  else if (event.code === 'Tab') {
        //   event.stopPropagation();
        //   event.preventDefault();
        // }
        setCurrentActiveIndex(newCurrentIndex);
      }
    },
    false
  );

  const scrollToItem = (index: number) => {
    const listItemRef = listItemRefs.current[index];
    if (listItemRef) {
      if (containerRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const itemRect = listItemRef.getBoundingClientRect();

        const itemTop = itemRect.top - containerRect.top - 100;
        const itemBottom = itemRect.bottom - containerRect.top + 50;
        const containerHeight = containerRef.current.clientHeight;

        if (itemTop < 0) {
          containerRef.current.scrollTop += itemTop;
        } else if (itemBottom > containerHeight) {
          containerRef.current.scrollTop += itemBottom - containerHeight;
        }
      }
    }
  };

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
          inputRef.current?.focus();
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
      scrollToItem(newCurrentIndex);
      setCurrentActiveIndex(newCurrentIndex);
      return tempArr;
    });
  };

  useEffect(() => {
    let tempArr: KeyboardItemMetaData[] = [];
    data?.forEach((item, index) => {
      tempArr.push({
        keyboardAddToCart: false,
        keyboardIsActive: false,
        keyboardEditQty: false,
        keyboardCallback: keyboardCallback,
        keyboardListIndex: index
      });
    });
    setSearchItemMetaData(tempArr);
  }, [data]);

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
            value={text}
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
            {!_.isEmpty(data)
              ? getSearchText?.length > 2 && (
                  <View
                    style={{
                      maxHeight: 350,
                      overflow: 'scroll',
                    }}
                    ref={containerRef}
                  >
                    {data?.map((item, index) => {
                      const isSelected = currentActiveIndex === index;
                      if(keyboardItemMetaData[index]){
                        if(isSelected){
                          keyboardItemMetaData[index].keyboardIsActive = true;
                        } else {
                          keyboardItemMetaData[index].keyboardIsActive = false;
                        }
                      }
                      if(isSelected && text !== item?.productVariants[0]?.name){
                        setText(item?.productVariants[0]?.name)
                      }
                      return (
                        <View
                          key={index}
                          ref={(ref) => (listItemRefs.current[index] = ref)}
                        >
                          {
                            //@ts-ignore
                            renderSearchCard(item, text, keyboardItemMetaData[index] ?? {})
                          }
                        </View>
                      );
                    })}
                  </View>
                )
              : // (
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
                getSearchText.length > 2 && (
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
  hoverEffect: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: '#53799F0D',
    transition: 'opacity .3s',
    opacity: 1,
    zIndex: 100
  }
});

export default CustomSearchBar;
