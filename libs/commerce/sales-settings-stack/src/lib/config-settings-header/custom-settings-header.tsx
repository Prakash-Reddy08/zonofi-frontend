import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Options from './options';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '@zonofi/shared';
import { textInputValidate } from '@zonofi/common';
export interface ConfigSettingsHeaderProps {
  title: string;
  setSearchText: (val: string) => void;
  searchText: string;
  isSearchOpen: boolean;
  setIsSearchOpen: (val: boolean) => void;
  isFilterOpen: boolean;
  setIsFilterOpen: (val: boolean) => void;
  selectedFilter: string;
  filterData: string[];
  onFilterSelection: (val: string) => void;
}

export const ConfigSettingsHeader: React.FC<ConfigSettingsHeaderProps> = ({
  title,
  setSearchText,
  searchText,
  isSearchOpen,
  setIsSearchOpen,
  isFilterOpen,
  setIsFilterOpen,
  onFilterSelection,
  selectedFilter,
  filterData,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [text, setText] = useState('');
  const theme2 = useTheme() as any;
  const { colors, fonts, fontSize } = theme2;

  const onSearchCancel = () => {
    setIsSearchOpen(false);
    setText('');
    resetSearch();
  };

  const onChangeText = (text: string) => {
    if (textInputValidate(text).success) {
      setText(text);
    }
  };

  const handleKeyDown = (e: any) => {
    if (e.nativeEvent.key === 'Enter' && textInputValidate(text).success) {
      setSearchText(text.toLowerCase().replace(' ', ''));
    }
  };

  const resetSearch = () => {
    setSearchText('');
    setIsSearchOpen(false);
  };

  return (
    <View
      style={{
        borderLeftWidth: 1,
        borderLeftColor: '#34353e',
        paddingBottom: 6,
        height: 48,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 48,
        }}
      >
        <View style={{ paddingLeft: 20 }}>
          <Text
            style={[
              styles['heading'],
              {
                color: theme.text.primary,
              },
            ]}
          >
            {`${title} Details`}
          </Text>
        </View>
        {!isSearchOpen ? (
          <View
            style={{
              flexDirection: 'row',
              marginEnd: 20,
            }}
          >
            {!isFilterOpen && (
              <TouchableOpacity
                style={{
                  marginRight: 10,
                  width: 34,
                  height: 34,
                  borderRadius: 4,
                  backgroundColor: theme.header.primary,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: 3,
                }}
                onPress={() => {
                  setIsSearchOpen(true);
                }}
              >
                <Icon
                  type="feather"
                  name="search"
                  size={24}
                  color={theme.text.primary}
                />
              </TouchableOpacity>
            )}
            <Options
              filterData={filterData}
              selectedFilter={selectedFilter}
              onFilterSelection={onFilterSelection}
              setIsFilterOpen={setIsFilterOpen}
            />
            {isFilterOpen && (
              <TouchableOpacity
                style={{ marginRight: 10 }}
                onPress={() => {
                  setIsFilterOpen(false);
                }}
              >
                <Icon
                  type="ionicon"
                  name="ios-close"
                  size={28}
                  color={theme.text.primary}
                />
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 20,
            }}
          >
            <View style={styles['inputView']}>
              <TextInput
                value={text}
                onChangeText={onChangeText}
                placeholder={`Search ${title}`}
                placeholderTextColor={theme.text.primary}
                autoFocus
                // returnKeyType="search"
                style={[
                  fontSize.p1,
                  fonts.regular,
                  { color: theme.text.primary, paddingVertical: 0 },
                ]}
                onKeyPress={handleKeyDown}
              />
              <Icon
                type="entypo"
                onPress={() => {
                  setText('');
                  setSearchText('');
                }}
                name="cross"
                color={theme.text.primary}
                size={20}
              />
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignSelf: 'center',
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  setSearchText(text.toLowerCase().replace(' ', ''));
                }}
              >
                <Text
                  style={[
                    fontSize.semiBold,
                    {
                      color: theme.text.primary,
                      fontSize: 12,
                      letterSpacing: 1.2,
                      paddingRight: 10,
                    },
                  ]}
                >
                  GO
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onPress={() => {
                  onSearchCancel();
                }}
              >
                <Text
                  style={[
                    fontSize.semiBold,
                    {
                      color: theme.text.primary,
                      fontSize: 12,
                      letterSpacing: 1.2,
                      paddingRight: 10,
                    },
                  ]}
                >
                  CANCEL
                </Text>{' '}
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
      <View
        style={{
          backgroundColor: theme.header.primary,
          flexDirection: 'row',
          alignItems: 'center',
          borderLeftWidth: 1,
          borderLeftColor: '#34353e',
          justifyContent: 'space-between',
          marginTop: 9,
        }}
      ></View>
    </View>
  );
};

const styles = EStyleSheet.create({
  inputView: {
    width: '347rem',
    borderWidth: 1,
    borderColor: '#34353e',
    height: '36rem',
    borderRadius: '6rem',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '15rem',
    marginRight: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: '600',
  },
});
