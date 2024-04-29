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
import LinearGradient from 'react-native-linear-gradient';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

const SuperAdminWebApp: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceData = useAppSelector(getWorkspace);
  const token = useAppSelector(getToken);
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const loggedInUserType = useGetLoggedInUserType();

  const SuperAdminWebApp = React.lazy(
    async () => await import('super-admin-web-app/Module')
  );

  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      style={{ flex: 1 }}
    >
      <Suspense
        fallback={
          <View
            // @ts-ignore
            style={{ height: '100vh' }}
          >
            <LoadingSpinner size={'large'} />
          </View>
        }
      >
        <SuperAdminWebApp
          token={token}
          clientWorkspaceId={linkedWorkspace?.clientWorkspaceId}
          transactionType={loggedInUserType === 'principal' ? 'S' : 'P'}
          inviteId={selectedPrincipal?.inviteId}
          principalId={selectedPrincipal?.id}
          principalWorkspaceId={
            ['principal', 'cfa'].includes(loggedInUserType)
              ? workspaceData?.id
              : linkedWorkspace?.principalWorkspaceId
          }
          isCfa={loggedInUserType === 'cfa'}
          spaceName={linkedWorkspace?.spaceName}
        />
      </Suspense>
    </LinearGradient>
  );
};

export default SuperAdminWebApp;
