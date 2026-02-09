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
              onClick={() => setSelectedEntity(item?.entity)}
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
  return {
    columns,
    selectedEntity,
    setSelectedEntity,
    columnsData,
    getZoApiWebhookConfigEntitiesResponse,
    updateWebhookConfig,
    isUpdating,
  };
};
