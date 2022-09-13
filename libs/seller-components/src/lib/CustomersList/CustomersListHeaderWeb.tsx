import React, { useState } from 'react';
import {
  View,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { useLinkTo } from '@react-navigation/native';

export default (props) => {
  const {
    headerTitle = 'Customers',
    onSearch = () => {},
    workspaceData,
    senderID,
    buildData,
    removeFilter,
    senderIdState,
    setSenderIdState,
    onPreviousPage,
    onNextPage,
    startRecord,
    endRecord,
    totalRecords,
    searchedKeyCustomerPage,
    lastPage,
    getPageNoChannels,
    text,
    setText,
  } = props;
  const linkTo = useLinkTo() as any;
  // Style definition
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { h1 } = fontSize;
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const onSearchCancel = () => {
    setIsSearchOpen(false);
    window.location.reload();
    buildData();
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
    setSenderIdState();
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
          backgroundColor: '#21222b',
          height: 80,
        }}
      >
        <Appbar.Content
          title={headerTitle}
          titleStyle={[fonts.regular, h1, styles.headerTitlesWeb]}
        />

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
          <View style={styles.searchOpen}>
            <View style={[styles.searctTextInputView]}>
              <TextInput
                style={[
                  fonts.regular,
                  {
                    color: colors.white,
                    width: '90%',
                    padding: 8,
                  },
                ]}
                onChangeText={setText}
                value={text}
                placeholder={'Search Customers'}
                placeholderTextColor="#9295a5"
                onKeyPress={handleKeyDown}
              />
              <Icon
                type="entypo"
                onPress={() => {
                  setText('');
                  onSearchCancel();
                }}
                name="cross"
                color="#9295a5"
                size={20}
              />
            </View>
            <View style={styles.searchTextSubView}>
              <View
                style={{
                  flexDirection: 'row',
                }}
              >
                <Text
                  style={[fontSize.semiBold, styles.inputGoButton]}
                  onPress={handleAdd}
                >
                  GO
                </Text>
                <Text
                  style={[fontSize.semiBold, styles.inputCancelButton]}
                  onPress={() => onSearchCancel()}
                >
                  Cancel
                </Text>
              </View>
            </View>
          </View>
        )}
        {senderIdState !== 'null' && senderID ? (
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
        )}
        <View style={styles.paginationWeb}>
          {
            <>
              {searchedKeyCustomerPage === null && (
                <>
                  <Text
                    style={[fonts.regular, fontSize.p1, styles.totalRecordText]}
                  >
                    {`${startRecord}-${endRecord} of ${totalRecords}`}
                  </Text>
                  <TouchableOpacity
                    disabled={getPageNoChannels() === 1 ? true : false}
                    onPress={() => {
                      onPreviousPage();
                    }}
                  >
                    <Icon
                      type="entypo"
                      name="chevron-left"
                      size={24}
                      color={'#9295a5'}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      onNextPage();
                    }}
                    disabled={lastPage === getPageNoChannels() ? true : false}
                  >
                    <Icon
                      type="entypo"
                      name="chevron-right"
                      size={24}
                      color={'#9295a5'}
                    />
                  </TouchableOpacity>
                </>
              )}
            </>
          }
        </View>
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
});
