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
    <View style={{ flex: 1, backgroundColor: '#21222B' }}>
      <Suspense
        fallback={
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        }
      >
        <View style={{ flex: 1, backgroundColor: '#21222B' }}>
          <CommerceWebApp
            token={token}
            sharedContext={sharedContext}
            clientWorkspaceId={linkedWorkspace?.clientWorkspaceId}
            transactionType={route?.params?.salesPage ? 'S' : 'P'}
            inviteId={selectedPrincipal.inviteId}
            principalId={selectedPrincipal.id}
            principalWorkspaceId={
              route?.params?.salesPage
                ? workspaceData?.id
                : linkedWorkspace?.principalWorkspaceId
            }
            route={'/products'}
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
export default connect(mapStateToProps, null)(CommerceProducts);
