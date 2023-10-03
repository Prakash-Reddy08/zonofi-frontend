import React, { useContext } from 'react';
import { Animated, TouchableOpacity, View, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { Colors } from '../Invoices/colors';
import { useTheme } from 'react-native-paper';
import { ALL_ROUTES, ThemeContext, getZonoMoneyRoute } from '@zonofi/shared';
import { useLocation, useNavigate } from 'react-router-dom';

const ZonoMoneyHeader: React.FC = () => {
  const themeDefault = useTheme() as any;
  const { fonts, fontSize } = themeDefault;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname.split('/');
  const routeName = path[path.length - 1];

  const Tab = ({ path, selected, text }) => (
    <TouchableOpacity
      style={{ marginLeft: '16%' }}
      onPress={() => navigate(path)}
    >
      <Text
        style={[
          fonts.regular,
          fontSize.p1,
          fonts.bold,
          selected
            ? [styles.selectedTab, { color: theme.highlight.text }]
            : styles.tab,
          styles.paddingLeftTwenty,
        ]}
      >
        {text}
      </Text>
      {selected && (
        <View
          style={[styles.selectedTabHighlighter, styles.marginLeftTwenty]}
        />
      )}
    </TouchableOpacity>
  );

  return (
    // <View style={[styles.mainView, { backgroundColor: theme.header.primary }]}>
    //   <Animated.View>
    //     <View style={styles.animatedMainView}>
    //       <View style={styles.tabView}>
    //         <Tab
    //           path={getZonoMoneyRoute(
    //             ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
    //             ALL_ROUTES.DAYBOOK_DETAILS.path
    //           )}
    //           selected={['details', 'collection', 'due', 'deposited'].includes(
    //             routeName
    //           )}
    //           text={'Dashboard'}
    //         />
    //         <Tab
    //           path={getZonoMoneyRoute(
    //             ALL_ROUTES.CUSTOMER_BASE_ROUTE.path,
    //             ALL_ROUTES.CUSTOMER_LIST.path
    //           )}
    //           selected={[
    //             'list',
    //             'profile',
    //             'ledger',
    //             'invoice',
    //             'transaction',
    //             'accountDetails',
    //           ].includes(routeName)}
    //           text={'Customers'}
    //         />
    //         <Tab
    //           path={getZonoMoneyRoute(
    //             ALL_ROUTES.INVOICE_BASE_ROUTE.path,
    //             ALL_ROUTES.ALL_INVOICES.path
    //           )}
    //           selected={['all', 'paid', 'unPaid', 'overDue'].includes(
    //             routeName
    //           )}
    //           text={'Invoices'}
    //         />
    //         <Tab
    //           path={getZonoMoneyRoute(ALL_ROUTES.TRANSACTIONS.path)}
    //           selected={['transactions'].includes(routeName)}
    //           text={'Payments'}
    //         />
    //         <Tab
    //           path={getZonoMoneyRoute(ALL_ROUTES.SETTLEMENTS.path)}
    //           selected={['settlements'].includes(routeName)}
    //           text={'Settlements'}
    //         />
    //         <Tab
    //           path={getZonoMoneyRoute(ALL_ROUTES.RECEIVING_PAYMENTS.path)}
    //           selected={['receivingPayments'].includes(routeName)}
    //           text={'Received'}
    //         />
    //       </View>
    //     </View>
    //   </Animated.View>
    // </View>
    <></>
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
    color: '#E85B49',
    textTransform: 'capitalize',
    paddingBottom: 6,
  },
  selectedTabHighlighter: {
    height: 3,
    backgroundColor: '#F39C26',
    borderRadius: 3,
  },
  mainView: {
    flexDirection: 'row',
    backgroundColor: Colors.zonoPrimaryDark,
    justifyContent: 'space-between',
    alignItems: 'center',
    //height: '8.75%',
    width: '45%',
    borderRadius: '4px',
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

export default ZonoMoneyHeader;
