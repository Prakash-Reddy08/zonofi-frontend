import { any } from 'prop-types';
import React, { useState, useCallback } from 'react';
import TableCustomHeader from '../custom-table-header/custom-table-header';
import TableCustomAccessor from '../custom-table-accessor/custom-table-accessor';

interface Column {
  id: string;
  Header: React.FC;
  accessor: (data: any) => React.ReactNode;
  isVisible: boolean;
}

type Columns = Array<Column>;

//@ts-ignore
export function generateColumns({ rowData, defaultColumnMap, actionColumns }): {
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
        isVisible: true,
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

  actionColumns.forEach( column => {
    const { key } = column;
    newColumns.push({
      id:  key ,
      isVisible: true,
      Header: () => {
        return TableCustomHeader({ key , columnData: column });
      },
      accessor: (rowData: any) => {
        return TableCustomAccessor({ key , rowData, columnData: column });
      },
    })
  })

  return { newColumns };
}

export default generateColumns;
