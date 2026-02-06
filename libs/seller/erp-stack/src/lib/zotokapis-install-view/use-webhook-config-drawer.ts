import {
  ColumnConfig,
  getWorkspaceId,
  useAppSelector,
  useLazyGetZoApiWebhookConfigQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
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

  const data = useMemo(() => {}, []);
  return {
    columns,
    selectedEntity,
    setSelectedEntity,
  };
};
