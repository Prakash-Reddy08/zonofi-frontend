import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SectionList,
} from 'react-native';
//todo
import Modal from 'react-native-modal';
import moment from 'moment';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from 'react-native-paper';
//todo
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { connect } from 'react-redux';
//todo
import _groupBy from 'lodash/groupBy';
import _orderBy from 'lodash/orderBy';

// removed seller store

// import {
//   ledgerOperations,
//   userOperations,
//   workspacesOperations,
//   linkedWorkspacesOperations,
// } from '@zonofi/seller-store';
import LedgerDetailsListView from '../PartyLedgerDetails/LedgerDetailsListView';
import Header from '../PartyLedgerDetails/header.native';
import TransactionDetailsItem from '../PartyLedgerDetails/TransactionDetailsItem';

const LedgerScreen = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  // const {
  //   getLedgerTransactionSearch,
  //   workspaceData,
  //   ledgerItems,
  //   linkedWorkSpaceData,
  // } = props;
  const [showExpandView, setShowExpandView] = useState(false);
  const [clearingTransactionItem, setClearingTransactionItem] = useState(null);
  const [clearTransactionData, setTransactionData] = useState([]);
  const [searchText, setSearchText] = useState(
    props.route?.params?.searchText ?? ''
  );
  const [stopFetching, setStopFetching] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [pageNo, setPageNo] = useState(1);

  useEffect(() => {
    onSearch();
  }, [searchText]);

  const onSearch = async () => {
    // const response = await getLedgerTransactionSearch({
    //   workspaceId: workspaceData.id,
    //   searchKey: searchText,
    //   pageNo: 1,
    //   pageSize: 10,
    // });
    // if (response.length) {
    //   setStopFetching(true);
    // } else {
    //   setStopFetching(false);
    // }
    // setIsLoading(false);
  };

  const onChangeText = (text) => {
    setSearchText(text);
  };

  const onOpenExpandView = (item) => {
    setClearingTransactionItem(item);
    const descLedgerItems = _orderBy(
      item?.clearingTransactions,
      ['postingDate'],
      ['desc']
    );
    const groupedLedgerItems = _groupBy(descLedgerItems, (i) => {
      return moment(i.postingDate).format('MMMM Do YYYY');
    });
    let data = [];
    Object.entries(groupedLedgerItems).map(([key, value]) => {
      data.push({ title: key, data: value });
    });
    setTransactionData(data);
    // setIsSearchOpen(false);
    setShowExpandView(true);
  };

  const onPagination = async () => {
    // if (stopFetching) {
    //   setIsLoading(true);
    //   const response = await getLedgerTransactionSearch({
    //     workspaceId: workspaceData.id,
    //     searchKey: searchText,
    //     pageNo: pageNo + 1,
    //     pageSize: 10,
    //   });
    //   setPageNo(pageNo + 1);
    //   if (response.length) {
    //     setStopFetching(true);
    //   } else {
    //     setStopFetching(false);
    //   }
    //   setIsLoading(false);
    // }
  };

  const renderHeaderItem = () => {
    return (
      <View
        style={{
          backgroundColor: '#020203',
          height: 65,
        }}
      >
        <View
          style={{
            backgroundColor: '#1f2023',
            width: '100%',
            height: 0.8,
            marginVertical: 15,
          }}
        />
        <View style={{ flexDirection: 'row' }}>
          <View style={{ width: '46%' }}>
            <Text
              style={[
                fontSize.p0,
                fonts.regular,
                { color: '#a1a3b4', marginLeft: 15 },
              ]}
            >
              Transaction Details
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              width: '54%',
              // justifyContent: 'space-around',
            }}
          >
            <View style={{ flex: 0.5 }}>
              <Text
                style={[
                  fontSize.p0,
                  fonts.regular,
                  { color: '#a1a3b4', paddingLeft: 3 },
                ]}
              >
                Credited
              </Text>
            </View>
            <View style={{ flex: 0.5 }}>
              <Text
                style={[
                  fontSize.p0,
                  fonts.regular,
                  { color: '#a1a3b4', marginLeft: -6 },
                ]}
              >
                Debited
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.headerView}>
        <View
          style={{
            marginHorizontal: 12,
            marginVertical: 15,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
          }}
        >
          <View style={styles.inputView}>
            <TextInput
              value={searchText}
              onChangeText={onChangeText}
              placeholder="Search a ledger"
              placeholderTextColor="#9295a5"
              autoFocus
              style={[
                fontSize.p1,
                fonts.regular,
                { color: colors.white, width: '94%', paddingVertical: 0 },
              ]}
            />
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Icon type="material" name="close" size={26} color="#9295a5" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={() => props.navigation.goBack()}>
            <Text
              style={[
                fonts.semiBold,
                fontSize.p0,
                { color: '#a1a3b4', letterSpacing: 1.2 },
              ]}
            >
              CANCEL
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {/* {ledgerItems.length ? (
        <LedgerDetailsListView
          ledgerItems={ledgerItems}
          onPagination={onPagination}
          onOpenExpandView={onOpenExpandView}
          isLoading={isLoading}
        />
      ) : (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            marginHorizontal: 40,
          }}
        >
          <Text
            style={[
              fonts.regular,
              { color: colors.white, textAlign: 'center' },
            ]}
          >
            There are no transactions found for the search keyword
          </Text>
        </View>
      )} */}
      {showExpandView && (
        <Modal
          isVisible={showExpandView}
          onBackButtonPress={() => setShowExpandView(false)}
          onBackdropPress={() => setShowExpandView(false)}
          onSwipeComplete={() => setShowExpandView(false)}
          animationIn="slideInDown"
          // swipeDirection="left"
          // swipeThreshold={50}
          // onSwipeCancel={() => this.handleCropModal(false)}
          useNativeDriver={false}
          hideModalContentWhileAnimating
          style={{
            margin: 0,
          }}
        >
          {/* <Header
            linkedWorkSpaceData={linkedWorkSpaceData}
            goBack={() => {
              if (showExpandView) {
                setShowExpandView(false);
              } else {
                props.navigation.goBack();
              }
            }}
            isSearchView={true}
            showExpandView={showExpandView}
            onCloseExpandView={() => setShowExpandView(false)}
          /> */}
          <LinearGradient
            colors={['#21222b', '#000000']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 1.0, x: 0.0 }}
            style={{ flex: 1 }}
          >
            <View>
              {renderHeaderItem()}
              <TransactionDetailsItem
                item={clearingTransactionItem}
                isClearingTransactionHeader={true}
              />
            </View>
            <SectionList
              sections={clearTransactionData}
              keyExtractor={(item, index) => item + index}
              renderSectionHeader={({ section: { title } }) => (
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p0,
                    { color: colors.white, paddingTop: 8, paddingLeft: 50 },
                  ]}
                >
                  {title}
                </Text>
              )}
              renderItem={({ item }) => (
                <TransactionDetailsItem
                  item={item}
                  isClearingTransaction={true}
                  showExpandView={showExpandView}
                />
              )}
            />
          </LinearGradient>
        </Modal>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  headerView: {
    backgroundColor: '#020203',
  },
  inputView: {
    width: '80%',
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

const mapStateToProps = ({}, props) => {
  // let id = props.route?.params?.id ?? '';
  // let user = userOperations.getUser();
  // //@ts-ignore
  // let workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  // let ledgerItems = ledgerOperations.getLedgerItemsGroupBy({});
  // let linkedWorkSpaceData =
  //   //@ts-ignore
  //   linkedWorkspacesOperations.getLinkedWorkspaceById(id);
  // return {
  //   workspaceData,
  //   ledgerItems,
  //   linkedWorkSpaceData,
  // };
};

const mapDispatchToProps = {
  // getLedgerTransactionSearch: ledgerOperations.getLedgerTransactionSearch,
};

export default connect(mapStateToProps, mapDispatchToProps)(LedgerScreen);
