import React, { useRef, useState } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  TouchableOpacity,
  View,
  TextInput,
  StyleSheet,
  Text,
  FlatList,
} from 'react-native';
import { Button, CheckListItem, colors, fontConfig } from '@zonofi/shared';
import Popup from 'reactjs-popup';
import { Divisions } from '@zonofi/seller-rtk-store';

export interface ProductSearchProps {
  placeholder: string;
  setSearchKey: (inputText: string) => void;
  divisionsData: Divisions[];
  selectedDivisions: string[];
  onSelectDivision: (id: string) => void;
}

interface EnterKeyProps {
  nativeEvent: { key: string };
}

const ProductSearch: React.FC<ProductSearchProps> = ({
  placeholder,
  setSearchKey,
  divisionsData,
  selectedDivisions,
  onSelectDivision,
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

  const filter = () => (
    <Popup
      trigger={
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 10,
            paddingVertical: 10,
            backgroundColor: colors.manatee.opacity10,
            marginLeft: 10,
            borderRadius: 6,
          }}
        >
          <img src={SVGS.Filter} />
        </View>
      }
      on={['click']}
      position={['bottom center', 'top center']}
      closeOnDocumentClick
      arrowStyle={{ color: '#34353e' }}
      closeOnEscape
      contentStyle={{ zIndex: 99999 }}
    >
      <View
        style={{
          backgroundColor: '#34353e',
          paddingHorizontal: 20,
          paddingVertical: 10,
        }}
      >
        <Text
          style={{
            color: 'white',
            fontSize: 14,
            fontFamily: 'Fira Sans',
          }}
        >
          Products Divisions
        </Text>
        <FlatList
          data={divisionsData}
          renderItem={({ item }) => (
            <CheckListItem
              listItem={{ id: item.id, value: item.code }}
              onPress={onSelectDivision}
              selectedIds={selectedDivisions}
            />
          )}
        />
      </View>
    </Popup>
  );

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
      }}
    >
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
      {filter()}
    </View>
  );
};

const styles = StyleSheet.create({
  filterContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '97%',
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
  container: {
    backgroundColor: colors.onyx.color,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 15,
    width: 250,
  },
  semiBoldText: {
    fontSize: 10,
    color: colors.manatee.color,
    letterSpacing: 1,
    paddingTop: 10,
    paddingBottom: 20,
    ...fontConfig.default.semiBold,
  },
});

export default ProductSearch;
