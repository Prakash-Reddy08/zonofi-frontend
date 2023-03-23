import React, { Suspense } from 'react';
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
import { LoadingSpinner } from '@zonofi/shared';

interface CreateSchemeScreenProps {
  workspaceData: any;
  token: string;
  route: any;
}

const CommerceCreateScheme: React.FC<CreateSchemeScreenProps> = ({
  workspaceData,
  token,
  route,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);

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
              <Suspense
                fallback={
                  <View style={{ height: '100vh' }}>
                    <LoadingSpinner size={'large'} />
                  </View>
                }
              >
                <View style={{ flex: 1, backgroundColor: 'red', height: 600 }}>
                  <CommerceWebApp
                    token={token}
                    clientWorkspaceId={
                      route?.params?.salesPage
                        ? ''
                        : linkedWorkspace?.clientWorkspaceId
                    }
                    transactionType={route?.params?.salesPage ? 'S' : 'P'}
                    inviteId={selectedPrincipal?.inviteId}
                    principalId={selectedPrincipal?.id}
                    principalWorkspaceId={
                      route?.params?.salesPage
                        ? workspaceData?.id
                        : linkedWorkspace?.principalWorkspaceId
                    }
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
export default connect(mapStateToProps, null)(CommerceCreateScheme);
