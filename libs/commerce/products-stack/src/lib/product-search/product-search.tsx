import React, { useState } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import { TouchableOpacity, View, TextInput, StyleSheet } from 'react-native';
import { colors, fontConfig } from '@zonofi/shared';

export interface ProductSearchProps {
  placeholder: string;
  setSearchKey: (inputText: string) => void;
  searchKey: string;
}

const ProductSearch: React.FC<ProductSearchProps> = ({
  placeholder,
  setSearchKey,
  searchKey,
}) => {
  const [showCloseIcon, setShowCloseIcon] = useState(false);

  const searchClose = () => {
    setSearchKey('');
    setShowCloseIcon(false);
  };

  const getComp = () => {
    return (
      <View style={styles.inputContainer}>
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={colors.lightGrey.color}
          value={searchKey}
          onChangeText={(text) => {
            setSearchKey(text);
          }}
          style={styles.inputText}
        />
      </View>
    );
  };

  return (
    <View style={styles.filterContainer}>
      {getComp()}
      {!showCloseIcon ? (
        <TouchableOpacity onPress={() => {}} style={styles.searchButton}>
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
    borderColor: colors.gunMetal.primary,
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
