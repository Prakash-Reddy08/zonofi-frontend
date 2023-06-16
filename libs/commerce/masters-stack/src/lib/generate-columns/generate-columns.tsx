import { any } from 'prop-types';
import React, { useState, useCallback } from 'react';
import TableCustomHeader from '../custom-table-header/custom-table-header';
import TableCustomAccessor from '../custom-table-accessor/custom-table-accessor';
import { key } from 'localforage';

interface Column {
  id: string;
  Header: React.FC;
  accessor: (data: any) => React.ReactNode;
  isVisible: boolean;
  type: any;
  name: any;
  isDefault: boolean;
}

type Columns = Array<Column>;

//@ts-ignore
export function generateColumns({ rowData, defaultColumnMap, actionColumns, additionalColumns }): {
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
        name: columnData.name,
        type: 'default',
        isVisible: true,
        isDefault: true,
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
      name: column.name,
      isDefault: true,
      type: 'action',
      Header: () => {
        return TableCustomHeader({ key , columnData: column });
      },
      accessor: (rowData: any) => {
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
      Header: () => {
        return TableCustomHeader({ key , columnData: {...column, type: 'additional', width: '150px'} });
      },
      accessor: (rowData: any) => {
        return TableCustomAccessor({ key , rowData, columnData: {...column, type: 'additional' , width: '150px' } });
      },


    })
  } )

  return { newColumns };
}

export default generateColumns;
