import { any } from 'prop-types';
import React, { useState, useCallback } from 'react';
import TableCustomHeader from '../custom-table-header/custom-table-header';
import TableCustomAccessor from '../custom-table-accessor/custom-table-accessor';
import { key } from 'localforage';

interface Row {
  original: any;
}

interface Column {
  id: string;
  header: React.FC;
  cell: (data: { row: Row }) => React.ReactNode;
  isVisible: boolean;
  type: any;
  name: any;
  isDefault: boolean;
}

type Columns = Array<Column>;

//@ts-ignore
export function generateColumns({  defaultColumnMap, actionColumns, additionalColumns }): {
  newColumns: Columns;
} {
  // const rowElement = rowData[0];
  const newColumns: Columns = [];

  defaultColumnMap.forEach(( val, key) => {
    const columnData = defaultColumnMap.get(key);

    if (defaultColumnMap.has(key)) {
      newColumns.push({
        id: key,
        name: columnData.name,
        type: 'default',
        isVisible: true,
        isDefault: true,
        header: () => {
          return TableCustomHeader({ key, columnData });
        },
        cell: (data: { row: Row }) => {
          const rowData = data?.row.original
          return TableCustomAccessor({ key, rowData, columnData });
        },
      });
    }
  });

  actionColumns.forEach( column => {
    const { key } = column;
    newColumns.push({
      id:  key ,
      isVisible: true,
      name: column.name,
      isDefault: true,
      type: 'action',
      header: () => {
        return TableCustomHeader({ key , columnData: column });
      },
      cell: (data: { row: Row }) => {
        const rowData = data?.row.original
        return TableCustomAccessor({ key , rowData, columnData: column });
      },
    })
  })

  additionalColumns.forEach( column => {
    const { key } = column
    newColumns.push({
      id: key,
      isVisible: false,
      name: column.name,
      isDefault: false,
      type: 'additional',
      header: () => {
        return TableCustomHeader({ key , columnData: {...column, type: 'additional'} });
      },
      cell: (data: { row: Row }) => {
        const rowData = data?.row.original
        return TableCustomAccessor({ key , rowData, columnData: {...column, type: 'additional'} });
      },
    })
  } )

  return { newColumns };
}

export default generateColumns;
