import React, { useEffect } from 'react';
import {
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  upsertChannel,
  useAppSelector,
  useGetWhatsappTemplatesMutation,
} from '@zonofi/seller-rtk-store';
import { AppNavigator } from './navigation/app-navigator';
import './app.scss';
import { ZoeyDrawer } from './screens';

function App(): JSX.Element {
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId = useAppSelector(
    getSelectedPrincipalAccount
  )?.principalWorkspaceId;

  const [getTemplatesAPI] = useGetWhatsappTemplatesMutation();
  useEffect(() => {
    getTemplatesAPI({
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      name: 'custom',
    });
  }, []);

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
      }}
    >
      <AppNavigator />
      <ZoeyDrawer />
    </div>
  );
}

export default App;
