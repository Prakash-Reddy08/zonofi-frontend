import React, { useEffect, useState } from 'react';
import {
  FlatList,
  ScrollView,
  Text,
  View,
  Animated,
  TouchableOpacity,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { useIsFocused, useLinkTo } from '@react-navigation/native';
import { connect } from 'react-redux';
import Header from './header';
import { userOperations } from '../../../State/Ducks/User';
import { workspacesOperations } from '../../../State/Ducks/Workspaces';
import ListItem from './ListItem.web';
import { sessionOperations } from '../../../State/Ducks/Session';
import { ledgerOperations } from '../../../State/Ducks/Ledger';
import { dispatch } from '../../../App';
import PrincipalEmptyIcon from '../../../Common/Components/Icons/PrincipalEmptyIcon';
import CustomersEmptyIcon from '../../../Common/Components/Icons/CustomersEmptyIcon';
import LedgerFloatingNav from '../LedgerFloatingNav';

const LedgerPartyList = (props) => {
  const { workspaceData, getLedgerPartyList } = props;
  const theme = useTheme() as any;
  const linkTo = useLinkTo();
  const isFocused = useIsFocused();
  const { colors, fonts, fontSize } = theme;
  const [data, setData] = useState(null);
  const [scrollData, setScrollData] = useState([]);
  const [tabIndex, setTabIndex] = useState(0);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchString, setSearchString] = useState('');
  const [showSearchCount, setShowSearchCount] = useState(false);

  useEffect(() => {
    if (isFocused) {
      buildData();
    }
  }, [isFocused, tabIndex, isSearchOpen, searchString]);

  const buildData = async () => {
    try {
      dispatch(
        sessionOperations.writeSessionData({
          param: 'isLedgerFetching',
          value: true,
        }),
      );
      console.log('workspaceData', workspaceData);
      const payload: any = {
        workspaceId: workspaceData.id,
      };
      setShowSearchCount(false);
      if (searchString.length) {
        setShowSearchCount(true);
        payload.searchKey = searchString;
      }
      const response: any = await getLedgerPartyList(payload);
      console.log('response', response.data);
      setData(response.data);
      tabIndex === 0
        ? setScrollData(response.data?.principals.slice(0, 200))
        : setScrollData(response.data?.clients.slice(0, 200));
      dispatch(
        sessionOperations.writeSessionData({
          param: 'isLedgerFetching',
          value: false,
        }),
      );
    } catch (error) {
      console.log('error');
    }
  };

  const onPressChannel = (id, customerName) => {
    linkTo(`/admin/ledger/ledgerDetails?id=${id}&customerName=${customerName}`);
  };

  const handleLoadMore = (items) => {
    setScrollData(
      scrollData.concat(
        items.slice(scrollData.length, scrollData.length + 200),
      ),
    );
  };

  const renderParties = (sectionName, items) => {
    return (
      <View style={{ flex: 1 }}>
        <View style={{ marginVertical: 25 }}>
          {!showSearchCount ? (
            <>
              <Text
                style={[fonts.semiBold, fontSize.p3, { color: colors.white }]}>
                Select a party
              </Text>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: '#9295a5',
                    textTransform: 'capitalize',
                    lineHeight: 28,
                  },
                ]}>
                View transaction details for individual firms
              </Text>
            </>
          ) : (
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  color: '#9295a5',
                  textTransform: 'capitalize',
                  lineHeight: 28,
                },
              ]}>
              {items.length} result{items.length > 1 && 's'} for the search "
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: '#9295a5',
                    textTransform: 'capitalize',
                    lineHeight: 28,
                    fontStyle: 'italic',
                  },
                ]}>
                {searchString}
              </Text>
              "
            </Text>
          )}
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text
            style={[
              fonts.semiBold,
              fontSize.p0,
              { color: '#9295a5', flex: 0.15, letterSpacing: 1.2 },
            ]}>
            {sectionName}
          </Text>
          <View
            style={[
              styles.dividerLine,
              {
                backgroundColor: colors.headerBgColor,
                flex: 0.85,
              },
            ]}
          />
        </View>
        <FlatList
          data={scrollData}
          renderItem={(item) => (
            <ListItem
              item={item.item}
              onPressChannel={onPressChannel}
              tabIndex={tabIndex}
            />
          )}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            marginVertical: 10,
          }}
          onEndReached={() => handleLoadMore(items)}
        />
      </View>
    );
  };

  const renderPrincipals = () => {
    if (data?.principals.length > 0) {
      return renderParties('PRINCIPALS', data?.principals);
    }
  };

  const renderClients = () => {
    if (data?.clients.length > 0) {
      return renderParties('CLIENTS', data?.clients);
    }
  };

  const resetSearch = () => {
    setSearchString('');
    setIsSearchOpen(false);
  };

  return (
    <View style={{ flex: 1 }}>
      <Header
        isSearchOpen={isSearchOpen}
        setIsSearchOpen={setIsSearchOpen}
        setSearchString={setSearchString}
        searchString={searchString}
        resetSearch={resetSearch}
      />
      <Animated.View
        style={{
          backgroundColor: '#21222b',
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 25,
            marginBottom: 0,
          }}>
          <View style={styles.tabView}>
            <TouchableOpacity
              onPress={() => {
                // setPageNo(1);
                setTabIndex(0);
                setScrollData([]);
              }}>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: tabIndex === 0 ? colors.white : '#676768',
                    textTransform: 'capitalize',
                    paddingBottom: 6,
                  },
                ]}>
                Principal
              </Text>
              {tabIndex === 0 && (
                <View
                  style={{
                    width: '100%',
                    height: 3,
                    backgroundColor: '#e85b49',
                    borderRadius: 3,
                  }}
                />
              )}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                // setPageNo(1);
                setTabIndex(1);
                setScrollData([]);
              }}>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: tabIndex === 1 ? colors.white : '#676768',
                    textTransform: 'capitalize',
                    paddingLeft: 20,
                    paddingBottom: 6,
                  },
                ]}>
                Customer/Clients
              </Text>
              {tabIndex === 1 && (
                <View
                  style={{
                    width: '100%',
                    height: 3,
                    backgroundColor: '#e85b49',
                    borderRadius: 3,
                    marginLeft: 10,
                  }}
                />
              )}
            </TouchableOpacity>
          </View>
        </View>
        <View style={[styles.DividerLine]} />
      </Animated.View>
      {(tabIndex === 1 && data?.clients?.length) ||
      (tabIndex === 0 && data?.principals?.length) ? (
        <View style={styles.container}>
          {tabIndex === 0 ? renderPrincipals() : renderClients()}
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            marginHorizontal: 40,
          }}>
          {tabIndex === 0 ? <PrincipalEmptyIcon /> : <CustomersEmptyIcon />}
          <Text
            style={[
              fonts.regular,
              { color: colors.white, textAlign: 'center', marginTop: '12px' },
            ]}>
            {tabIndex === 0
              ? 'No principals to be displayed'
              : 'No Customers to be displayed'}
          </Text>
        </View>
      )}
      <LedgerFloatingNav isLedger={true} />
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    paddingHorizontal: '20rem',
    height: '83%',
  },
  dividerLine: {
    marginLeft: '8rem',
    height: '1rem',
    // marginTop: '5rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  itemView: {
    alignItems: 'center',
    paddingTop: '15rem',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  imageStyle: {
    width: '54rem',
    height: '54rem',
    borderRadius: '27rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#21222b',
    borderWidth: '5rem',
    backgroundColor: '#9295a5',
    marginRight: '12rem',
  },
  icon: {
    marginRight: '-10rem',
  },
  tabView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '15rem',
  },
  tabDividerLine: {
    marginTop: 15,
    backgroundColor: '#1f2023',
    height: 0.8,
  },
});

const mapStateToProps = () => {
  let user = userOperations.getUser();
  let workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  return {
    workspaceData,
  };
};

const mapDispatchToProps = {
  getLedgerPartyList: ledgerOperations.getLedgerPartyList,
};

export default connect(mapStateToProps, mapDispatchToProps)(LedgerPartyList);
