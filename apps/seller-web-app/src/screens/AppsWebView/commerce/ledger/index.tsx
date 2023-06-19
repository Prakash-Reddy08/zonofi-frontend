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

const CommerceLedger: React.FC = () => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceData = useAppSelector(getWorkspace);
  const token = useAppSelector(getToken);
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const route = useRoute() as any;

  const CommerceWebApp = React.lazy(
    async () => await import('commerce-web-app/Module')
  );

  console.log(selectedPrincipal, 'selectedPrincipal');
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
        //@ts-ignore
        transactionType={route?.params?.salesPage ? 'S' : 'P'}
        inviteId={selectedPrincipal?.inviteId}
        principalId={selectedPrincipal?.id}
        principalWorkspaceId={
          !_.isUndefined(route?.params?.salesPage)
            ? route?.params?.salesPage
              ? workspaceData?.id
              : linkedWorkspace?.principalWorkspaceId
            : workspaceData?.id
        }
      />
    </Suspense>
  );
};

export default CommerceLedger;
