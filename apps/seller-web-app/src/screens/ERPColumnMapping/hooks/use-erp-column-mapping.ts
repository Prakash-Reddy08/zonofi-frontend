import { useReactTableCell } from '@zonofi/seller-utilities';
import { useEffect, useMemo, useState } from 'react';
import { ERPDataSyncColumnMappingConfig } from './column-mapping';
import { data } from './data';
import {
  getWorkspaceId,
  useAppSelector,
  useGetErpColumnMappingMutation,
} from '@zonofi/seller-rtk-store';

export interface ListData {
  id: string;
  masterColumn: string;
  selectedFileColumn: string;
  type: string;
}

export const useErpColumnMapping = (masters: string[]) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [listData, setListData] = useState<ListData[]>([]);
  const [steps, setSteps] = useState<string[]>([]);
  const [activeStep, setActiveStep] = useState<
    'PRODUCT' | 'CUSTOMER' | 'LEDGER' | 'INVOICE' | 'ERROR'
  >();

  const [getErpColumnMappingRequest, getErpColumnMappingResponse] =
    useGetErpColumnMappingMutation();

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

  const isScreenLoading = useMemo(() => {
    return getErpColumnMappingResponse?.isLoading;
  }, [getErpColumnMappingResponse]);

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

  useEffect(() => {
    getErpColumnMappingRequest({
      workspaceId,
      selectedEntity: 'CUSTOMER_MASTER',
      erpCode: '1283cf06-952c-11ef-955f-02b2e930e7e7',
    });
  }, [activeStep]);

  useEffect(() => {
    if (getErpColumnMappingResponse?.isSuccess) {
      console.log(
        'getErpColumnMappingResponse: ',
        getErpColumnMappingResponse?.data
      );
    }
  }, [getErpColumnMappingResponse]);

  useEffect(() => {
    if (masters) {
      setSteps(masters);
    }
  }, [masters]);

  return {
    columns,
    listData,
    setListData,
    onSelectValue,
    steps,
    setSteps,
    activeStep,
    setActiveStep,
    isScreenLoading,
  };
};
