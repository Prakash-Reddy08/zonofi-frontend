import React, { Suspense, useState } from 'react';
import { PrincipalHeader, SalesHeader } from '@zonofi/seller-components';
import {
  authenticationTokenOperations,
  dispatch,
  getSelectedPrincipal,
  linkedWorkspacesOperations,
  store,
  useAppSelector,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import { View } from 'react-native';
import IframeComm from 'react-iframe-comm';
import { connect } from 'react-redux';
import { envConfig } from '@zonofi/seller-helpers';
import { useLinkTo } from '@react-navigation/native';
import { Text } from 'react-native';


interface OrderScreenProps {
  workspaceData: any;
  token: string;
  route: any;
}

const CommerceOrderAppWebView: React.FC<OrderScreenProps> = ({
  workspaceData,
  token,
  route,
}) => {
  const linkTo = useLinkTo();
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [detailsData, setDetailsData] = useState();
  const commerceAppUrl = envConfig.getConfigValue('COMMERCE_ENDPOINT');
  //const commerceAppUrl = 'http://localhost:4200/';
  const [buttonVariant, setButtonVariant] = useState('CreateOrder');


  const linkedWorkspace =
    //@ts-ignore
    linkedWorkspacesOperations.getLinkedWorkspaceById(selectedPrincipal?.id);

  const onReceiveMessage = (event) => {
    const data = event?.data;
    if (data?.tokenExpired) {
      dispatch(userOperations.logout());
    } else if (data?.orderListScreen) {
      setButtonVariant('CreateOrder');
    } else if (data?.commerceWeb) {
      setButtonVariant(
        ['WaitingForCNF', 'Billed', 'Confirmed'].includes(
          data?.commerceWeb?.data?.status
        ) || data?.commerceWeb?.data?.orderLine?.length === 0
          ? ''
          : 'SubmitOrder'
      );
      setDetailsData(data?.commerceWeb);
    } else if (data?.emptyOrderScreen) {
      setButtonVariant('EmptyOrder');
    } else if (data?.emptyOrderGoBack) {
      setButtonVariant('');
      linkTo('/admin/principal/commerceApp');
    }
  };

  console.log(route, 'route?.params');

  const attributes = {
    src:
      buttonVariant === 'EmptyOrder' || route?.params?.createOrder
        ? `${commerceAppUrl}empty-order?token=${token}&wid=${selectedPrincipal.principalWorkspaceId
        }&cid=${selectedPrincipal.inviteId}&cwid=${linkedWorkspace?.clientWorkspaceId
        }&type=${route?.params?.salesPage ? 'S' : 'P'}`
        : route?.params?.orderId
          ? `${commerceAppUrl}order-details?token=${token}&swid=${linkedWorkspace?.principalWorkspaceId}&cwid=${linkedWorkspace?.clientWorkspaceId}&oid=${route?.params?.orderId}&refid=${selectedPrincipal.referenceNumber}&cid=${selectedPrincipal.inviteId}&pid=${selectedPrincipal.id}`
          : `${commerceAppUrl}?token=${token}&swid=${route?.params?.salesPage
            ? workspaceData?.id
            : linkedWorkspace?.principalWorkspaceId
          }&cwid=${linkedWorkspace?.clientWorkspaceId}&cid=${selectedPrincipal.inviteId
          }&oid=${route?.params?.orderId}&refid=${selectedPrincipal.referenceNumber
          }&pid=${selectedPrincipal.id}&type=${route?.params?.salesPage ? 'S' : 'P'
          }`,
    width: '100%',
    height: '100%',
    frameBorder: 0,
  };
  const storeData = store.getState();

  const CommerceWebApp = React.lazy(() => import('commerce-web-app/Module'));
  const CommerceWebAppOrderDetails = React.lazy(() => import('commerce-web-app/OrderDetails'));


  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        <View style={{ flex: 1 }}>
          <View style={{ flex: 1, flexDirection: 'row' }}>
            <View
              style={{
                flex: 1,
                backgroundColor: '#21222b',
              }}
            >
              <View
                style={{
                  zIndex: 999,
                  height: 73,
                  padding: 5,
                  backgroundColor: '#2D2F39',
                }}
              >
                {!route?.params?.salesPage ? (
                  <PrincipalHeader
                    PrincipalTabSearch=""
                    detailsData={detailsData}
                    setDetailsData={setDetailsData}
                    buttonVariant={buttonVariant}
                    setButtonVariant={setButtonVariant}
                  />
                ) : (
                  <SalesHeader PrincipalTabSearch="" />
                )}
              </View>

              <Suspense fallback={<Text>...LOADING</Text>}>
                <View style={{ flex: 1, backgroundColor: 'red', height: 600 }}>
                  {route?.params?.orderId ?
                    <CommerceWebAppOrderDetails
                      token={token}
                      clientWorkspaceId={linkedWorkspace?.clientWorkspaceId}
                      transactionType={route?.params?.salesPage ? 'S' : 'P'}
                      customerInviteId={selectedPrincipal.inviteId}
                      principalId={selectedPrincipal.id}
                      principalWorkspaceId={linkedWorkspace?.principalWorkspaceId}
                      orderId={route?.params?.orderId}
                    /> : <CommerceWebApp
                      token={token}
                      clientWorkspaceId={linkedWorkspace?.clientWorkspaceId}
                      transactionType={route?.params?.salesPage ? 'S' : 'P'}
                      inviteId={selectedPrincipal.inviteId}
                      principalId={selectedPrincipal.id}
                      principalWorkspaceId={linkedWorkspace?.principalWorkspaceId}
                    />}
                </View>
              </Suspense>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceData = workspacesOperations.getWorkspaceById(
    user?.workspaceId
  );
  const token = authenticationTokenOperations.getAllTokens().token;

  return {
    workspaceData,
    token,
  };
};
export default connect(mapStateToProps, null)(CommerceOrderAppWebView);
