import {
  ColumnConfig,
  getWorkspaceId,
  useAppSelector,
  useLazyGetZoApiWebhookConfigQuery,
  useUpdateZoApiWebhookConfigMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';

interface UseWebhookConfigDrawerProps {
  clientId: string;
}

type DrawerMode = 'list' | 'create' | 'update';

const tableConfig: Record<any, ColumnConfig> = {
  entity: {
    name: 'Webhook',
  },
  createdOn: {
    name: 'Created On',
  },
};
export const useWebhookConfigDrawer = ({
  clientId,
}: UseWebhookConfigDrawerProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getZoApiWebhookConfigEntities, getZoApiWebhookConfigEntitiesResponse] =
    useLazyGetZoApiWebhookConfigQuery();
  const [selectedEntity, setSelectedEntity] = useState('');
  const [mode, setMode] = useState<DrawerMode>('list');

  useEffect(() => {
    getZoApiWebhookConfigEntities({
      params: {
        clientId,
      },
      sellerWorkspaceId: workspaceId,
    });
  }, []);
  const columns = useReactTableCell(tableConfig);
  const [updateWebhookConfig, { isLoading: isUpdating }] =
    useUpdateZoApiWebhookConfigMutation();

  const columnsData = useMemo(() => {
    return (
      getZoApiWebhookConfigEntitiesResponse?.data?.map((item) => {
        return {
          entity: (
            <div
              onClick={() => {
                setSelectedEntity(item?.entity);
                setMode('update');
              }}
              className="zoapi-webhook-entity-name"
            >
              {item?.entity}
            </div>
          ),
          createdOn: moment(item?.createdAt).format('DD/MM/YYYY'),
        };
      }) || []
    );
  }, [getZoApiWebhookConfigEntitiesResponse]);

  const openCreate = () => {
    setSelectedEntity('');
    setMode('create');
  };

  const resetDrawer = () => {
    setSelectedEntity('');
    setMode('list');
  };

  return {
    columns,
    selectedEntity,
    setSelectedEntity,
    columnsData,
    getZoApiWebhookConfigEntitiesResponse,
    updateWebhookConfig,
    isUpdating,
    mode,
    setMode,
    openCreate,
    resetDrawer,
  };
};
