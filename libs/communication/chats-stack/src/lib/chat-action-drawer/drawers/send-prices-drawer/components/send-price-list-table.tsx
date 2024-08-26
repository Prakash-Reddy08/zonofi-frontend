import { SkuNameOrderDetails } from '@zonofi/seller-design-system';
import { ColumnConfig, useGetCfaProductsListMutation } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable } from '@zonofi/shared';
import * as React from 'react';

export interface ISendPriceListTableProps {}

export default function SendPriceListTable(props: ISendPriceListTableProps) {

    const [customerProductsAPI, customerProductsAPIResponse] =
      useGetCfaProductsListMutation();


  const getRowCellDataMap = (data: any) =>
    data?.map((line) => ({
                // title: <SkuNameOrderDetails text={line.text}  />
    }));
  const tableConfig: Record<string, ColumnConfig> = {
    title: {
      name: 'Product Title',
      field: 'component',
    },
    price: {
      name: 'Price',
      isComponent: true,
      sortField: 'price',
      alignment: 'flex-end',
    },
  };

  const columns = useReactTableCell(tableConfig);
  return (
    <div>
      {/* <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(lines) || []}
        customStyles={{ borderTop: 'none' }}
        tableContainerStyles={{ overflow: 'hidden' }}
      /> */}
    </div>
  );
}
