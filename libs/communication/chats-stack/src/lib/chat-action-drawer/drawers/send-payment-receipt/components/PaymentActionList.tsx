import { ColumnConfig, ColumnKey, PaymentList } from '@zonofi/seller-rtk-store';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  CheckboxNavigate,
  SHARED_SVGS,
} from '@zonofi/shared';
import moment from 'moment';
import React from 'react';

interface PaymentsListProps {
  columnConfig: any;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  handleNavigate?: (id: string) => void;
  getRow: () => void;
}

export const PaymentActionList: React.FC<PaymentsListProps> = ({
  columnConfig,
  setSortBy,
  sortDirection,
  setSortDirection,
  handleNavigate,
  getRow,
}) => {
  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    handleNavigate
  );

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRow()}
      wrapperClassName="fixActionColumn order-data-table orderReceipt"
      minHeight={'76vh'}
      maxHeight={'76vh'}
    />
  );
};
