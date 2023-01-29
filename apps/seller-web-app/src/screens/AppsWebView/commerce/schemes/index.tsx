import React, { Suspense } from 'react';
import { PrincipalHeader } from '@zonofi/seller-components';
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
import { DataProvider } from '@zonofi/shared/data-context';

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
  // const [buttonVariant, setButtonVariant] = useState('CreateScheme');

  const linkedWorkspace =
    //@ts-ignore
    linkedWorkspacesOperations.getLinkedWorkspaceById(selectedPrincipal?.id);

  const CommerceWebApp = React.lazy(
    async () => await import('commerce-web-app/Module')
  );

  return (
    <DataProvider>
      <View style={{ flex: 1, backgroundColor: '#21222B' }}>
        <View
          style={{
            // zIndex: 999,
            height: '7%',
            padding: 5,
            backgroundColor: '#2D2F39',
          }}
        >
          <PrincipalHeader
            PrincipalTabSearch=""
            // buttonVariant={buttonVariant}
            // setButtonVariant={setButtonVariant}
          />
        </View>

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
              route={'/schemes'}
              queryParams={''}
            />
          </View>
        </Suspense>
      </View>
    </DataProvider>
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
