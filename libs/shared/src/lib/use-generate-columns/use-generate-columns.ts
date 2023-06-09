import { any } from 'prop-types';
import React, { useState, useCallback } from 'react';
import useGenerateTableHeader from '../use-generate-table-header/use-generate-table-header';
import useGenerateTableAccessor from '../use-generate-table-accessor/use-generate-table-accessor';
import  TableCustomHeader  from '../table-header/table-header';
import  TableCustomAccessor from '../table-accessor/table-accessor';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
// export interface UseGenerateColumns {
//   columns: {id: string; }[];
// }

interface Column {
  id: string;
  Header: React.FC;
  accessor: (data: any) => React.ReactNode;
  isVisible: boolean;
}

type Columns = Array<Column>;

export function useGenerateColumns({ rowData, defaultColumns, sortData }): { newColumns: Columns } {
  const rowElement = rowData[0];
  const newColumns: Columns = [];
  console.log(defaultColumns, 'default column data')

  Object.keys(rowElement).forEach((key) => {
    if(defaultColumns.includes(key)){
      newColumns.push({
        id: key,
        isVisible: false,
        Header: () => {
          // if(TableCustomHeader({key})){
               return (TableCustomHeader({key, sortData}));
          // } 
          // return (<div>{key} </div>)
        },
        accessor: (data: any) => {
          return (TableCustomAccessor({key}));

        
        
        }
            // TableCustomHeader({key, sortData}));
        
        // isVisible: false
      });
    }
    
  });

  console.log(newColumns, 'newColumns')

  return { newColumns };
}

export default useGenerateColumns;