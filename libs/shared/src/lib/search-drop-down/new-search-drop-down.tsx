import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  TextInput,
  FlatList,
  View,
  Dimensions,
} from 'react-native';
import { ThemeContext } from '../contexts/ThemeContext';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Icon from 'react-native-easy-icon';
import { DropDownOptions } from '../types';
import { Text } from 'react-native';
import { isWeb } from '../helpers';
import _ from 'lodash';
import { Modal } from 'react-bootstrap';
import { v4 as uuid } from 'uuid';
import { Picker } from '@react-native-picker/picker';
/* eslint-disable-next-line */
export interface NewSearchDropDownProps {
  optionList: DropDownOptions[];
  initialValue?: DropDownOptions;
  disabled?: boolean;
  onSelect?: (id: string) => void;
  onSearch?: (searchKey: string) => DropDownOptions[];
  disableSearch?: boolean;
  backgroundColor?: string;
  borderless?: boolean;
}

export const NewSearchDropDown: React.FC<NewSearchDropDownProps> = ({
  disabled = false,
  initialValue,
  optionList,
  onSelect,
  onSearch,
  disableSearch = false,
  backgroundColor,
  borderless = false,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [searchKey, setSearchKey] = useState('');
  const [options, setOptions] = useState<DropDownOptions[]>(optionList);
  const [selectedItem, setSelectedItem] = useState<DropDownOptions | undefined >(initialValue);
  const uniqueId = uuid();
 
  console.log('selectedItem => ', selectedItem);
  const onItemPress = (id: string) => {
    const item = optionList.find((x) => x.id === id);
    console.log('onItemPress -> ', id, item);
    setSelectedItem(item);
    if (onSelect) {
      onSelect(id);
    }
  };

  return (
          <div style={{ width: '85%' }}>
            <input
              list={uniqueId}
              id={uuid()}
              name="search-select"
              placeholder="Select"
              value={selectedItem ? selectedItem.mainText : searchKey}
              onChange={(e) => {
                setSearchKey(e.target.value);
                setSelectedItem(undefined);
                console.log('target => ', e.target.value);
              }}
              style={
              {
                borderWidth: borderless ? 0 : 1,
                borderColor: theme.dropDown.borderColor,
                backgroundColor: backgroundColor ?? theme.dropDown.background,
              }}
            />
            <datalist id={uniqueId}>
              {optionList.map((item, index) => (
                <option
                  key={index}
                  selected={item.id === initialValue?.id}
                  style={{
                    display: 'flex',
                    flex: 1,
                    padding: 5,
                    cursor: 'pointer',
                    borderRadius: 6,
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                  value={item.mainText}
                  onClick={() => {
                    console.log('onClick => ', item.id);
                    onItemPress(item.id)
                  }}
                />
              ))}
            </datalist>
          </div>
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
    minHeight: 32,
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
    zIndex: 9999,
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

export default NewSearchDropDown;
