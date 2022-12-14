import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { Colors } from '../colors';
import { useTheme } from 'react-native-paper';
import { SVGS } from '../../Assets';
import { ArrowBack } from '../../Icons';
import { useNavigation } from '@react-navigation/native';
import { InvoiceFilter } from '../../InvoiceFilter';
import LinearGradient from 'react-native-linear-gradient';
import { dispatch, updateSelectedTab } from '@zonofi/seller-store';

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
    isAllCustomersTab,
    setPageNo,
    isSendReminder,
    setIsSendReminder,
    setShowReminderMethod,
    isSendSMS,
    setIsSendSMS,
    setShowTemplateModal,
    isDisabledNextButton,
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
    navigation.goBack();
    // navigation.reset({
    //   //@ts-ignore
    //   routes: [{ name: 'customers' }],
    // });
    // //@ts-ignore
    // navigation.navigate('list');
  };

  const updateSelectedListTab = (value) => {
    dispatch(updateSelectedTab(value));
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
        !isSendReminder ? (
          <>
            {!isSearchOpen && (
              <View style={styles.tabcontainer}>
                <TouchableOpacity
                  onPress={() => {
                    updateSelectedListTab(true);
                    setPageNo(1);
                  }}
                  style={[
                    styles.allTab,
                    {
                      backgroundColor: isAllCustomersTab
                        ? '#E85B49'
                        : 'transparent',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.tabText,
                      {
                        color: isAllCustomersTab ? Colors.zonoWhite : '#9295A5',
                      },
                    ]}
                  >
                    All Customers
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    updateSelectedListTab(false);
                    setPageNo(1);
                  }}
                  style={[
                    styles.outstandingTab,
                    {
                      backgroundColor: !isAllCustomersTab
                        ? '#E85B49'
                        : 'transparent',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.tabText,
                      {
                        color: !isAllCustomersTab
                          ? Colors.zonoWhite
                          : '#9295A5',
                      },
                    ]}
                  >
                    Outstanding
                  </Text>
                </TouchableOpacity>
              </View>
            )}
            {!isSearchOpen ? (
              <TouchableOpacity
                onPress={() => setIsSearchOpen(true)}
                style={styles.searchButton}
              >
                <img src={SVGS.SearchIcon} />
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
                  <img src={SVGS.CloseIconSVG} />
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
                screenForFilters={
                  isAllCustomersTab ? 'customers' : 'outstanding customers'
                }
              />
            </View>
            {!isSearchOpen && !isAllCustomersTab && (
              <TouchableOpacity
                style={styles.setReminderStyle}
                onPress={() => {
                  setIsSendReminder(true);
                }}
              >
                <img src={SVGS.CalendarIcon} />
              </TouchableOpacity>
            )}
            {!isSearchOpen && !isAllCustomersTab && (
              <LinearGradient
                colors={['#50C9FF', '#007AB2']}
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
                style={styles.sendSMSStyle}
              >
                <TouchableOpacity
                  style={styles.sendSMS}
                  onPress={() => {
                    setIsSendSMS(true);
                    setIsSendReminder(true);
                  }}
                >
                  <Text style={styles.sendSMSText}>Send SMS</Text>
                </TouchableOpacity>
              </LinearGradient>
            )}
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
                        ? SVGS.LeftArrowCircleIcon
                        : SVGS.LeftArrowCircleIconActive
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
                        ? SVGS.RightArrowCircleIcon
                        : SVGS.RightArrowCircleIconActive
                    }
                  />
                </TouchableOpacity>
              </>
            )}
          </>
        ) : (
          <>
            <LinearGradient
              colors={['#34353E', '#34353E']}
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              style={styles.cancelStyle}
            >
              <TouchableOpacity
                style={styles.cancel}
                onPress={() => {
                  setIsSendReminder(false);
                  setIsSendSMS(false);
                }}
              >
                <Text style={styles.sendSMSText}>Cancel</Text>
              </TouchableOpacity>
            </LinearGradient>
            <LinearGradient
              colors={
                isDisabledNextButton
                  ? ['#34353E', '#34353E']
                  : ['#50C9FF', '#007AB2']
              }
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              style={styles.nextStyle}
            >
              <TouchableOpacity
                disabled={isDisabledNextButton}
                style={styles.next}
                onPress={() => {
                  isSendSMS
                    ? setShowTemplateModal(true)
                    : setShowReminderMethod(true);
                }}
              >
                <Text
                  style={[
                    styles.sendSMSText,
                    { color: isDisabledNextButton ? '#909195' : '#FFFFFF' },
                  ]}
                >
                  Next
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          </>
        )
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
  tabcontainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '40rem',
    width: '200rem',
    padding: 5,
    backgroundColor: '#1A1B23',
    marginRight: '20rem',
  },
  allTab: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '49%',
    borderRadius: 4,
  },
  outstandingTab: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '49%',
    borderRadius: 4,
  },
  tabText: {
    fontSize: '12rem',
    lineHeight: '14rem',
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
  },
  setReminderStyle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '36rem',
    width: '40rem',
    borderRadius: 6,
    marginRight: '10rem',
    marginLeft: '5rem',
    backgroundColor: '#34353E',
  },
  sendSMSStyle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '36rem',
    width: '80rem',
    borderRadius: 6,
    marginRight: '10rem',
    marginLeft: '5rem',
  },
  sendSMS: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
    borderRadius: 6,
  },
  sendSMSText: {
    fontSize: '12rem',
    lineHeight: '14rem',
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
    color: Colors.zonoWhite,
  },
  cancelStyle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '36rem',
    width: '140rem',
    borderRadius: 6,
    marginRight: '10rem',
    marginLeft: '5rem',
  },
  cancel: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
    borderRadius: 6,
  },
  nextStyle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '36rem',
    width: '140rem',
    borderRadius: 6,
    marginRight: '10rem',
    marginLeft: '5rem',
  },
  next: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
    borderRadius: 6,
  },
});

export default Header;
