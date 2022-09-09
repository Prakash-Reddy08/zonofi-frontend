import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Colors } from '../colors';
import { useTheme } from 'react-native-paper';
import leftArrowCircleIconActive from '../../../Assets/leftArrowCircleIconActive.svg';
import rightArrowCircleIconActive from '../../../Assets/rightArrowCircleIconActive.svg';
import leftArrowCircleIcon from '../../../Assets/leftArrowCircleIcon.svg';
import rightArrowCircleIcon from '../../../Assets/rightArrowCircleIcon.svg';
import searchIcon from '../../../Assets/searchIcon.svg';
import closeIcon from '../../../Assets/closeIcon.svg';
import ArrowBack from '../../Icons/ArrowBack';
import { useNavigation } from '@react-navigation/native';
import { InvoiceFilter, FilterType } from '../../InvoiceFilter/InvoiceFilter';

const Header = (props) => {
  let {
    onNextPage,
    onPreviousPage,
    startRecord,
    endRecord,
    totalRecords,
    lastPage,
    pageNo,
    screenName,
    customerSearch,
    setCustomerSearch,
    setSelectedFilters,
    workspaceId,
    appliedFilters,
  } = props;
  const navigation = useNavigation();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCustomerListPage, setIsCustomerListPage] = useState(
    screenName === 'list'
  );
  const theme = useTheme() as any;
  const { fontSize } = theme;

  const customerNavigation = () => {
    // dispatch(updateInviteId(null));
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'customers' }],
    });
    //@ts-ignore
    navigation.navigate('list');
  };

  const handleKeyDown = (e) => {
    if (e.nativeEvent.key === 'Enter') {
      setCustomerSearch(customerSearch);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        backgroundColor: Colors.zonoPrimaryDark,
        justifyContent: isCustomerListPage ? 'flex-end' : 'flex-start',
        alignItems: 'center',
        width: isCustomerListPage ? '55%' : '100%',
      }}
    >
      {isCustomerListPage ? (
        <>
          {!isSearchOpen ? (
            <TouchableOpacity
              onPress={() => setIsSearchOpen(true)}
              style={styles.searchButton}
            >
              <img src={searchIcon} />
            </TouchableOpacity>
          ) : (
            <View style={styles.searchTextInputView}>
              <TextInput
                style={styles.textInputWithCustomer}
                onChangeText={setCustomerSearch}
                value={customerSearch}
                placeholder={'Search Customer'}
                placeholderTextColor="#9295a5"
                onKeyPress={handleKeyDown}
              />
              <TouchableOpacity
                onPress={() => {
                  setCustomerSearch('');
                  setIsSearchOpen(false);
                }}
                style={styles.closeButton}
              >
                <img src={closeIcon} />
              </TouchableOpacity>
            </View>
          )}
          <View
            style={{
              padding: 10,
            }}
          >
            <InvoiceFilter
              setSelectedFilters={setSelectedFilters}
              workspaceID={workspaceId}
              appliedFilters={appliedFilters}
              filters={[FilterType.routes]}
            />
          </View>
          {!isSearchOpen && (
            <>
              <Text style={[fontSize.p1, styles.totalRecordText]}>
                {`${startRecord}-${endRecord} of ${totalRecords}`}
              </Text>
              <TouchableOpacity
                disabled={startRecord === 1 ? true : false}
                onPress={() => {
                  onPreviousPage();
                }}
                style={styles.leftArrowStyle}
              >
                <img
                  src={
                    startRecord === 1
                      ? leftArrowCircleIcon
                      : leftArrowCircleIconActive
                  }
                />
              </TouchableOpacity>
              <TouchableOpacity
                disabled={endRecord === totalRecords ? true : false}
                onPress={() => {
                  onNextPage();
                }}
                style={styles.rightArrowStyle}
              >
                <img
                  src={
                    endRecord === totalRecords
                      ? rightArrowCircleIcon
                      : rightArrowCircleIconActive
                  }
                />
              </TouchableOpacity>
            </>
          )}
        </>
      ) : (
        <View style={styles.titleContainer}>
          <TouchableOpacity
            onPress={() => {
              customerNavigation();
            }}
          >
            <ArrowBack color={Colors.zonoWhite} />
          </TouchableOpacity>
          <Text style={styles.headerText}>Customer Details</Text>
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  totalRecordText: {
    color: 'white',
    textAlign: 'right',
  },
  leftArrowStyle: {
    marginLeft: 5,
    marginRight: 5,
  },
  rightArrowStyle: {
    marginRight: 5,
  },
  titleContainer: {
    height: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 20,
  },
  headerText: {
    color: Colors.zonoWhite,
    letterSpacing: 0,
    textAlign: 'left',
    opacity: 1,
    fontSize: '20rem',
    lineHeight: '24rem',
    fontWeight: 'bold',
    marginLeft: '10rem',
  },
  searchButton: {
    height: '18rem',
    width: '18rem',
    marginRight: '20rem',
  },
  closeButton: {
    height: '18rem',
    width: '18rem',
    marginRight: '10rem',
  },
  searchTextInputView: {
    borderColor: '#292933',
    borderWidth: 3,
    borderRadius: 6,
    color: Colors.zonoWhite,
    fontSize: '12rem',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: '20rem',
  },
  textInputWithCustomer: {
    fontSize: '12rem',
    color: Colors.zonoWhite,
    justifyContent: 'center',
    height: '35px',
    width: '100%',
    padding: 10,
  },
});

export default Header;
