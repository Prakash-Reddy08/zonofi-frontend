import { any } from 'prop-types';
import React, { useState, useCallback } from 'react';
import TableCustomHeader from '../table-header/table-header';
import TableCustomAccessor from '../table-accessor/table-accessor';

interface Column {
  id: string;
  Header: React.FC;
  accessor: (data: any) => React.ReactNode;
  isVisible: boolean;
}

type Columns = Array<Column>;

//@ts-ignore
export function useGenerateColumns({ rowData, defaultColumnMap }): {
  newColumns: Columns;
} {
  const rowElement = rowData[0];
  const newColumns: Columns = [];
  console.log(defaultColumnMap, 'default column data');

  Object.keys(rowElement).forEach((key) => {
    const columnData = defaultColumnMap.get(key);

    if (defaultColumnMap.has(key)) {
      newColumns.push({
        id: key,
        isVisible: false,
        Header: () => {
          return TableCustomHeader({ key, columnData });
        },
        accessor: (rowData: any) => {
          return TableCustomAccessor({ key, rowData, columnData });
        },
      });
    }
  });

  console.log(newColumns, 'newColumns');

  return { newColumns };
}

export default useGenerateColumns;
