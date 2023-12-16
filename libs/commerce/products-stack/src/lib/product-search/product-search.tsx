import React, { useState } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import { TouchableOpacity, View, TextInput, StyleSheet } from 'react-native';
import { colors, fontConfig } from '@zonofi/shared';

export interface ProductSearchProps {
  placeholder: string;
  setSearchKey: (inputText: string) => void;
  searchKey: string;
}

interface EnterKeyProps {
  nativeEvent: { key: string };
}

const ProductSearch: React.FC<ProductSearchProps> = ({
  placeholder,
  setSearchKey,
  searchKey,
}) => {
  const [showCloseIcon, setShowCloseIcon] = useState(false);
  const [inputTextValue, setInputTextValue] = useState('');

  const searchClose = () => {
    setSearchKey('');
    setInputTextValue('');
    setShowCloseIcon(false);
  };

  const handleSearch = () => {
    setSearchKey(inputTextValue);
    inputTextValue?.length > 0
      ? setShowCloseIcon(true)
      : setShowCloseIcon(false);
  };

  const handleKeySearch = ({
    nativeEvent: { key: keyValue },
  }: EnterKeyProps) => {
    if (keyValue === 'Enter') {
      setSearchKey(inputTextValue);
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
        <TouchableOpacity
          onPress={() => handleSearch()}
          style={styles.searchButton}
        >
          <img src={SVGS.SearchIconGrey} />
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

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  filterContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    backgroundColor: 'transparent',
    borderColor: colors.gunMetal.primary,
    borderWidth: 1,
    borderStyle: 'solid',
    borderRadius: 6,
    height: 45,
  },
  inputContainer: {
    marginLeft: '15px',
    height: '100%',
    width: '90%',
  },
  inputText: {
    color: colors.zonoWhite.color,
    ...fontConfig.default.regular,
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
