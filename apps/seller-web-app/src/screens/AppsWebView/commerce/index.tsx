import React, { Suspense } from 'react';
import { View } from 'react-native';
import { LoadingSpinner } from '@zonofi/shared';
import {
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getToken,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useRoute } from '@react-navigation/native';
import _ from 'lodash';

const CommerceWebApp: React.FC = () => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceData = useAppSelector(getWorkspace);
  const token = useAppSelector(getToken);
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const route = useRoute() as any;
  // const isCfa = useAppSelector(getUserData).userType === 'CFA'
  const isCfa = true;

  const CommerceWebApp = React.lazy(
    async () => await import('commerce-web-app/Module')
  );

  return (
    <Suspense
      fallback={
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      }
    >
      <CommerceWebApp
        token={token}
        clientWorkspaceId={linkedWorkspace?.clientWorkspaceId}
        transactionType={route?.params?.salesPage ? 'S' : 'P'}
        inviteId={selectedPrincipal?.inviteId}
        principalId={selectedPrincipal?.id}
        principalWorkspaceId={
          isCfa || route?.params?.salesPage
            ? workspaceData?.id
            : linkedWorkspace?.principalWorkspaceId
        }
        isCfa={isCfa}
      />
    </Suspense>
  );
};

export default CommerceWebApp;
