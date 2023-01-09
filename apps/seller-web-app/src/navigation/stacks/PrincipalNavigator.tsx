import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import _ from 'lodash';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  ClaimsAppWebView,
  CommerceOrderAppWebView,
  CommercePromotions,
  OrdersAppWebView,
  PartyLedgerDetails,
  PrincipalSelectionLayout,
} from '../../screens';
import { connect } from 'react-redux';
import {
  ChequeBookDetailsWeb,
  PrincipalHeader,
  SVGS,
} from '@zonofi/seller-components';
import {
  channelsOperations,
  getSelectedPrincipal,
  ledgerOperations,
  linkedWorkspacesOperations,
  useAppSelector,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import { envConfig } from '@zonofi/seller-helpers';
const Principal = createStackNavigator();

const PrincipalsNavigator = (props) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);

  const jnjPrincipalWorkspaceIds: string[] = envConfig
    .getConfigValue('JNJ_PRINCIPAL_IDs')
    ?.split(',');
  const isJhonsonAndJhonson = jnjPrincipalWorkspaceIds.includes(
    selectedPrincipal?.id
  );

  const isGodrejPrincipal =
    selectedPrincipal?.id === '38336138-8517-43e8-a5bb-8074652d2421';

  const { claimId, orderId, linkedWorkSpaces, workspaceData } = props;

  return (
    <Principal.Navigator
      initialRouteName={isGodrejPrincipal ? 'selectPrincipal' : 'ledgerDetails'}
      screenOptions={{
        headerShown: false,
        title: 'Principal',
      }}
    >
      {!_.isEmpty(linkedWorkSpaces) ||
      workspaceData?.id === '7d31d883-2c7d-4b36-9101-0d74293aa5e3' ? (
        <>
          {isGodrejPrincipal && (
            <Principal.Screen
              name="selectPrincipal"
              component={PrincipalSelectionLayout}
            />
          )}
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
          {!isGodrejPrincipal ? (
            <Principal.Screen
              name="order"
              component={OrdersAppWebView}
              initialParams={{
                appId: 'ORDAPP01',
                id: orderId[0]?.id,
              }}
            />
          ) : (
            <Principal.Screen
              name="commerceApp"
              component={CommerceOrderAppWebView}
              initialParams={{
                appId: 'ORDAPP01',
                id: orderId[0]?.id,
              }}
            />
          )}
          <Principal.Screen
            name="claims"
            component={ClaimsAppWebView}
            initialParams={{
              appId: 'CLMAPP01',
              id: claimId[0]?.id,
            }}
          />
          <Principal.Screen
            name="promotions"
            component={CommercePromotions}
            initialParams={{}}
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
        style={[
          styles.container,
          {
            height: '6.6%',
          },
        ]}
      >
        <PrincipalHeader disable={true} />
      </View>
      <View
        style={{
          display: 'flex',
          width: '100%',
          height: '75%',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img src={SVGS.NoPrincipalData} height={161} width={168}></img>
        <View
          style={{
            marginTop: '2%',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              color: 'white',
            }}
          >
            You don't have the principal suppliers connected through Zono supply
            chain network.
          </Text>
          <Text
            style={[
              styles.text,
              {
                fontWeight: '600',
                paddingTop: 10,
                color: 'white',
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
    color: 'white',
    fontFamily: 'Fira Sans,Regular',
    fontSize: 14,
  },
});
// @ts-ignore
const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  const channels = channelsOperations.getAllChannels();
  const linkedWorkSpaces = linkedWorkspacesOperations
    //@ts-ignore
    ?.getAllLinkedWorkspaces()
    //@ts-ignore
    ?.filter((item) => {
      if (item?.clientWorkspaceId === workspaceData?.id) {
        return item;
      }
    });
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
