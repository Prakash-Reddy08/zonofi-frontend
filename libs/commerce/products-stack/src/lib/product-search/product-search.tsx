import React, { useState } from 'react';
import { SVGS } from '../../../../Assets';
import { TouchableOpacity, View, TextInput, StyleSheet } from 'react-native';
import { colors } from '@zonofi/shared';

export interface ColumnProps {
  filterValue: any;
  preFilteredRows: any;
  setFilter: any;
}

export interface ProductSearchProps {
  placeholder: string;
  onSearchPress: (inputText: string) => void;
  filterInput: string;
}

const ProductSearch: React.FC<ProductSearchProps> = ({
  placeholder,
  onSearchPress,
  filterInput,
}) => {
  const [inputTextValue, setInputTextValue] = useState(filterInput);
  const [showCloseIcon, setShowCloseIcon] = useState(false);

  const searchClose = () => {
    setInputTextValue('');
    onSearchPress('');
    setShowCloseIcon(false);
  };

  const handleSearch = () => {
    onSearchPress(inputTextValue);
    inputTextValue?.length > 0
      ? setShowCloseIcon(true)
      : setShowCloseIcon(false);
  };

  const handleKeySearch = ({ nativeEvent: { key: keyValue } }: any) => {
    if (keyValue === 'Enter') {
      onSearchPress(inputTextValue);
      inputTextValue?.length > 0
        ? setShowCloseIcon(true)
        : setShowCloseIcon(false);
    }
  };

  const getComp = () => {
    return (
      <View style={styles.inputContainer}>
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={colors.lightGrey.color}
          value={inputTextValue}
          onChangeText={(text) => {
            setInputTextValue(text);
          }}
          style={styles.inputText}
          onKeyPress={handleKeySearch}
        />
      </View>
    );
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
          <img src={SVGS.CloseIcon} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  filterContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    backgroundColor: 'transparent',
    borderColor: colors.borderGray.color,
    borderWidth: 1,
    borderStyle: 'solid',
    borderRadius: 6,
    height: 45,
  },
  inputContainer: {
    marginLeft: '15px',
    height: '100%',
    width: '80%',
  },
  inputText: {
    color: colors.zonoWhite.color,
    fontFamily: 'Fira Sans',
    fontSize: 16,
    lineHeight: 19,
    height: '100%',
    outlineStyle: 'none',
  },
  searchButton: {
    height: 18,
    width: 18,
    marginRight: 15,
  },
});

export default ProductSearch;
