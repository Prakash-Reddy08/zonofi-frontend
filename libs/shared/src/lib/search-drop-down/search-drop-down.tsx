import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  TextInput,
  FlatList,
  View,
} from 'react-native';
import { ThemeContext } from '../contexts/ThemeContext';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Icon from 'react-native-easy-icon';
import { DropDownOptions } from '../types';
import { Text } from 'react-native';
import { isWeb } from '../helpers';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface SearchDropDownProps {
  optionList: DropDownOptions[];
  disabled?: boolean;
  onSelect?: (id: string) => void;
  onSearch?: (searchKey: string) => DropDownOptions[];
}

export const SearchDropDown: React.FC<SearchDropDownProps> = ({
  disabled = false,
  optionList,
  onSelect,
  onSearch,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const DropdownButton = useRef(undefined) as any;
  const [focus, setFocus] = useState(false);
  const [dropdown, setDropdown] = useState({ top: 0, left: 0, width: 0 });
  const [searchKey, setSearchKey] = useState('');
  const [options, setOptions] = useState<DropDownOptions[]>(optionList);
  const [hoverId, setHoverId] = useState('');
  const [selectedItem, setSelectedItem] = useState<DropDownOptions>();

  useEffect(() => {
    if (disabled && !_.isEmpty(optionList)) {
      setSelectedItem(optionList[0]);
    }
  }, [disabled, optionList]);

  const openDropdown = (): void => {
    if (DropdownButton && DropdownButton.current) {
      DropdownButton?.current?.measure(
        (
          _fx: number,
          _fy: number,
          w: number,
          h: number,
          px: number,
          py: number
        ) => {
          setDropdown({ top: py + h, left: px, width: w });
        }
      );
    }
    setFocus(true);
  };

  const toggleDropdown = (): void => {
    focus ? setFocus(false) : openDropdown();
  };

  const onItemPress = (id: string) => {
    const item = optionList.find((x) => x.id === id);
    setSelectedItem(item);
    if (onSelect) {
      onSelect(id);
    }
    toggleDropdown();
  };

  useEffect(() => {
    let searchOptionList: DropDownOptions[] = optionList;
    if (searchKey.length > 2) {
      if (onSearch) {
        searchOptionList = onSearch(searchKey);
      } else {
        searchOptionList = optionList.filter((x) =>
          x.mainText.toLowerCase().includes(searchKey.toLowerCase())
        );
      }
    }
    setOptions(searchOptionList);
  }, [onSearch, optionList, searchKey]);

  const renderItem = (item: DropDownOptions) => {
    const textStyle = {
      ...theme.fontConfig.regular,
      fontSize: 16,
      color: theme.text.primary,
    };
    return isWeb() ? (
      <div
        style={{
          display: 'flex',
          flex: 1,
          backgroundColor:
            hoverId === item.id
              ? theme.dropDown.borderColor
              : theme.dropDown.background,
          padding: 5,
          cursor: 'pointer',
          borderRadius: 6,
        }}
        onMouseEnter={() => setHoverId(item.id)}
        onMouseLeave={() => setHoverId('')}
        onClick={() => onItemPress(item.id)}
      >
        <Text style={textStyle}>{item.mainText}</Text>
      </div>
    ) : (
      <TouchableOpacity
        onPress={() => onItemPress(item.id)}
        style={{ flex: 1, padding: 5, borderRadius: 6 }}
      >
        <Text style={textStyle}>{item.mainText}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <>
      <TouchableOpacity
        onPress={() => focus && toggleDropdown()} // Handle backdrop click event
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '100vh',
          width: '100vw',
          // backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent black
        }}
      />
      <TouchableOpacity
        ref={DropdownButton}
        style={[
          styles.container,
          {
            borderColor: theme.dropDown.borderColor,
            backgroundColor: theme.dropDown.background,
          },
        ]}
        onPress={toggleDropdown}
        disabled={disabled}
      >
        <TouchableOpacity onPress={(e) => e.stopPropagation()}>
          <TextInput
            placeholder="Select"
            value={selectedItem ? selectedItem.mainText : searchKey}
            onChangeText={(text) => {
              setSearchKey(text);
              setSelectedItem(undefined);
              !focus && toggleDropdown();
            }}
            placeholderTextColor={theme.input.placeHolder}
            style={{
              width: '90%',
              color: theme.text.primary,
              fontSize: 16,
              ...theme.fontConfig.regular,
              paddingVertical: 5,
            }}
          />
        </TouchableOpacity>
        {!disabled ? (
          focus ? (
            <Icon
              type={'antdesign'}
              name={'caretup'}
              size={15}
              color={theme.dropDown.arrow}
              onPress={toggleDropdown}
              style={{ marginRight: 3 }}
            />
          ) : (
            <Icon
              type={'antdesign'}
              name={'caretdown'}
              size={15}
              color={theme.dropDown.arrow}
              onPress={toggleDropdown}
              style={{ marginRight: 3 }}
            />
          )
        ) : null}
      </TouchableOpacity>
      {focus ? (
        <View
          style={[
            styles.list,
            {
              backgroundColor: theme.dropDown.background,
              top: dropdown.top,
              width: dropdown.width * 1.2,
            },
          ]}
        >
          <FlatList
            data={options}
            renderItem={({ item }) => renderItem(item)}
            scrollEnabled={true}
            nestedScrollEnabled={true}
          />
        </View>
      ) : null}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    paddingHorizontal: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 5,
    borderRadius: 4,
  },
  list: {
    maxHeight: hp(30),
    position: 'absolute',
    width: '100%',
    borderRadius: 6,
    borderTopLeftRadius: 0,
    shadowColor: '#000000',
    shadowRadius: 4,
    shadowOffset: { height: 4, width: 0 },
    shadowOpacity: 0.5,
    zIndex: 999,
  },
  overlay: {
    width: '100%',
    height: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchContainer: {
    paddingVertical: 10,
    paddingHorizontal: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default SearchDropDown;
