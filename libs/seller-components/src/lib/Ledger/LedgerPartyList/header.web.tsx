import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { LedgerIcon } from '../../Icons';
//todo
import { MaterialIcons, Entypo } from '@expo/vector-icons';
import GridNav from '../GridNav';
import { AnalyticsService } from '@zonofi/seller-helpers';

export default (props) => {
  const {
    headerTitle = 'Ledger',
    isSearchOpen,
    setIsSearchOpen,
    resetSearch,
    setSearchString,
  } = props;
  const [text, setText] = useState('');
  const theme = useTheme() as any;
  const { fonts, colors, fontSize } = theme;

  const onSearchCancel = () => {
    setIsSearchOpen(false);
    setText('');
    resetSearch();
  };

  const handleKeyDown = (e) => {
    console.log('handleKeyDown', e.nativeEvent);

    if (e.nativeEvent.key === 'Enter') {
      setSearchString(text);
    }
  };
  return (
    <View>
      <View
        style={{
          backgroundColor: '#21222b',
          flexDirection: 'row',
          paddingLeft: 22,
          height: 70,
          alignItems: 'center',
          borderLeftWidth: 2,
          borderLeftColor: '#34353e',
        }}
      >
        <LedgerIcon color={colors.white} width={32} height={32} />
        <Appbar.Content
          title={headerTitle}
          titleStyle={[
            fonts.regular,
            fontSize.h1,
            styles.marginLeftStyles,
            { color: colors.white },
          ]}
        />
        {!isSearchOpen ? (
          <View
            style={[styles.searchIconView, { backgroundColor: 'transparent' }]}
          >
            <TouchableOpacity onPress={() => setIsSearchOpen(true)}>
              <Icon
                type="material"
                name="search"
                color={colors.textColor1}
                size={30}
                style={{ marginRight: 10 }}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <GridNav />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.searchOpen}>
            <View style={[styles.searctTextInputView]}>
              <TextInput
                style={[fonts.regular, { color: colors.white }]}
                onChangeText={setText}
                value={text}
                placeholder={'Search'}
                placeholderTextColor="#9295a5"
                onKeyPress={handleKeyDown}
              />
              <Icon
                type="entypo"
                onPress={() => setText('')}
                name="cross"
                color="#9295a5"
                size={20}
              />
            </View>
            <View
              style={{
                marginTop: 25,
                flexDirection: 'row',
                justifyContent: 'center',
                alignSelf: 'center',
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  setSearchString(text);
                  AnalyticsService.logEvent({
                    category: 'Ledger',
                    action: 'ledger_search_go_clicked',
                  });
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
              <TouchableOpacity onPress={() => onSearchCancel()}>
                <Text
                  style={[
                    fontSize.semiBold,
                    { color: '#a1a3b4', fontSize: 12, letterSpacing: 1.2 },
                  ]}
                >
                  CANCEL
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  chatBox: {
    width: 106,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  imageStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: '15rem',
  },
  marginLeftStyles: {
    marginLeft: '0rem',
  },
  searchIconView: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginRight: '20rem',
  },
  searctTextInputView: {
    // height: 40,
    width: '25vw',
    borderColor: '#292933', // #34353e
    borderWidth: 3,
    borderRadius: 6,
    color: '#fff',
    fontSize: 12,
    paddingHorizontal: 11,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: '1vw',
    marginTop: '1.5vw',
  },
  searchOpen: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
});
