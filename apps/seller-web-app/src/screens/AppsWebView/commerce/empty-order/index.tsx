import React, { Suspense, useState } from 'react';
import { PrincipalHeader, SalesHeader } from '@zonofi/seller-components';
import {
  authenticationTokenOperations,
  getSelectedPrincipal,
  linkedWorkspacesOperations,
  useAppSelector,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import { View } from 'react-native';
import { connect } from 'react-redux';
import { Text } from 'react-native';
import { SharedDataProvider } from '@zonofi/shared';

interface EmptyOrderScreenProps {
  workspaceData: any;
  token: string;
  route: any;
}

const CommerceEmptyOrderAppWebView: React.FC<EmptyOrderScreenProps> = ({
  workspaceData,
  token,
  route,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [detailsData, setDetailsData] = useState();
  // const [buttonVariant, setButtonVariant] = useState('CreatingOrder');

  const linkedWorkspace =
    //@ts-ignore
    linkedWorkspacesOperations.getLinkedWorkspaceById(selectedPrincipal?.id);

  const CommerceWebApp = React.lazy(
    async () => await import('commerce-web-app/Module')
  );

  return (
    <SharedDataProvider>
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
                    height: '7%',
                    padding: 5,
                    backgroundColor: '#2D2F39',
                  }}
                >
                  {!route?.params?.salesPage ? (
                    <PrincipalHeader
                      PrincipalTabSearch=""
                      detailsData={detailsData}
                      setDetailsData={setDetailsData}
                    // buttonVariant={buttonVariant}
                    // setButtonVariant={setButtonVariant}
                    />
                  ) : (
                    <SalesHeader PrincipalTabSearch="" />
                  )}
                </View>

                <Suspense fallback={<Text>...LOADING</Text>}>
                  <View
                    style={{ flex: 1, backgroundColor: 'red', height: 600 }}
                  >
                    <CommerceWebApp
                      token={token}
                      // buttonVariant={buttonVariant}
                      clientWorkspaceId={linkedWorkspace?.clientWorkspaceId}
                      transactionType={route?.params?.salesPage ? 'S' : 'P'}
                      inviteId={selectedPrincipal.inviteId}
                      principalId={selectedPrincipal.id}
                      principalWorkspaceId={
                        linkedWorkspace?.principalWorkspaceId
                      }
                      orderId={route?.params?.orderId}
                      route={'/empty-order'}
                      queryParams={Math.random()}
                    />
                  </View>
                </Suspense>
              </View>
            </View>
          </View>
        </View>
      </View>
    </SharedDataProvider>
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
export default connect(mapStateToProps, null)(CommerceEmptyOrderAppWebView);
