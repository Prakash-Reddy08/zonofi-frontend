import React, { useState } from 'react';
import searchIcon from '../../../../Assets/searchIcon.svg';
import { Colors } from '../../colors';
import _ from 'lodash';
import { TouchableOpacity, Text, View, TextInput } from 'react-native';
import closeIcon from '../../../../Assets/closeIcon.svg';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';

export interface ColumnProps {
  filterValue: any;
  preFilteredRows: any;
  setFilter: any;
}

export interface FilterInputTextFieldProps {
  placeholder: string;
  getFilterInput: (inputText: string) => void;
  onSearchPress: (inputText: string) => void;
  openCalendarSearch?: () => void;
  type: string;
  showClose: boolean;
  removeCloseIcon: () => void;
}

const FilterInputTextField: React.FC<FilterInputTextFieldProps> = ({
  placeholder,
  getFilterInput,
  onSearchPress,
  openCalendarSearch,
  type,
  showClose,
  removeCloseIcon,
}) => {
  const [inputTextValue, setInputTextValue] = useState('');
  const handleKeySearch = ({ nativeEvent: { key: keyValue } }) => {
    if (keyValue === 'Enter') {
      onSearchPress(inputTextValue);
    }
  };
  const getComp = () => {
    if (type === 'date') {
      return (
        <TouchableOpacity
          style={{ flex: 1, marginLeft: '11px' }}
          onPress={openCalendarSearch}
        >
          <Text
            style={{
              color: Colors.zonoDarkGrey,
              fontSize: 12,
              fontFamily: 'Fira Sans',
            }}
          >
            {placeholder}
          </Text>
        </TouchableOpacity>
      );
    } else if (type === 'docText') {
      return (
        <TextInput
          placeholder={placeholder}
          value={inputTextValue}
          style={styles.inputText}
          onChangeText={(e) => {
            setInputTextValue(e);
          }}
          onKeyPress={handleKeySearch}
        />
      );
    } else {
      return (
        <TextInput
          placeholder={placeholder}
          value={inputTextValue}
          style={styles.inputText}
          onChangeText={(e) => {
            setInputTextValue(e);
          }}
          onKeyPress={handleKeySearch}
        />
      );
    }
  };

  return (
    <View style={styles.filterContainer}>
      {getComp()}
      {!showClose ? (
        <TouchableOpacity
          onPress={() => {
            onSearchPress(inputTextValue);
          }}
          style={styles.searchButton}
        >
          <img src={searchIcon} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={() => {
            setInputTextValue('');
            removeCloseIcon();
          }}
          style={styles.closeIcon}
        >
          <img src={closeIcon} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  filterContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.zonoBlackishShade,
    borderColor: Colors.zonoDarkGrey,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderRadius: '6px',
    marginTop: '6px',
    height: '30rem',
  },
  inputText: {
    flex: 1,
    marginLeft: '11px',
    color: Colors.zonoDarkGrey,
    fontFamily: 'Fira Sans',
    fontSize: '12px',
  },
  searchButton: {
    height: '15rem',
    width: '15rem',
    marginRight: '6rem',
  },
  closeIcon: {
    height: '20rem',
    width: '20rem',
    marginRight: '6rem',
    padding: '2rem',
  },
});

export default FilterInputTextField;
