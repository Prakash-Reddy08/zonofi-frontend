// @ts-nocheck
import React from 'react';
import {
  Animated,
  TouchableOpacity,
  View,
  Text,
  Pressable,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { useTheme } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { connect } from 'react-redux';
import {
  getSelectedPrincipal,
  ledgerOperations,
  linkedWorkspacesOperations,
  useAppSelector,
  userOperations,
  workspacesOperations,
  dispatch,
  updateSelectedPrincipal,
} from '@zonofi/seller-store';
import _ from 'lodash';
import { Colors } from '../Invoices/colors';
import Icon from 'react-native-easy-icon';
import { ProductFilter } from '../Products';
import { GradiantButton } from '../InvoiceFilter';

const SalesHeader = ({
  linkedWorkSpaces,
  disable,
  workspaceData,
  getLedgerPartyList,
  onCreate,
  // isOpen,
  // setIsOpen,
  // editableView,
  // setEditableView,
}) => {
  const theme = useTheme();
  const { fonts, fontSize } = theme;
  const route = useRoute();
  const navigation = useNavigation();
  const backbutton = route?.params?.channels ?? false;
  const orderAppList = ['commerceApp', 'orders', 'orderApp'];
  const ordersApp = orderAppList?.includes(route.name);
  const products = route.name === 'products' || route.name === 'products';
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const navigateTo = (screen, params) => {
    // navigation.reset({
    //   routes: [{ name: 'Sales' }],
    // });
    navigation.navigate(screen, params);
  };

  React.useEffect(() => {
    if (!selectedPrincipal?.id && !_.isEmpty(linkedWorkSpaces)) {
      dispatch(
        updateSelectedPrincipal({
          customerName: linkedWorkSpaces[0].spaceName,
          id: linkedWorkSpaces[0].id,
          inviteId: linkedWorkSpaces[0].inviteId,
          principalWorkspaceId: linkedWorkSpaces[0].principalWorkspaceId,
          spaceName: linkedWorkSpaces[0].spaceName,
          workspaceId: linkedWorkSpaces[0]?.clientWorkspaceId,
        })
      );
    }
    if (
      route?.name === 'order' &&
      workspaceData?.id === '7d31d883-2c7d-4b36-9101-0d74293aa5e3'
    ) {
      dispatch(
        updateSelectedPrincipal({
          id: '',
          customerName: 'All',
          workspaceId: '',
        })
      );
    }

    navigation.reset({
      routes: [{ name: 'Sales' }],
    });
  }, []);

  return (
    <View
      style={[
        styles.mainView,
        {
          height: '100%',
        },
      ]}
    >
      <Animated.View>
        <View style={[styles.animatedMainView]}>
          {backbutton && (
            <Pressable
              onPress={() => navigation.goBack()}
              style={{
                justifyContent: 'center',
              }}
            >
              <Icon
                name="chevron-back"
                color={colors.zonoWhite}
                size={32}
                style={{ alignItems: 'center', justifyContent: 'center' }}
              />
            </Pressable>
          )}
          {disable ? (
            <View style={[styles.tabView, { width: '50rem' }]}>
              <View style={{ marginLeft: '26%' }}>
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    fonts.bold,
                    ordersApp ? styles.selectedTab : styles.tab,
                  ]}
                >
                  Orders
                </Text>
                {ordersApp && (
                  <View
                    style={[
                      styles.selectedTabHighlighter,
                      styles.marginLeftTwenty,
                    ]}
                  />
                )}
              </View>

              <View style={{ marginLeft: '26%' }}>
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    fonts.bold,
                    ordersApp ? styles.selectedTab : styles.tab,
                  ]}
                >
                  Production Orders
                </Text>
                {ordersApp && (
                  <View
                    style={[
                      styles.selectedTabHighlighter,
                      styles.marginLeftTwenty,
                    ]}
                  />
                )}
              </View>
            </View>
          ) : (
            <View style={styles.tabView}>
              <TouchableOpacity
                style={{ marginLeft: '26%' }}
                onPress={() => {
                  navigateTo('commerceApp');
                }}
              >
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    fonts.bold,
                    ordersApp ? styles.selectedTab : styles.tab,
                  ]}
                >
                  Orders
                </Text>
                {ordersApp && (
                  <View
                    style={[
                      styles.selectedTabHighlighter,
                      styles.marginLeftTwenty,
                    ]}
                  />
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={{ marginLeft: '40%' }}
                onPress={() => {
                  navigateTo('products');
                }}
              >
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    fonts.bold,
                    products ? styles.selectedTab : styles.tab,
                  ]}
                >
                  Products
                </Text>
                {products && (
                  <View
                    style={[
                      styles.selectedTabHighlighter,
                      styles.marginLeftTwenty,
                    ]}
                  />
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={{ marginLeft: '40%' }}
                onPress={() => {
                  navigateTo('salesInvoices');
                }}
              >
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    fonts.bold,
                    ['all', 'paid', 'unPaid', 'overDue'].includes(route.name)
                      ? styles.selectedTab
                      : styles.tab,
                  ]}
                >
                  Invoices
                </Text>
                {['all', 'paid', 'unPaid', 'overDue'].includes(route.name) && (
                  <View
                    style={[
                      styles.selectedTabHighlighter,
                      styles.marginLeftTwenty,
                    ]}
                  />
                )}
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Animated.View>

      {products && (
        <View
          style={{
            width: '35%',
            flexDirection: 'row',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        >
          <View style={{ width: '20%' }}>
            <GradiantButton
              colors={['#49CCA0', '#00AA70']}
              text={'Create'}
              // onPress={() => {
              //   setIsOpen
              // }}
              onPress={onCreate}
            />
          </View>

          <View style={{ marginRight: '3%' }}>
            <ProductFilter
              // setSelectedFilters={setSelectedFilters}
              // workspaceID={workspaceId}
              // appliedFilters={appliedFilters}
              screenForFilters={'products'}
            />
          </View>
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  animatedMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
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
    backgroundColor: '#E85B49',
    borderRadius: 3,
  },
  mainView: {
    flexDirection: 'row',
    backgroundColor: '#2D2F39',
    justifyContent: 'space-between',
    alignItems: 'center',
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

const mapStateToProps = ({}, props) => {
  const user = userOperations.getUser();
  const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  const linkedWorkSpaces = linkedWorkspacesOperations
    ?.getAllLinkedWorkspaces()
    ?.filter((item) => {
      if (item?.clientWorkspaceId === workspaceData?.id) {
        return item;
      }
    });
  return {
    workspaceData,
    user,
    linkedWorkSpaces,
  };
};
const mapDispatchToProps = {
  getLedgerPartyList: ledgerOperations.getLedgerPartyList,
};

export default connect(mapStateToProps, mapDispatchToProps)(SalesHeader);
