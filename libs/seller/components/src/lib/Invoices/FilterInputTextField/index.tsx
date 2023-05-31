import React, { useContext, useState } from 'react';
import { SVGS } from '../../Assets';
import { Colors } from '../colors';
import { TouchableOpacity, Text, View, TextInput } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { ThemeContext } from '@zonofi/shared';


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
  filterInput?: string;
  setSearchDate?: (value: any) => void;
}

const FilterInputTextField: React.FC<FilterInputTextFieldProps> = ({
  placeholder,
  onSearchPress,
  openCalendarSearch,
  type,
  filterInput,
  setSearchDate,
}) => {
  const [inputTextValue, setInputTextValue] = useState(filterInput);
  const [showCloseIcon, setShowCloseIcon] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const searchClose = () => {
    setInputTextValue('');
    onSearchPress('');
    type === 'date' && setSearchDate('');
    setShowCloseIcon(false);
  };

  const handleSearch = () => {
    onSearchPress(inputTextValue);
    inputTextValue?.length > 0
      ? setShowCloseIcon(true)
      : setShowCloseIcon(false);
  };

  const handleKeySearch = ({ nativeEvent: { key: keyValue } }) => {
    if (keyValue === 'Enter') {
      onSearchPress(inputTextValue);
      inputTextValue?.length > 0
        ? setShowCloseIcon(true)
        : setShowCloseIcon(false);
    }
  };

  const handleDateSearch = () => {
    openCalendarSearch();
    setShowCloseIcon(true);
  };

  const getComp = () => {
    if (type === 'date') {
      return (
        <TouchableOpacity
          style={[styles.inputContainer, { backgroundColor: theme.primary }]}
          onPress={handleDateSearch}
        >
          <Text style={[styles.inputText, { color: theme.input.placeHolder }]}>{placeholder}</Text>
        </TouchableOpacity>
      );
    } else {
      return (
        <View style={[styles.inputContainer, { backgroundColor: theme.primary }]}>
          <TextInput
            placeholder={placeholder}
            value={inputTextValue}
            onChangeText={(text) => {
              setInputTextValue(text);
            }}
            style={[styles.inputText, { color: theme.text.primary }]}
            onKeyPress={handleKeySearch}
          />
        </View>
      );
    }
  };

  return (
    <View style={styles.filterContainer}>
      {getComp()}
      {!showCloseIcon ? (
        <TouchableOpacity onPress={handleSearch} style={styles.searchButton}>
          <img src={SVGS.SearchIcon} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={() => searchClose()}
          style={styles.searchButton}
        >
          <img src={SVGS.CloseIconSVG} />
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
    width: '100%',
    backgroundColor: Colors.zonoBlackishShade,
    borderColor: Colors.zonoDarkGrey,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderRadius: '6px',
    marginTop: '15px',
    height: '42rem',
  },
  inputContainer: {
    //flex: 1,
    marginLeft: '11px',
    height: '100%',
  },
  inputText: {
    color: Colors.zonoDarkGrey,
    fontFamily: 'Fira Sans',
    fontSize: '12px',
    height: '100%',
  },
  searchButton: {
    height: '18rem',
    width: '18rem',
    marginRight: '10rem',
  },
});

export default FilterInputTextField;
