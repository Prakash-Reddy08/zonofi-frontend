import { useReactTableCell } from '@zonofi/seller-utilities';
import { useEffect, useMemo, useState } from 'react';
import { ERPDataSyncColumnMappingConfig } from './column-mapping';
import { data } from './data';
import {
  getWorkspaceId,
  useAppSelector,
  useGetErpColumnMappingMutation,
} from '@zonofi/seller-rtk-store';
import { useSearchParams } from 'react-router-dom';

export interface ListData {
  id: string;
  masterColumn: string;
  selectedFileColumn: string;
  type: string;
}

const codeToMaster = {
  p: 'PRODUCT_MASTER',
  c: 'CUSTOMER_MASTER',
  i: 'INVOICE_MASTER',
  l: 'LEDGER_MASTER',
};

export const useErpColumnMapping = () => {
  const [params] = useSearchParams();
  const erpSyncBatchId = params?.get('erpSyncBatchId');
  const masters = params?.get('masters');

  const workspaceId = useAppSelector(getWorkspaceId);
  const [listData, setListData] = useState<ListData[]>([]);
  const [options, setOptions] = useState<
    {
      label: string;
      value: string;
    }[]
  >([]);
  const [steps, setSteps] = useState<string[]>([]);
  const [activeStep, setActiveStep] = useState<string>();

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

  // useEffect(() => {
  //   console.log('resetting');
  //   setListData(() => {
  //     return data?.map((i, index) => {
  //       return {
  //         id: index?.toString(),
  //         masterColumn: i?.dbColumn,
  //         selectedFileColumn: null,
  //         type: i?.type,
  //       };
  //     });
  //   });
  // }, [JSON.stringify(data)]);

  useEffect(() => {
    if (activeStep) {
      getErpColumnMappingRequest({
        workspaceId,
        selectedEntity: codeToMaster[activeStep],
        params: {
          erpSyncBatchId: erpSyncBatchId,
        },
      });
    }
  }, [activeStep]);

  useEffect(() => {
    if (getErpColumnMappingResponse?.isSuccess) {
      console.log(
        'getErpColumnMappingResponse: ',
        getErpColumnMappingResponse?.data
      );
      setOptions(() => {
        return getErpColumnMappingResponse?.data?.fileColumnNames?.map(
          (i, index) => {
            return {
              label: i,
              value: i,
            };
          }
        );
      });
      const columnMapping = Object.keys(
        getErpColumnMappingResponse?.data?.columnMapping
      );
      setListData(() => {
        return columnMapping?.map((i, index) => {
          return {
            id: index?.toString(),
            masterColumn: i,
            selectedFileColumn: null,
            type: 'Type: Value - 13 Char',
          };
        });
      });
    }
  }, [getErpColumnMappingResponse]);

  useEffect(() => {
    if (masters) {
      setSteps(masters?.split(','));
      setActiveStep(masters?.split(',')?.[0]);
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
    options,
    setOptions,
  };
};
