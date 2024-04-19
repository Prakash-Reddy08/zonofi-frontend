import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllMediaQuery,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  ColumnConfig,
  TableSkeleton,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useEffect, useMemo } from 'react';
import { OrderDataLine } from './interface';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { COMMS_SVGS } from '@zonofi/communication-components';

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
    if (poFileId)
      fetch({
        id: poFileId,
        destination: 'workspaces',
        path: `workspaces/${
          selectedPrincipal?.principalWorkspaceId || workspaceId
        }/${customerId}/waOrder`,
      });
  }, [poFileId]);

  const images = useMemo(
    () => response.data?.filter((x) => x.type !== 'csv') || [],
    [response]
  );

  const files = useMemo(
    () => response.data?.filter((x) => x.type === 'csv') || [],
    [response]
  );

  const tableConfig: Record<string, ColumnConfig> = {
    parsedText: {
      name: images.length === 0 ? 'Parsed Text' : 'Image to Text',
    },
    mappedItem: { name: 'Mapped Items', isComponent: true },
    uploadedQuantity: { name: 'Order Quantity' },
  };

  const columns = useReactTableCell(tableConfig);

  console.log(lines, 'fkn DATA');

  const getRowCellDataMap = (data: OrderDataLine[]) =>
    data?.map((line) => ({
      parsedText: (
        <div
          style={{
            fontSize: 14,
            ...theme.fontConfig.semiBold,
            color: theme.text.primary,
          }}
        >
          {line?.uploadedProductName ?? '-'}
        </div>
      ),
      mappedItem: line?.productVariantId ? (
        <div
          style={{
            fontSize: 14,
            ...theme.fontConfig.regular,
            color: theme.text.primary,
          }}
          className="comms-font-size-regular"
        >
          {line?.title}
        </div>
      ) : (
        <div
          style={{
            fontSize: 16,
            ...theme.fontConfig.regular,
            color: '#EA0500',
          }}
          className="comms-font-size-regular"
        >
          Unmapped
        </div>
      ),
      uploadedQuantity: (
        <div
          style={{
            fontSize: 16,
            ...theme.fontConfig.regular,
            color: theme.text.primary,
          }}
        >
          {line.uploadedQuantity ?? '-'}
        </div>
      ),
    }));

  return (
    <div className="order-data">
      {response.data?.length !== 0 && (
        <div className="row">
          {images.length !== 0 && (
            <div className="column">
              <div className="heading" style={theme.fontConfig.regular}>
                Uploaded Image
              </div>
              {images.map(({ file, filename }) => (
                <img src={file} alt={filename} />
              ))}
            </div>
          )}
          {files.length !== 0 && (
            <div className="heading" style={theme.fontConfig.regular}>
              Uploaded File
              {files.map(({ filename, file, type }) => (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: '#EDF3FD',
                    border: '1px solid #E2E2E2',
                    borderRadius: 8,
                    padding: 12,
                  }}
                >
                  <COMMS_SVGS.SpreadSheetIcon height={28} width={20} />
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      flexDirection: 'column',
                      minWidth: 150,
                    }}
                  >
                    <div
                      style={{
                        ...theme.fontConfig.semiBold,
                        fontSize: 14,
                        color: theme.text.primary,
                      }}
                    >
                      {filename}
                    </div>
                    <div
                      style={{
                        ...theme.fontConfig.regular,
                        fontSize: 12,
                        color: colors.gray.primary,
                      }}
                    >
                      {type}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      {response?.isLoading ? (
        <div style={{ flex: 1 }}>
          <TableSkeleton columnCount={3} />
        </div>
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(lines) || []}
          customStyles={{ borderTop: 'none' }}
          tableContainerStyles={{ overflow: 'hidden' }}
        />
      )}{' '}
    </div>
  );
};
