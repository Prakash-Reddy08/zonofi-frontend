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
import { camelCase, startCase } from 'lodash';

export interface ListData {
  id: string;
  masterColumn: string;
  selectedFileColumn: {
    label: string;
    value: string;
  };
  type: string;
  required: boolean;
}

const codeToMaster = {
  Product: 'PRODUCT_MASTER',
  Customer: 'CUSTOMER_MASTER',
  Invoice: 'INVOICE_MASTER',
  Ledger: 'LEDGER_MASTER',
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

  const columnData = useMemo(() => {
    return listData
      ?.filter((i) => i?.selectedFileColumn)
      ?.map((i) => i?.selectedFileColumn?.value);
  }, [JSON.stringify(listData)]);

  const rowData = useMemo(() => {
    if (getErpColumnMappingResponse?.isSuccess) {
      return getErpColumnMappingResponse?.data?.fileData?.map((item) => {
        console.log('item: ', item);
        return columnData?.map((column) => {
          console.log('column: ', column);
          return item[column];
        });
      });
    }
    return [];
  }, [columnData, getErpColumnMappingResponse]);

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
      if (getErpColumnMappingResponse?.data?.columnMapping) {
        const columnMapping = Object.keys(
          getErpColumnMappingResponse?.data?.columnMapping
        );
        setListData(() => {
          return columnMapping?.map((i, index) => {
            return {
              id: index?.toString(),
              masterColumn: startCase(camelCase(i)),
              selectedFileColumn: null,
              type: 'Type: Value - 13 Char',
              required:
                getErpColumnMappingResponse?.data?.mandatoryCoulmns?.mandatoryCoulmns?.includes(
                  i
                ),
            };
          });
        });
      }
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
    columnData,
    rowData,
  };
};
