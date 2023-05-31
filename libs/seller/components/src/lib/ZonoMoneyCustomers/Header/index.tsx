import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Colors } from '../colors';
import { useTheme } from 'react-native-paper';
import { SVGS } from '../../Assets';
import { ArrowBack, FilterIcon } from '../../Icons';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {
  ArithmeticOperatorInputOptions,
  dispatch,
  ListInputItemOptions,
  StringInputItemOptions,
  updateCustomerSelectedTab,
} from '@zonofi/seller-rtk-store';

import { SmartFilter } from '@zonofi/seller-utilities';
import { ThemeContext } from '@zonofi/shared';

const Header = (props) => {
  const {
    onNextPage,
    onPreviousPage,
    startRecord,
    endRecord,
    totalRecords,
    lastPage,
    pageNo,
    screenName,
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
  const [isCustomerListPage, setIsCustomerListPage] = useState(
    screenName === 'list'
  );
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const theme1 = useTheme() as any;
  const { fontSize } = theme1;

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
    dispatch(updateCustomerSelectedTab(value));
  };

  const getPagination = () => {
    return (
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
            alt=""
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
            alt=""
          />
        </TouchableOpacity>
      </>
    );
  };

  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        backgroundColor: theme.header.primary,
        zIndex: -1,
        justifyContent: isCustomerListPage ? 'flex-end' : 'flex-start',
        alignItems: 'center',
        width: isCustomerListPage ? '35%' : '100%',
        borderRadius:4,
      }}
    >
      {isCustomerListPage ? (
        !isSendReminder ? (
          <>
            <View
              style={[
                styles.tabcontainer,
                {
                  backgroundColor: theme.principalCard.background,
                },
              ]}
            >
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
                      color: !isAllCustomersTab ? Colors.zonoWhite : '#9295A5',
                    },
                  ]}
                >
                  Outstanding
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={{
                padding: 10,
              }}
            >
              {!isAllCustomersTab ? (
                <View style={{ flexDirection: 'row' }}>
                  <SmartFilter
                    listInputItemOptions={[
                      ListInputItemOptions.customers,
                      ListInputItemOptions.routes,
                    ]}
                    stringInputItemOptions={[
                      StringInputItemOptions.customerCode,
                      StringInputItemOptions.mobileNumber,
                    ]}
                    arithmeticInputItemOptions={[
                      ArithmeticOperatorInputOptions.outstandingPayment,
                    ]}
                    icon={<FilterIcon />}
                  />
                  <TouchableOpacity
                    style={[
                      styles.setReminderStyle,
                      {
                        backgroundColor: theme.datepicker.background,
                      },
                    ]}
                    onPress={() => {
                      setIsSendReminder(true);
                    }}
                  >
                    <img src={SVGS.CalendarIcon} alt="" />
                  </TouchableOpacity>
                  <LinearGradient
                    colors={Object.values(theme.gradientFilter)}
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
                </View>
              ) : (
                <SmartFilter
                  listInputItemOptions={[
                    ListInputItemOptions.customers,
                    ListInputItemOptions.routes,
                  ]}
                  stringInputItemOptions={[
                    StringInputItemOptions.customerCode,
                    StringInputItemOptions.mobileNumber,
                  ]}
                  icon={<FilterIcon />}
                />
              )}
            </View>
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
            {/* {getPagination()} */}
          </>
        )
      ) : (
        <View style={styles.titleContainer}>
          <TouchableOpacity
            onPress={() => {
              customerNavigation();
            }}
          >
            <ArrowBack color={theme.text.primary} />
          </TouchableOpacity>
          <Text style={[styles.headerText, { color: theme.text.primary }]}>
            Customer Details
          </Text>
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
    marginRight: '5rem',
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
