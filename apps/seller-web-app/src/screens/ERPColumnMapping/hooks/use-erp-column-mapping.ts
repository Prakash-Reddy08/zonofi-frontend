import { useReactTableCell } from '@zonofi/seller-utilities';
import { useEffect, useMemo, useState } from 'react';
import { ERPDataSyncColumnMappingConfig } from './column-mapping';
import { data } from './data';
import {
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useGetErpColumnMappingMutation,
  useUpdateColumnMappingMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { camelCase, indexOf, startCase } from 'lodash';
import { ALL_ROUTES } from '@zonofi/shared';

export interface ListData {
  id: number;
  masterColumn: string;
  masterColumnLabel: string;
  selectedFileColumn: {
    label: string;
    value: string;
  };
  type: string;
  required: boolean;
  error: boolean;
}

const codeToMaster = {
  Product: 'PRODUCT_MASTER',
  Customer: 'CUSTOMER_MASTER',
  Invoice: 'INVOICE_MASTER',
  Ledger: 'LEDGER_MASTER',
};

export const useErpColumnMapping = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const erpSyncBatchId = params?.get('erpSyncBatchId');
  const masters = params?.get('masters');

  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;

  const [steps, setSteps] = useState<string[]>([]);
  const [activeStep, setActiveStep] = useState<string>();
  const [listData, setListData] = useState<ListData[]>([]);
  const [options, setOptions] = useState<
    {
      label: string;
      value: string;
    }[]
  >([]);

  const [getErpColumnMappingRequest, getErpColumnMappingResponse] =
    useGetErpColumnMappingMutation();
  const [updateColumnMappingAPI, updateColumnMappingAPIResponse] =
    useUpdateColumnMappingMutation();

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
        return columnData?.map((column) => {
          return item[column];
        });
      });
    }
    return [];
  }, [columnData, getErpColumnMappingResponse]);

  const onSubmit = () => {
    // Check all required fields mapped
    let requiredFieldsMapped = true;
    let temp = [...listData];

    temp = temp?.map((i) => {
      if (i?.required && !i?.selectedFileColumn) {
        requiredFieldsMapped = false;
        return { ...i, error: true };
      }
      return {
        ...i,
        error: false,
      };
    });

    if (!requiredFieldsMapped) {
      setListData(temp);
      return;
    }

    const columnMapping = {};
    listData?.forEach((i) => {
      if (i?.selectedFileColumn?.value) {
        columnMapping[i?.masterColumn] = i?.selectedFileColumn?.value;
      }
    });

    updateColumnMappingAPI({
      workspaceId,
      body: {
        companyCode: workspaceCode,
        master: codeToMaster[activeStep],
        columnMapping: columnMapping,
      },
    });
  };

  useEffect(() => {
    if (activeStep && activeStep !== 'ERROR') {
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
      console.log('getErpColumnMappingResponse: ', getErpColumnMappingResponse);
      if (
        !getErpColumnMappingResponse?.data?.fileColumnNames ||
        !getErpColumnMappingResponse?.data?.columnMapping ||
        !getErpColumnMappingResponse?.data?.mandatoryColumns ||
        !getErpColumnMappingResponse?.data?.fileData
      ) {
        setActiveStep('ERROR');
        return;
      }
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
        const requiredColumns =
          getErpColumnMappingResponse?.data?.mandatoryColumns?.mandatoryCoulmns;
        setListData(() => {
          return columnMapping?.map((i, index) => {
            return {
              id: index,
              masterColumn: i,
              masterColumnLabel: startCase(camelCase(i)),
              selectedFileColumn: null,
              type: 'Type: Value - 13 Char',
              required: requiredColumns?.includes(i),
              error: false,
            };
          });
        });
      }
    }
    if (getErpColumnMappingResponse?.isError) {
      setActiveStep('ERROR');
    }
  }, [getErpColumnMappingResponse]);

  useEffect(() => {
    if (masters) {
      setSteps(masters?.split(','));
      setActiveStep(masters?.split(',')?.[0]);
    }
  }, [masters]);

  useEffect(() => {
    if (updateColumnMappingAPIResponse?.isSuccess) {
      let isLastStep = false;
      isLastStep = steps?.indexOf(activeStep) === steps?.length - 1;
      if (isLastStep) {
        navigate(ALL_ROUTES.BULK_IMPORTS.path, {
          state: 'erp',
        });
      } else {
        setActiveStep(steps[steps?.indexOf(activeStep) + 1]);
      }
    }
  }, [updateColumnMappingAPIResponse]);

  console.log('listData: ', listData);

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
    onSubmit,
  };
};
