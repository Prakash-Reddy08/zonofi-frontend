import React, { Suspense, useContext } from 'react';
import { View } from 'react-native';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import {
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getToken,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useRoute } from '@react-navigation/native';
import _ from 'lodash';
import LinearGradient from 'react-native-linear-gradient';

const CommerceWebApp: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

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
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      style={{ flex: 1 }}
    >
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
    </LinearGradient>
  );
};

export default CommerceWebApp;
