import { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { useIsFocused, useLinkTo } from '@react-navigation/native';
import { connect } from 'react-redux';
import Header from './header';

// removed seller store

// import {
//   userOperations,
//   workspacesOperations,
//   sessionOperations,
//   dispatch,
// } from '@zonofi/seller-store';
import { Api } from '@zonofi/seller-helpers';
import ListItem from './ListItem';
import LedgerFloatingNav from '../LedgerFloatingNav';

const LedgerPartyList = (props) => {
  const { workspaceData } = props;
  const theme = useTheme() as any;
  const linkTo = useLinkTo();
  const isFocused = useIsFocused();
  const { colors, fonts, fontSize } = theme;
  const [data, setData] = useState(null);

  useEffect(() => {
    if (isFocused) {
      buildData();
    }
  }, [isFocused]);

  const buildData = async () => {
    // try {
    //   dispatch(
    //     sessionOperations.writeSessionData({
    //       param: 'isLedgerFetching',
    //       value: true,
    //     })
    //   );
    //   const response: any = await Api.get(`ledgers/party/${workspaceData.id}`);
    //   setData(response.data);
    //   dispatch(
    //     sessionOperations.writeSessionData({
    //       param: 'isLedgerFetching',
    //       value: false,
    //     })
    //   );
    // } catch (error) {
    //   console.log('error');
    // }
  };

  const onPressChannel = (id) => {
    linkTo(`/admin/ledger/ledgerDetails?id=${id}`);
  };

  const renderPrincipals = () => {
    if (data?.principals.length > 0) {
      return (
        <View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                { color: '#9295a5', flex: 0.35, letterSpacing: 1.2 },
              ]}
            >
              PRINCIPALS
            </Text>
            <View
              style={[
                styles.dividerLine,
                {
                  backgroundColor: colors.headerBgColor,
                  flex: 0.65,
                },
              ]}
            />
          </View>
          {data?.principals.map((principal, index) => {
            return (
              <ListItem
                key={index}
                item={principal}
                onPressChannel={onPressChannel}
                id={principal?.id}
              />
            );
          })}
        </View>
      );
    }
    return null;
  };

  const renderClients = () => {
    if (data?.clients.length > 0) {
      return (
        <View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                { color: '#9295a5', flex: 0.35, letterSpacing: 1.2 },
              ]}
            >
              CLIENTS
            </Text>
            <View
              style={[
                styles.dividerLine,
                {
                  backgroundColor: colors.headerBgColor,
                  flex: 0.65,
                },
              ]}
            />
          </View>
          {data?.clients.map((client, index) => {
            return (
              <ListItem
                key={index}
                item={client}
                onPressChannel={onPressChannel}
                id={client?.id}
              />
            );
          })}
        </View>
      );
    }
    return null;
  };

  return (
    <View style={{ flex: 1 }}>
      <Header />
      {data?.clients?.length || data?.principals?.length ? (
        <View style={styles.container}>
          <View style={{ marginVertical: 20 }}>
            <Text
              style={[fonts.semiBold, fontSize.p3, { color: colors.white }]}
            >
              Select a party
            </Text>
            <Text style={[fonts.regular, fontSize.p1, { color: '#9295a5' }]}>
              View transaction details for individual firms
            </Text>
          </View>
          <ScrollView>
            {renderPrincipals()}
            {renderClients()}
          </ScrollView>
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            marginHorizontal: 40,
          }}
        >
          <Text
            style={[
              fonts.regular,
              { color: colors.white, textAlign: 'center' },
            ]}
          >
            There are no ledgers available at the moment{' '}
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
});

const mapStateToProps = () => {
  // let user = userOperations.getUser();
  // //@ts-ignore
  // let workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  // return {
  //   workspaceData,
  // };
};

export default connect(mapStateToProps)(LedgerPartyList);
