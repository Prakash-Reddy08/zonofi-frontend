import React, { useEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import _ from 'lodash';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  ClaimsAppWebView,
  OrdersAppWebView,
  PartyLedgerDetails,
} from '../../screens';
import { connect } from 'react-redux';
import {
  ChequeBookDetails,
  ChequeBookDetailsWeb,
  PrincipalHeaders,
  SVGS,
} from '@zonofi/seller-components';
import {
  channelsOperations,
  ledgerOperations,
  linkedWorkspacesOperations,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
const Principal = createStackNavigator();

const PrincipalsNavigator = (props) => {
  const { claimId, orderId, linkedWorkSpaces } = props;

  return (
    <Principal.Navigator
      initialRouteName={'ledgerDetails'}
      screenOptions={{
        headerShown: false,
        title: 'Principal',
      }}
    >
      {!_.isEmpty(linkedWorkSpaces) ? (
        <>
          <Principal.Screen
            name="ledgerDetails"
            component={PartyLedgerDetails}
          />
          <Principal.Screen
            name="checkBook"
            component={ChequeBookDetailsWeb}
            initialParams={{
              principal: true,
            }}
          />
          <Principal.Screen
            name="order"
            component={ChequeBookDetails}
            initialParams={{
              appId: 'ORDAPP01',
              id: '',
            }}
          />
          <Principal.Screen
            name="claims"
            component={ChequeBookDetails}
            initialParams={{
              appId: 'CLMAPP01',
              id: '',
            }}
          />
        </>
      ) : (
        <Principal.Screen name="NoPrincipal" component={noState} />
      )}
    </Principal.Navigator>
  );
};

const noState = () => {
  return (
    <LinearGradient
      style={styles.linearGradientStyle}
      colors={['#21222B', '#000000']}
    >
      <View
        style={{
          zIndex: 999,
          height: 73,
          // borderColor:"red",
          // borderWidth:1,
          padding: 5,
          backgroundColor: '#2D2F39',
        }}
      >
        <PrincipalHeaders disable={true} />
      </View>
      <View style={styles.container}>
        <img alt="" src={SVGS.WarningSymbol} height={161} width={168}></img>
        <View
          style={{
            marginTop: '2%',
            alignItems: 'center',
          }}
        >
          <Text style={styles.text}>
            You don't have the principal suppliers connected through Zono supply
            chain network.
          </Text>
          <Text
            style={[
              styles.text,
              {
                fontWeight: '600',
                paddingTop: 10,
              },
            ]}
          >
            Contact your suppliers to bring them on board
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  linearGradientStyle: {
    width: '100%',
    overflow: 'hidden',
    height: '100%',
  },
  container: {
    display: 'flex',
    width: '100%',
    height: '75%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontFamily: 'Fira Sans,Regular',
    fontSize: 14,
  },
});
// @ts-ignore
const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceData = workspacesOperations.getWorkspaceById(
    user.workspaceId,
    undefined
  );
  const channels = channelsOperations.getAllChannels();
  const linkedWorkSpaces = linkedWorkspacesOperations
    ?.getAllLinkedWorkspaces(undefined)
    ?.filter((item) => {
      if (item?.clientWorkspaceId === workspaceData?.id) {
        return item;
      }
      return [];
    });

  console.log(' linkedWorkspacesOperations', linkedWorkSpaces);
  if (channels) {
    const claimId = channels?.filter((el) => el.appId === 'CLMAPP01');
    const orderId = channels?.filter((el) => el.appId === 'ORDAPP01');
    return {
      claimId,
      orderId,
      workspaceData,
      linkedWorkSpaces,
    };
  }
};

const mapDispatchToProps = {
  getLedgerPartyList: ledgerOperations.getLedgerPartyList,
};
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(PrincipalsNavigator);
