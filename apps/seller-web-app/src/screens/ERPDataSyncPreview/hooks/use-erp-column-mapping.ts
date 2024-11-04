import { useReactTableCell } from '@zonofi/seller-utilities';
import { useEffect, useMemo, useState } from 'react';
import { ERPDataSyncColumnMappingConfig } from '../configs/column-mapping';
import { data } from './data';

interface ListData {
  id: string;
  masterColumn: string;
  selectedFileColumn: string;
  type: string;
}

export const useErpColumnMapping = () => {
  const [listData, setListData] = useState<ListData[]>([]);

  const columns = useReactTableCell(
    ERPDataSyncColumnMappingConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const onSelectValue = (selectedIndex: number, selectedValue: any) => {
    setListData((prevState) => {
      let tempArr = [...prevState];
      let temp = { ...tempArr?.[selectedIndex] };
      temp = {
        ...temp,
        selectedFileColumn: selectedValue,
      };
      tempArr[selectedIndex] = temp;
      return tempArr;
    });
  };

  useEffect(() => {
    console.log('resetting');
    setListData(() => {
      return data?.map((i, index) => {
        return {
          id: index?.toString(),
          masterColumn: i?.dbColumn,
          selectedFileColumn: null,
          type: i?.type,
        };
      });
    });
  }, [JSON.stringify(data)]);

  console.log('hook rerendering -------------');

  return {
    columns,
    listData,
    setListData,
    onSelectValue,
  };
};
