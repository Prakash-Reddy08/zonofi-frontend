import { useReactTableCell } from '@zonofi/seller-utilities';
import { useEffect, useMemo, useState } from 'react';
import { ERPDataSyncColumnMappingConfig } from './column-mapping';
import {
  codeToMaster,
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

    // setOptions((prevState) => {
    //   let temp = [...getErpColumnMappingResponse?.data?.fileColumnNames];

    //   listData?.forEach((i) => {
    //     if (i?.selectedFileColumn) {
    //       temp = temp?.filter((j) => j !== i?.selectedFileColumn?.value);
    //     }
    //   });
    //   temp = temp?.filter((i) => i !== selectedValue?.value);
    //   return temp?.map((i, index) => {
    //     return {
    //       label: i,
    //       value: i,
    //     };
    //   });
    // });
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
      params: {
        erpSyncBatchId: erpSyncBatchId,
        master: codeToMaster[activeStep],
        workspaceId,
      },
      body: {
        companyCode: workspaceCode,
        columnMapping: columnMapping,
      },
    });
  };

  useEffect(() => {
    if (activeStep && activeStep !== 'ERROR') {
      getErpColumnMappingRequest({
        params: {
          erpSyncBatchId: erpSyncBatchId,
          master: codeToMaster[activeStep],
          workspaceId,
        },
      });
    }
  }, [activeStep]);

  useEffect(() => {
    if (getErpColumnMappingResponse?.isSuccess) {
      console.log('getErpColumnMappingResponse: ', getErpColumnMappingResponse);
      if (
        !getErpColumnMappingResponse?.data?.fileColumnNames ||
        !getErpColumnMappingResponse?.data?.masterColumnNames ||
        // !getErpColumnMappingResponse?.data?.mandatoryColumns ||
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
      if (getErpColumnMappingResponse?.data?.masterColumnNames) {
        const requiredColumns =
          getErpColumnMappingResponse?.data?.mandatoryColumns?.mandatoryColumns;
        setListData(() => {
          return getErpColumnMappingResponse?.data?.masterColumnNames?.map(
            (i, index) => {
              return {
                id: index,
                masterColumn: i,
                masterColumnLabel: startCase(camelCase(i)),
                selectedFileColumn: null,
                type: 'Type: Value - 13 Char',
                required: requiredColumns?.includes(i),
                error: false,
              };
            }
          );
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
    updateColumnMappingAPIResponse,
  };
};
