import React, { useEffect, useMemo } from 'react';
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

  const targetWorkspaceId = useMemo(
    () => sellerWorkspaceId || workspaceId,
    [sellerWorkspaceId, workspaceId]
  );

  useEffect(() => {
    if (targetWorkspaceId) {
      getTemplatesAPI({
        sellerWorkspaceId: targetWorkspaceId,
        name: 'custom',
      });
    }
    console.log('App component is mounting 1');
    return () => {
      console.log('App component is unmounting -1');
    };
  }, [targetWorkspaceId, getTemplatesAPI]);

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
