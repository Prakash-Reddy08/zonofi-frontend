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
import { PrincipalHeader, SalesHeader } from '@zonofi/seller-components';

interface CommerceSchemesProps {
  workspaceData: any;
  token: string;
  route: any;
}

const CommerceSchemes: React.FC<CommerceSchemesProps> = ({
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
    <View style={{ flex: 1, backgroundColor: '#21222B' }}>
      <Suspense
        fallback={
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        }
      >
        <View style={{ backgroundColor: '#2D2F39' }}>
          {route?.params?.salesPage ? <SalesHeader /> : <PrincipalHeader />}
        </View>
        <View style={{ flex: 1, backgroundColor: '#21222B' }}>
          <CommerceWebApp
            token={token}
            clientWorkspaceId={
              route?.params?.salesPage ? '' : linkedWorkspace?.clientWorkspaceId
            }
            transactionType={route?.params?.salesPage ? 'S' : 'P'}
            inviteId={selectedPrincipal.inviteId}
            principalId={selectedPrincipal.id}
            principalWorkspaceId={
              route?.params?.salesPage
                ? workspaceData?.id
                : linkedWorkspace?.principalWorkspaceId
            }
          />
        </View>
      </Suspense>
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
export default connect(mapStateToProps, null)(CommerceSchemes);
