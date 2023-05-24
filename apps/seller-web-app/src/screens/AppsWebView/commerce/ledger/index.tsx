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

const CommerceLedger: React.FC = () => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceData = useAppSelector(getWorkspace);
  const token = useAppSelector(getToken);
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const route = useRoute();

  const CommerceWebApp = React.lazy(
    async () => await import('commerce-web-app/Module')
  );

  console.log(selectedPrincipal, 'selectedPrincipal');
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        <View style={{ flex: 1 }}>
          <View style={{ flex: 1, flexDirection: 'row' }}>
            <View
              style={{
                flex: 1,
                // backgroundColor: '#21222b',
              }}
            >
              <Suspense
                fallback={
                  <View style={{ height: '100vh' }}>
                    <LoadingSpinner size={'large'} />
                  </View>
                }
              >
                <View
                  style={{
                    flex: 1,
                    // backgroundColor: '#000000',
                    height: 600,
                  }}
                >
                  <CommerceWebApp
                    token={token}
                    clientWorkspaceId={linkedWorkspace?.clientWorkspaceId}
                    //@ts-ignore
                    transactionType={route?.params?.salesPage ? 'S' : 'P'}
                    inviteId={selectedPrincipal?.inviteId}
                    principalId={selectedPrincipal?.id}
                    principalWorkspaceId={
                      //@ts-ignore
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

export default CommerceLedger;
