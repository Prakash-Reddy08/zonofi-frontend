import { Drawer } from '@mui/material';
import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import React, { useState, useEffect } from 'react';
import './webhook-config-drawer.scss';
import { ZoButton } from '@zonofi/zo-components';
import { useWebhookConfigDrawer } from './use-webhook-config-drawer';
import {
  WebhookConfigEntityView,
  KeyValuePair,
} from './webhook-config-entity-view';
import { EmptyView } from '@zonofi/seller-design-system';
import { getWorkspaceId, useAppSelector } from '@zonofi/seller-rtk-store';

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
  const workspaceId = useAppSelector(getWorkspaceId);

  const {
    selectedEntity,
    setSelectedEntity,
    getZoApiWebhookConfigEntitiesResponse,
    columnsData,
    columns,
    updateWebhookConfig,
    isUpdating,
    mode,
    setMode,
    openCreate,
    resetDrawer,
  } = useWebhookConfigDrawer({
    clientId,
  });

  const [selectedModule, setSelectedModule] = useState('');
  const [url, setUrl] = useState('');
  const [parameters, setParameters] = useState<KeyValuePair[]>([
    { key: '', value: '' },
  ]);
  const [headers, setHeaders] = useState<KeyValuePair[]>([
    { key: '', value: '' },
  ]);
  const [jsonBody, setJsonBody] = useState(`{
  "salesorder": {
    "id": "...",
    "orderDate": "...",
    "...": "..."
  }
}`);
  const [isSecured, setIsSecured] = useState(true);

  useEffect(() => {
    if (selectedEntity) {
      const selectedEntityData =
        getZoApiWebhookConfigEntitiesResponse.data || [];

      if (selectedEntityData.length > 0) {
        const config = selectedEntityData[0];
        setSelectedModule(config.entity || selectedEntity);
        setUrl(config.webhookUrl || '');
        setIsSecured(config.isSecured ?? true);

        const headersArray = Object.entries(config.headers || {}).map(
          ([key, value]) => ({ key, value })
        );
        setHeaders(
          headersArray.length > 0 ? headersArray : [{ key: '', value: '' }]
        );

        const parametersArray = Object.entries(config.parameters || {}).map(
          ([key, value]) => ({ key, value })
        );
        setParameters(
          parametersArray.length > 0
            ? parametersArray
            : [{ key: '', value: '' }]
        );
      } else {
        setSelectedModule(selectedEntity);
        setUrl('');
        setHeaders([{ key: '', value: '' }]);
        setParameters([{ key: '', value: '' }]);
        setIsSecured(true);
      }
    }
  }, [selectedEntity, getZoApiWebhookConfigEntitiesResponse.data]);

  const handleUpdate = () => {
    // Convert arrays back to objects for API
    const headersObject = headers
      .filter((h) => h.key && h.value)
      .reduce((acc, { key, value }) => ({ ...acc, [key]: value }), {});

    const parametersObject = parameters
      .filter((p) => p.key && p.value)
      .reduce((acc, { key, value }) => ({ ...acc, [key]: value }), {});

    updateWebhookConfig({
      workspaceId,
      clientId,
      entity: selectedModule,
      webhookUrl: url,
      headers: headersObject,
      parameters: parametersObject,
      isSecured,
    });
  };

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
          {mode === 'list' && 'Webhooks'}
          {mode === 'create' && 'Create Webhook'}
          {mode === 'update' && 'Update Webhook'}
        </span>

        <div className="zoapis-webhook-config-drawer-header-right">
          {mode === 'list' && (
            <ZoButton
              label={'Add'}
              size="small"
              startIcon={<img src={SHARED_SVGS.IconPlus} />}
              onClick={openCreate}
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
        {mode === 'list' ? (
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
            selectedModule={selectedModule}
            setSelectedModule={setSelectedModule}
            url={url}
            setUrl={setUrl}
            parameters={parameters}
            setParameters={setParameters}
            headers={headers}
            setHeaders={setHeaders}
            jsonBody={jsonBody}
            setJsonBody={setJsonBody}
            clientId={clientId}
            clientSecret={clientSecret}
          />
        )}
      </div>
      {mode !== 'list' && (
        <div className="zoapis-webhook-config-drawer-footer">
          <ZoButton
            label={'Cancel'}
            variant="secondaryDanger"
            onClick={resetDrawer}
          />
          <ZoButton
            label={mode === 'create' ? 'Create' : 'Update'}
            disabled={isUpdating}
            onClick={handleUpdate}
          />
        </div>
      )}
    </Drawer>
  );
};
