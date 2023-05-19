import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Options from './options';
import Icon from 'react-native-easy-icon';
export interface ConfigSettingsHeaderProps {
    title: string;
    setSearchText: (val: string) => void;
    searchText: string,
    isSearchOpen: boolean;
    setIsSearchOpen: (val: boolean) => void;
    isFilterOpen: boolean;
    setIsFilterOpen: (val: boolean) => void;
    selectedFilter: string;
    filterData: string[];
    onFilterSelection: (val: string) => void;
}

export const ConfigSettingsHeader: React.FC<ConfigSettingsHeaderProps> =  ({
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
  const [text, setText] = useState('');
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;

  const onSearchCancel = () => {
    setIsSearchOpen(false);
    setText('');
    resetSearch();
  };

  const handleKeyDown = (e: any) => {
    if (e.nativeEvent.key === 'Enter') {
      setSearchText(text.toLowerCase().replace(' ',''));
    }
  };

  const resetSearch = () => {
    setSearchText('');
    setIsSearchOpen(false);
  };

  return (
    <View
      style={{
        backgroundColor: '#21222b',
        borderLeftWidth: 1,
        borderLeftColor: '#34353e',
        paddingBottom: 6,
        height: 48,
      }}
    >
      <View
        style={{
          backgroundColor: '#21222b',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View style={{ paddingLeft: 20 }}>
            <Text
              style={[
                fonts.regular,
                fontSize.p2,
                { color: colors.white, lineHeight: 26 },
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
                  backgroundColor: '#34353e',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: 3,
                }}
                onPress={() => {
                  setIsSearchOpen(true);
                }}
              >
                <Icon type="feather" name="search" size={24} color="#ffffff" />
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
                  color="#ffffff"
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
                onChangeText={setText}
                placeholder={`Search ${title}`}
                placeholderTextColor="#9295a5"
                autoFocus
                // returnKeyType="search"
                style={[
                  fontSize.p1,
                  fonts.regular,
                  { color: colors.white, paddingVertical: 0 },
                ]}
                onKeyPress={handleKeyDown}
              />
              <Icon
                type="entypo"
                onPress={() => {
                  setText('')
                  setSearchText('')
                }}
                name="cross"
                color="#ffffff"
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
                  setSearchText(text.toLowerCase().replace(' ',''));
                }}
              >
                <Text
                  style={[
                    fontSize.semiBold,
                    {
                      color: '#a1a3b4',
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
                      color: '#a1a3b4',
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
          backgroundColor: '#21222b',
          flexDirection: 'row',
          alignItems: 'center',
          borderLeftWidth: 1,
          borderLeftColor: '#34353e',
          justifyContent: 'space-between',
          marginTop: 9,
        }}
      >
      </View>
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
});
