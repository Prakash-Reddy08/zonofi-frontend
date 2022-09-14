import React, { useState } from 'react';
import {
  View,
  StatusBar,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { isWeb } from '../../Common/Utils/config';
import { Entypo, EvilIcons, MaterialIcons } from '@expo/vector-icons';
import { useLinkTo } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
export default (props) => {
  const {
    headerTitle = 'Customers',
    goBack = () => {},
    onSearch = () => {},
    workspaceData,
    senderID,
    buildData,
    removeFilter,
    senderIdState,
    setSenderIdState,
    text,
    setText,
  } = props;
  const linkTo = useLinkTo() as any;
  // Style definition
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { h1 } = fontSize;
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  let validation = isSearchOpen === false;

  const onSearchCancel = () => {
    setIsSearchOpen(false);
    removeFilter();
    onSearch(null);
  };

  const handleKeyDown = (e) => {
    console.log('handleKeyDown', e.nativeEvent);
    const textTrim = text.trim();
    if (e.nativeEvent.key === 'Enter') {
      setText(textTrim);
      onSearch(textTrim);
    }
  };

  const handleAdd = () => {
    const textTrim = text.trim();
    onSearch(textTrim);
  };
  const filterByGroups = () => {
    linkTo(
      `/admin/invites/filterCustomerGroups?&workspaceId=${workspaceData.id}`
    );
  };

  const filterRemove = () => {
    removeFilter();
    setSenderIdState('');
  };

  return (
    <View>
      <StatusBar backgroundColor="#020203" />
      <Appbar.Header
        style={{
          backgroundColor: '#020203',
          height: 80,
        }}
      >
        {!isSearchOpen && (
          <>
            <Pressable onPress={goBack}>
              <IonIcon
                name="chevron-back"
                size={32}
                style={styles.backButton}
              />
            </Pressable>
            <Appbar.Content
              title={headerTitle}
              titleStyle={[fonts.regular, h1, styles.headerTitlesMobile]}
            />
          </>
        )}

        {!isSearchOpen ? (
          <View style={[styles.searchIconView]}>
            <TouchableOpacity onPress={() => setIsSearchOpen(true)}>
              <Icon
                type="material"
                name="search"
                color={colors.textColor1}
                size={25}
              />
            </TouchableOpacity>
          </View>
        ) : (
          <View>
            <View>
              <View
                style={{
                  marginHorizontal: 10,
                  marginTop: 15,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-around',
                }}
              >
                <View style={styles.inputView}>
                  <TextInput
                    placeholder="Search Customers"
                    onChangeText={setText}
                    value={text}
                    placeholderTextColor="#9295a5"
                    autoFocus
                    returnKeyType="search"
                    style={[
                      fontSize.p1,
                      fonts.regular,
                      { color: colors.white, width: '92%', paddingVertical: 0 },
                    ]}
                    onKeyPress={handleKeyDown}
                  />
                  <TouchableOpacity onPress={() => handleAdd()}>
                    <Icon
                      type="evilicon"
                      name="search"
                      size={30}
                      color="#9295a5"
                    />
                  </TouchableOpacity>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    setText('');
                    onSearchCancel();
                  }}
                  style={{
                    marginLeft: '3%',
                  }}
                >
                  <Text
                    style={[
                      fonts.semiBold,
                      fontSize.p0,
                      {
                        color: '#a1a3b4',
                        letterSpacing: 1.2,
                      },
                    ]}
                  >
                    CANCEL
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
        {validation &&
          (senderIdState ? (
            <TouchableOpacity
              onPress={() => filterRemove()}
              style={styles.filterRemoveStyle}
            >
              <Icon
                type="material-community"
                name="filter-variant-remove"
                size={24}
                color={colors.textColor1}
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => filterByGroups()}
              style={styles.filterAddStyle}
            >
              <Icon
                type="ionicon"
                name="filter"
                size={24}
                color={colors.textColor1}
              />
            </TouchableOpacity>
          ))}
      </Appbar.Header>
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
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    marginLeft: 15,
    marginRight: -5,
  },
  headerTitlesMobile: {
    marginLeft: '-10rem',
    color: 'white',
  },
  headerTitlesWeb: {
    width: 150,
    marginLeft: '1%',
  },
  searchIconView: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginRight: '1.5%',
    marginTop: 5,
  },
  searctTextInputView: {
    width: '19vw',
    borderColor: '#292933', // #34353e
    borderWidth: 3,
    borderRadius: 6,
    color: '#fff',
    fontSize: 12,
    paddingHorizontal: 10,
    paddingVertical: 10,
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
    top: -10,
  },
  paginationWeb: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    height: 40,
  },
  backButton: {
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
  },
  searchTextSubView: {
    marginTop: 25,
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  totalRecordText: {
    color: 'white',
    textAlign: 'right',
  },
  filterRemoveStyle: {
    position: 'relative',
    top: 2,
    right: '1%',
  },
  filterAddStyle: {
    position: 'relative',
    right: '1%',
    top: 2,
  },
  inputGoButton: {
    color: '#a1a3b4',
    fontSize: 13,
    letterSpacing: 1.2,
    paddingRight: 12,
  },
  inputCancelButton: {
    color: '#a1a3b4',
    fontSize: 13,
    letterSpacing: 1.2,
    paddingRight: 16,
  },
  inputView: {
    width: '85%',
    borderWidth: 1,
    borderColor: '#34353e',
    height: '48rem',
    borderRadius: '6rem',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '15rem',
  },
});
