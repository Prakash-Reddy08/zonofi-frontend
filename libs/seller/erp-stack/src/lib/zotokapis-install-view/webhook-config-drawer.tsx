import { Drawer } from '@mui/material';
import { AllInclusiveTable, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './webhook-config-drawer.scss';
import { ZoButton } from '@zonofi/zo-components';
import { useWebhookConfigDrawer } from './use-webhook-config-drawer';
import { WebhookConfigEntityView } from './webhook-config-entity-view';
interface WebhookConfigDrawerProps {
  clientId: string;
  onCloseDrawer: () => void;
}
export const WebhookConfigDrawer: React.FC<WebhookConfigDrawerProps> = ({
  clientId,
  onCloseDrawer,
}) => {
  const { selectedEntity, setSelectedEntity } = useWebhookConfigDrawer({
    clientId,
  });
  return (
    <Drawer
      open={true}
      onClose={onCloseDrawer}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          overflowX: 'hidden',
          display: 'flex',
          flex: '1',
          flexDirection: 'column',
          backgroundColor: '#ECF0F5',
          zIndex: 999999,
        },
      }}
      style={{
        backdropFilter: 'blur(8px)',
      }}
      className="zoapis-webhook-config-drawer"
    >
      <div className="zoapis-webhook-config-drawer-header">
        <span className="zoapis-webhook-config-drawer-header-title primary-font-semibold">
          Webhooks
        </span>
        <img
          src={SHARED_SVGS.CloseIconNew}
          className={`zoapis-webhook-config-drawer-header-close-button`}
          onClick={() => {
            onCloseDrawer();
          }}
          alt=""
        />
      </div>
      <div className="zoapis-webhook-config-drawer-body">
        {!selectedEntity ? <></> : <WebhookConfigEntityView />}
      </div>
      <div className="zoapis-webhook-config-drawer-footer">
        <ZoButton
          label={'Cancel'}
          variant="secondary"
          onClick={() => {
            onCloseDrawer();
          }}
        />
        <ZoButton label={'Update'} onClick={() => {}} />
      </div>
    </Drawer>
  );
};
