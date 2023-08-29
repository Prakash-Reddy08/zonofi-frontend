import React, { useContext, useEffect } from 'react';
import { Animated, TouchableOpacity, View, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { Colors } from '../../Invoices/colors';
import { useTheme } from 'react-native-paper';
import LedgerHeader from '../Ledger/headerLedger';
import InvoiceHeader from '../Invoice/headerInvoice';
import {
  ledgerInformation,
  invoiceInformation,
  paymentInformation,
  dispatch,
} from '@zonofi/seller-rtk-store';
import moment from 'moment-timezone';
import TransactionHeader from '../Transaction/headerTransaction';
import { ALL_ROUTES, ThemeContext, getZonoMoneyRoute } from '@zonofi/shared';
import { useLocation, useNavigate } from 'react-router-dom';

const CustomerTabs = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const theme1 = useTheme() as any;
  const { fonts, fontSize } = theme1;
  const {
    onNextPage,
    onPreviousPage,
    lastPage,
    pagination,
    setPagination,
    setSelectedFilter,
    pageNo,
    setPageNo,
    downloadLedgerPdf,
    pdfDownloading,
    searchDocNumber,
    setSearchDocNumber,
    searchPaymentId,
    setSearchPaymentId,
    isSearchOpen,
    setIsSearchOpen,
    totalCount,
    endRecord,
    startRecord,
  } = props;
  const navigate = useNavigate();
  const navigateTo = (screen: string) => {
    navigate(getZonoMoneyRoute(ALL_ROUTES.CUSTOMER_BASE_ROUTE.path, screen));
  };

  const location = useLocation();
  const path = location.pathname.split('/');
  const routeName = path[path.length - 1];

  useEffect(() => {
    routeName === 'ledger' &&
      dispatch(
        ledgerInformation({
          startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
          endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
          type: 'This Month',
          searchKey: '',
        })
      );
    routeName === 'invoice' &&
      dispatch(
        invoiceInformation({
          startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
          endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
          type: 'This Month',
        })
      );
  }, [routeName]);

  return (
    <View style={styles.mainView}>
      <Animated.View>
        <View style={styles.animatedMainView}>
          <View style={styles.tabView}>
            <TouchableOpacity
              style={{ marginLeft: '1%' }}
              onPress={() => {
                navigateTo('profile');
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  fonts.bold,
                  routeName === 'profile'
                    ? [styles.selectedTab, { color: theme.text.primary }]
                    : [styles.tab, { color: theme.header.secondary }],
                  styles.paddingLeftTwenty,
                ]}
              >
                Profile
              </Text>
              {routeName === 'profile' && (
                <View
                  style={[
                    styles.selectedTabHighlighter,
                    styles.marginLeftTwenty,
                  ]}
                />
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={{ marginLeft: '15%' }}
              onPress={() => {
                navigateTo('ledger');
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  fonts.bold,
                  routeName === 'ledger'
                    ? [styles.selectedTab, { color: theme.text.primary }]
                    : [styles.tab, { color: theme.header.secondary }],
                  styles.paddingLeftTwenty,
                ]}
              >
                Ledger
              </Text>
              {routeName === 'ledger' && (
                <View
                  style={[
                    styles.selectedTabHighlighter,
                    styles.marginLeftTwenty,
                  ]}
                />
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={{ marginLeft: '15%' }}
              onPress={() => {
                navigateTo('invoice');
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  fonts.bold,
                  routeName === 'invoice'
                    ? [styles.selectedTab, { color: theme.text.primary }]
                    : [styles.tab, { color: theme.header.secondary }],
                  styles.paddingLeftTwenty,
                ]}
              >
                Invoice
              </Text>
              {routeName === 'invoice' && (
                <View
                  style={[
                    styles.selectedTabHighlighter,
                    styles.marginLeftTwenty,
                  ]}
                />
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={{ marginLeft: '15%' }}
              onPress={() => {
                dispatch(
                  paymentInformation({
                    startDate: moment()
                      .startOf('month')
                      .format('YYYY-MM-DD')
                      .toString(),
                    endDate: moment()
                      .endOf('month')
                      .format('YYYY-MM-DD')
                      .toString(),
                    type: 'This Month',
                  })
                );
                navigateTo('transaction');
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  fonts.bold,
                  routeName === 'transaction'
                    ? [styles.selectedTab, { color: theme.text.primary }]
                    : [styles.tab, { color: theme.header.secondary }],
                  styles.paddingLeftTwenty,
                ]}
              >
                Transaction
              </Text>
              {routeName === 'transaction' && (
                <View
                  style={[
                    styles.selectedTabHighlighter,
                    styles.marginLeftTwenty,
                  ]}
                />
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={{ marginLeft: '15%' }}
              onPress={() => {
                navigateTo('accountDetails');
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  fonts.bold,
                  routeName === 'accountDetails'
                    ? [styles.selectedTab, { color: theme.text.primary }]
                    : [styles.tab, { color: theme.header.secondary }],
                  styles.paddingLeftTwenty,
                ]}
              >
                Account Details
              </Text>
              {routeName === 'accountDetails' && (
                <View
                  style={[
                    styles.selectedTabHighlighter,
                    styles.marginLeftTwenty,
                  ]}
                />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
      {routeName === 'ledger' && (
        <LedgerHeader
          onNextPage={onNextPage}
          onPreviousPage={onPreviousPage}
          pagination={pagination}
          lastPage={lastPage}
          downloadLedgerPdf={downloadLedgerPdf}
          pdfDownloading={pdfDownloading}
          setSelectedFilter={setSelectedFilter}
          setPagination={setPagination}
        />
      )}
      {routeName === 'invoice' && (
        <InvoiceHeader
          onNextPage={onNextPage}
          onPreviousPage={onPreviousPage}
          lastPage={lastPage}
          pageNo={pageNo}
          setPageNo={setPageNo}
          searchDocNumber={searchDocNumber}
          setSearchDocNumber={setSearchDocNumber}
          isSearchOpen={isSearchOpen}
          setIsSearchOpen={setIsSearchOpen}
          totalCount={totalCount}
          endRecord={endRecord}
          startRecord={startRecord}
        />
      )}
      {routeName === 'transaction' && (
        <TransactionHeader
          onNextPage={onNextPage}
          onPreviousPage={onPreviousPage}
          lastPage={lastPage}
          pageNo={pageNo}
          setPageNo={setPageNo}
          searchPaymentId={searchPaymentId}
          setSearchPaymentId={setSearchPaymentId}
          isSearchOpen={isSearchOpen}
          setIsSearchOpen={setIsSearchOpen}
          totalCount={totalCount}
          endRecord={endRecord}
          startRecord={startRecord}
        />
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  animatedMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    height: '10%',
  },
  tabView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '15rem',
  },
  tab: {
    color: '#909195',
    textTransform: 'capitalize',
    paddingBottom: 6,
  },
  selectedTab: {
    color: '#FFFFFF',
    textTransform: 'capitalize',
    paddingBottom: 6,
  },
  selectedTabHighlighter: {
    height: 3,
    backgroundColor: '#E85B49',
    borderRadius: 3,
  },
  mainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    //height: '8.75%',
    width: '100%',
  },
  leftView: { flexDirection: 'row', padding: 20, alignItems: 'center' },
  headerLeftText: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.55),
    color: Colors.zonoWhite,
    marginLeft: 15,
  },
  rightView: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '35%',
  },
  rightViewMarginRightDateRange: {
    marginRight: '3%',
  },
  rightViewMarginRight: {
    marginRight: '-1%',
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
  dateRangePickerView: {
    height: '56%',
  },
  dateRangePickerViewDateRange: {
    width: '58%',
  },
  dateRangePickerViewDateOther: {
    width: '30%',
  },
  recordPaymentPresseble: {
    width: '35%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: '1%',
  },
  recordPaymentLinearGradient: {
    marginLeft: '2%',
    width: '100%',
    borderRadius: 6,
    justifyContent: 'center',
    height: '55%',
    alignItems: 'center',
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
  buttonStyle: {
    borderRadius: '6rem',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
  recordPaymentText: {
    fontSize: RFPercentage(1),
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  moreVertIcon: {
    width: '10%',
    height: '55%',
    marginLeft: '0.5rem',
    marginRight: '1.2rem',
  },
  moreOptionsView: {
    flex: 1,
    flexDirection: 'column',
    height: 120,
    width: 190,
    backgroundColor: Colors.zonoMidnightSkyBackground,
    padding: 12,
    borderRadius: 10,
  },
  moreOptionLabel: {
    fontFamily: 'Fira Sans',
    fontSize: 10,
    color: Colors.zonoDarkGrey,
    marginBottom: 15,
  },
  moreOptionTouchable: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  moreOptionText: {
    fontFamily: 'Fira Sans',
    fontSize: 14,
    color: Colors.zonoWhite,
  },
  searchBarView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: '19%',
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
});

export default CustomerTabs;
