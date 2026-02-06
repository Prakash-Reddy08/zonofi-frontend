import { Drawer } from '@mui/material';
import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import React from 'react';
import './webhook-config-drawer.scss';
import { ZoButton } from '@zonofi/zo-components';
import { useWebhookConfigDrawer } from './use-webhook-config-drawer';
import { WebhookConfigEntityView } from './webhook-config-entity-view';
import { EmptyView } from '@zonofi/seller-design-system';
interface WebhookConfigDrawerProps {
  clientId: string;
  clientSecret: string;
  onCloseDrawer: () => void;
}
export const WebhookConfigDrawer: React.FC<WebhookConfigDrawerProps> = ({
  clientId,
  onCloseDrawer,
  clientSecret,
}) => {
  const {
    selectedEntity,
    setSelectedEntity,
    getZoApiWebhookConfigEntitiesResponse,
    columnsData,
    columns,
    updateWebhookConfig,
    isUpdating,
  } = useWebhookConfigDrawer({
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
        <div className="zoapis-webhook-config-drawer-header-right">
          {columnsData?.length === 0 && (
            <ZoButton
              label={'Add'}
              size="small"
              startIcon={<img src={SHARED_SVGS.IconPlus} />}
              onClick={() => {
                setSelectedEntity('order');
              }}
            />
          )}
          <img
            src={SHARED_SVGS.CloseIconNew}
            className={`zoapis-webhook-config-drawer-header-close-button`}
            onClick={() => {
              onCloseDrawer();
            }}
            alt=""
          />
        </div>
      </div>
      <div className="zoapis-webhook-config-drawer-body">
        {!selectedEntity ? (
          getZoApiWebhookConfigEntitiesResponse?.isLoading ? (
            <TableSkeleton columnCount={5} />
          ) : columnsData?.length === 0 ? (
            <EmptyView header="No Data Found" image={''} />
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={columnsData}
              wrapperClassName="zotokapis-webhook-config-drawer-table"
            />
          )
        ) : (
          <WebhookConfigEntityView
            selectedEntity={selectedEntity}
            selectedEntityData={
              getZoApiWebhookConfigEntitiesResponse.data || []
            }
            clientId={clientId}
            clientSecret={clientSecret}
          />
        )}
      </div>
      {selectedEntity && (
        <div className="zoapis-webhook-config-drawer-footer">
          <ZoButton
            label={'Cancel'}
            variant="secondaryDanger"
            onClick={() => {
              setSelectedEntity('');
            }}
          />
          <ZoButton label={'Update'} disabled={isUpdating} onClick={() => {}} />
        </div>
      )}
    </Drawer>
  );
};
