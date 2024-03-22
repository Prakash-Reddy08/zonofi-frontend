import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllMediaQuery,
} from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, ColumnConfig, ThemeContext } from '@zonofi/shared';
import React, { useEffect } from 'react';
import { OrderDataLine } from './interface';
import { useReactTableCell } from '@zonofi/seller-utilities';

interface OrderRawDataProps {
  poFileId: string;
  customerId: string;
  lines: OrderDataLine[];
}

export const OrderRawData: React.FC<OrderRawDataProps> = ({
  poFileId,
  customerId,
  lines,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetch, response] = useLazyGetAllMediaQuery();

  useEffect(() => {
    fetch({
      id: poFileId,
      destination: 'workspaces',
      path: `workspaces/${
        selectedPrincipal?.principalWorkspaceId || workspaceId
      }/${customerId}/waOrder`,
    });
  }, [poFileId]);

  const tableConfig: Record<string, ColumnConfig> = {
    parsedText: {
      name: 'Parsed Text',
    },
    mappedItem: { name: 'Mapped Items' },
    orderedQty: { name: 'Order Quantity' },
  };

  const columns = useReactTableCell(tableConfig);

  const getRowCellDataMap = (data: OrderDataLine[]) =>
    data?.map((line) => ({
      parsedText: line.uploadedName,
      mappedItem: line?.title || 'Not Mapped',
      orderedQty: line?.uploadedQty,
    }));

  return (
    <div className="order-data">
      {response.data?.length !== 0 && (
        <div className="row">
          <div className="heading" style={theme.fontConfig.regular}>
            Uploaded Image
          </div>
          <div className="heading" style={theme.fontConfig.regular}>
            Uploaded File
          </div>
        </div>
      )}
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(lines) || []}
        customStyles={{ borderTop: 'none' }}
      />
    </div>
  );
};
