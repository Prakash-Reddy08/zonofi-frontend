import React, { Suspense, useContext, useState } from 'react';
import { PrincipalHeader, SalesHeader } from '@zonofi/seller-components';
import {
  authenticationTokenOperations,
  dispatch,
  getAppliedFilters,
  getSelectedPrincipal,
  linkedWorkspacesOperations,
  useAppSelector,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import { View } from 'react-native';
import { connect } from 'react-redux';
import {
  LoadingSpinner,
  SharedDataContext,
  SharedDataProvider,
} from '@zonofi/shared';

interface ProductsScreenProps {
  workspaceData: any;
  token: string;
  route: any;
}

const CommerceProducts: React.FC<ProductsScreenProps> = ({
  workspaceData,
  token,
  route,
}) => {
  // const linkTo = useLinkTo();
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  // const [buttonVariant, setButtonVariant] = useState('CreateOrder');
  const linkedWorkspace =
    //@ts-ignore
    linkedWorkspacesOperations.getLinkedWorkspaceById(selectedPrincipal?.id);

  const { sharedContext, setSharedContext } = useContext(SharedDataContext);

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
                    <PrincipalHeader PrincipalTabSearch="" />
                  ) : (
                    <SalesHeader PrincipalTabSearch="" />
                  )}
                </View>

                <Suspense
                  fallback={
                    <View style={{ height: '100vh' }}>
                      <LoadingSpinner size={'large'} />
                    </View>
                  }
                >
                  <View style={{ flex: 1, backgroundColor: '#000000' }}>
                    <CommerceWebApp
                      token={token}
                      sharedContext={sharedContext}
                      // buttonVariant={buttonVariant}
                      clientWorkspaceId={linkedWorkspace?.clientWorkspaceId}
                      transactionType={route?.params?.salesPage ? 'S' : 'P'}
                      inviteId={selectedPrincipal.inviteId}
                      principalId={selectedPrincipal.id}
                      principalWorkspaceId={
                        route?.params?.salesPage
                          ? workspaceData?.id
                          : linkedWorkspace?.principalWorkspaceId
                      }
                      //   orderId={route?.params?.orderId}
                      //   route={
                      //     route?.params?.orderId ? 'order-details' : 'order-list'
                      //   }
                      route={'/products'}
                      // queryParams={
                      //   route?.params?.orderId
                      //     ? `oid=${route?.params?.orderId}`
                      //     : ''
                      // }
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
export default connect(mapStateToProps, null)(CommerceProducts);
