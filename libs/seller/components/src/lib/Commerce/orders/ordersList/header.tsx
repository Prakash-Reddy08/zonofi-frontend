import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { FilterIcon } from '../../../Icons';
import { OSearchIcon } from '../common/icons';
import { OSVGS } from '../common/svg';
import RenderOrderActionItems from './RenderOrderActionItems';

const Header = (props: any) => {
  const [text, setText] = useState('');

  const {
    isSearchActive = false,
    setIsSearchActive = () => {},
    isFilterSelected = false,
    setIsFilterSelected = () => {},
    resetFiltersAndSearch = () => {},
    searchString = '',
    setSearchString = () => {},
    isLoading = false,
    totalRecords = 0,
    onBackClick = () => {},
    setIsShowOptions,
    onClickRegenerateOrder,
    activeOrder,
    setSkip,
    isOrderTriggered,
  } = props;

  const showCrossIcon = isFilterSelected || isSearchActive;

  const renderTotalRecords = () => (
    <View style={styles.recordsContainer}>
      <Text style={styles.textRecord}>Total Records •</Text>
      <Text style={[styles.textRecord, { color: 'white' }]}>
        {' '}
        {totalRecords}{' '}
      </Text>
    </View>
  );

  const renderOrderTriggeredMessage = () => {
    return (
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          //   padding: 2 15,
          height: 32,
          backgroundColor: '#2d2b27',
          borderWidth: 1,
          borderColor: '#2d2b27',
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        {/* <InfoOutlinedIcon
          fontSize={'small'}
          htmlColor="#d5bc51"
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            paddingRight: '6px',
          }}
        /> */}
        <Text style={{ fontSize: 12, color: '#d5bc51', textAlign: 'center' }}>
          Order generation is triggered, please wait for the order to be
          generated.
        </Text>
      </View>
    );
  };

  const onSearchCancel = () => {
    setText('');
    resetFiltersAndSearch();
  };

  const onSearchPress = (event: any) => {
    console.log('on Search Enter', event);
    if (event.key === 'Enter') {
      setSearchString(text);
    }
  };

  const renderSearchIcon = (props: any) => (
    <Icon
      type="search"
      style={{
        fontSize: '1.7rem',
        color: '#9295a5',
        marginRight: '18px',
        cursor: 'pointer',
      }}
      {...props}
    />
  );

  const handleKeyPress = ({ nativeEvent: { key: keyValue } }) => {
    // if (keyValue === 'Enter') {
    //   setPagination({
    //     ...pagination,
    //     pageNo: 1,
    //   });
    //   setSearchText(text?.length > 2 ? text : '');
    // } else if (keyValue === 'Escape') {
    //   setPagination({
    //     ...pagination,
    //     pageNo: 1,
    //   });
    //   setText('');
    //   setSearchText('');
    //   setIsSearchOpen(false);
    // }
  };

  const renderSearchBar = () => {
    return (
      <View style={styles.searchBarView}>
        <View style={styles.inputView}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Search order..."
            placeholderTextColor="#9295a5"
            style={[
              {
                color: 'white',
                paddingVertical: 0,
                width: '21rem',
              },
            ]}
            onKeyPress={handleKeyPress}
          />

          <img
            src={OSVGS.closeIcon}
            alt=""
            onClick={() => setText('')}
            style={{
              color: '#9295a5',
            }}
            height="20px"
          />
        </View>
        <View style={styles.searchBarActionView}>
          <TouchableOpacity
            onPress={() => {
              //   setPagination({
              //     ...pagination,
              //     pageNo: 1,
              //   });
              //   setSearchText(text?.length > 2 ? text : '');
            }}
          >
            <Text style={[styles.searchBarGo]}>GO</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.mainContainer}>
      <View style={{ display: 'flex', flexDirection: 'row' }}>
        <Icon
          type="ionicon"
          name="chevron-back"
          color={'white'}
          size={32}
          style={styles.iconBack}
        />
        <Text style={styles.orderText}>Order View</Text>
        {!isLoading && renderTotalRecords()}
      </View>
      <View style={{ display: 'flex', marginTop: 12 }}>
        {isOrderTriggered && renderOrderTriggeredMessage()}
      </View>
      <View style={{ display: 'flex' }}>
        {!isFilterSelected && isSearchActive && renderSearchBar()}
        {!isFilterSelected && !isSearchActive && (
          <View
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'row',
            }}
          >
            <Pressable
              style={{
                marginTop: 14,
                marginRight: 19,
              }}
              onPress={() => {
                setIsSearchActive(true);
              }}
            >
              <OSearchIcon
                htmlColor="#9295a5"
                style={{ fontSize: '1.3rem' }}
                // onClick={onClose}
              />
            </Pressable>
            <Pressable
              style={{
                marginRight: 19,
                marginTop: 14,
              }}
              onPress={() => {
                setIsFilterSelected(true);
              }}
            >
              <FilterIcon />
            </Pressable>
            <RenderOrderActionItems />
          </View>
        )}

        {showCrossIcon && (
          <TouchableOpacity
            style={styles.iconView}
            onPress={() => {
              onSearchCancel();
              setIsSearchActive(false);
            }}
          >
            <Icon name="close-sharp" type="ionicon" style={styles.iconStyles} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  iconBack: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
    marginTop: 12,
  },
  orderText: { marginTop: 15, fontSize: 22, color: 'white' },
  mainContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#21222b',
  },
  recordsContainer: {
    marginTop: 14,
    backgroundColor: 'rgb(40, 42, 51)',
    display: 'flex',
    flexDirection: 'row',
    marginLeft: 14,
    borderRadius: 4,
  },
  textRecord: {
    color: '#a1a3b3',
    fontSize: 12,
    marginTop: 'auto',
    marginBottom: 'auto',
    borderRadius: 4,
    paddingLeft: 5,
    paddingRight: 10,
  },
  searchBarView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: '30%',
    marginTop: '2%',
  },
  inputView: {
    width: '30vw',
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
  },
  searchBarActionView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  searchBarGo: {
    color: '#a1a3b4',
    fontSize: 12,
    letterSpacing: 1.2,
    paddingRight: 10,
  },
  searchBarTouchableCancel: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBarCancelText: {
    color: '#a1a3b4',
    fontSize: 12,
    letterSpacing: 1.2,
    paddingRight: 10,
  },
  searchIconTouchable: {
    width: '10%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIconView: {
    width: '80%',
    height: '56%',
    borderRadius: 4,
    backgroundColor: '#34353e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconView: {
    position: 'absolute',
    top: '10rem',
    right: '25rem',
    backgroundColor: '#34353e',
    width: '32rem',
    height: '32rem',
    borderRadius: '16rem',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 99,
  },
  iconStyles: {
    color: '#4a4c57',
    fontSize: '25rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Header;
