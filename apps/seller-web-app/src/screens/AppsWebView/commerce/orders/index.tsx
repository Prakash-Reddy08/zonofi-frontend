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
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [detailsData, setDetailsData] = useState();

  const [buttonVariant, setButtonVariant] = useState('CreateOrder');
  const [ff, setFF] = useState('');

  React.useEffect(() => {
    console.log(ff, 'bbbbb')
  }, [ff])


  const linkedWorkspace =
    //@ts-ignore
    linkedWorkspacesOperations.getLinkedWorkspaceById(selectedPrincipal?.id);

  const CommerceWebApp = React.lazy(
    async () => await import('commerce-web-app/Module')
  );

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
                <View style={{ flex: 1, backgroundColor: '#000000' }}>
                  <CommerceWebApp
                    token={token}
                    buttonVariant={buttonVariant}
                    clientWorkspaceId={linkedWorkspace?.clientWorkspaceId}
                    transactionType={route?.params?.salesPage ? 'S' : 'P'}
                    inviteId={selectedPrincipal.inviteId}
                    principalId={selectedPrincipal.id}
                    principalWorkspaceId={route?.params?.salesPage ? workspaceData?.id
                      : linkedWorkspace?.principalWorkspaceId}
                    orderId={route?.params?.orderId}
                    route={
                      route?.params?.orderId
                        ? 'order-details'
                        : ''
                    }
                    queryParams={
                      route?.params?.orderId
                        ? `oid=${route?.params?.orderId}`
                        : ''
                    }
                    setButtonVariant={setFF}

                  />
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
