import React from 'react';
import { ColumnKey, ColumnConfig } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';

export interface PriceListStackProps {
  columnConFig: Record<ColumnKey, ColumnConfig>;
}

export function PriceListTable(props: PriceListStackProps) {
  const { columnConFig } = props;

  const columns = useReactTableCell(columnConFig);

  const data = [
    {
      name: { title:'Discount for New Customers', isHyperLink: true, navigate:()=> console.log("navigation is happening")},
      code: 'NC2024',
      ruleType: 'Discount',
      status: 'Active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
    },
  ];

  return (
    <AllInclusiveTable
      columns={columns}
      data={data}
      wrapperClassName={'fixActionColumn'}
    />
  );
}

export default PriceListTable;
