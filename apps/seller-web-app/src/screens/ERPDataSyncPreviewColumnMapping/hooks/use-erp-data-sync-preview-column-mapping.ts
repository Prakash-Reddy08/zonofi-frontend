import { useReactTableCell } from '@zonofi/seller-utilities';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ColumnConfig,
  FieldMappingsData,
  ListData,
  codeToMaster,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useGetErpColumnMappingMutation,
  useUpdateColumnMappingMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { isEmpty, isNull } from 'lodash';
import { ALL_ROUTES } from '@zonofi/shared';

export const ERPDataSyncColumnMappingConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No.',
  },
  masterColumns: {
    name: 'Master data columns',
    field: 'component',
  },
  fileColumns: {
    name: 'Uploaded file columns',
    field: 'component',
  },
};

export const useERPDataSyncPreviewColumnMapping = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const erpSyncBatchId = params?.get('erpSyncBatchId');
  const masters = params?.get('masters');

  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;

  const [steps, setSteps] = useState<string[]>([]);
  const [activeStep, setActiveStep] = useState<string>();
  const [listData, setListData] = useState<ListData[]>([]);
  const [fieldMappingsData, setFieldMappingsData] = useState<FieldMappingsData>(
    {}
  );
  const [options, setOptions] = useState<
    {
      label: string;
      value: string;
    }[]
  >([]);
  const [rowNumber, setRowNumber] = useState<number>(1);
  const [getErpColumnMappingRequest, getErpColumnMappingResponse] =
    useGetErpColumnMappingMutation();
  const [updateColumnMappingAPI, updateColumnMappingAPIResponse] =
    useUpdateColumnMappingMutation();
  const isInitialRender = useRef(true);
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

    let temp = [...getErpColumnMappingResponse?.data?.fileColumnNames];
    listData?.forEach((i, index) => {
      if (i?.selectedFileColumn && selectedIndex !== index) {
        temp = temp?.filter((j) => j !== i?.selectedFileColumn?.value);
      }
    });
    if (!isNull(selectedValue)) {
      temp = temp?.filter((i) => i !== selectedValue?.value);
    }
    setOptions((prevState) => {
      return temp?.map((i, index) => {
        return {
          label: i,
          value: i,
        };
      });
    });
  };

  const isScreenLoading = useMemo(() => {
    return getErpColumnMappingResponse?.isLoading;
  }, [getErpColumnMappingResponse]);

  const headerColumnData = useMemo(() => {
    return listData
      ?.filter((i) => i?.selectedFileColumn)
      ?.map((i) => i?.masterColumnLabel);
  }, [JSON.stringify(listData)]);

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

  const mappedValue = useMemo(() => {
    if (listData?.length !== 0) {
      return listData?.filter((i) => !isEmpty(i?.selectedFileColumn?.value))
        ?.length;
    }
    return 0;
  }, [JSON.stringify(listData)]);

  const totalValue = useMemo(() => {
    if (getErpColumnMappingResponse?.isSuccess) {
      return listData?.length;
    }
    return 0;
  }, [getErpColumnMappingResponse, listData]);

  const percentage = useMemo(() => {
    return Math.round((mappedValue / totalValue) * 100);
  }, [mappedValue, totalValue]);

  const filteredOptions = useMemo(() => {
    const selectedValues = listData
      ?.map((d) => d?.selectedFileColumn?.value)
      ?.filter((v) => !!v && v?.trim() !== '');
    return options.filter(
      (opt, i, self) =>
        !selectedValues.includes(opt.value) &&
        i === self.findIndex((o) => o.value === opt.value)
    );
  }, [options, listData]);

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
        columnMapping[
          getErpColumnMappingResponse?.data?.masterColumnNames[i?.masterColumn]
        ] = i?.selectedFileColumn?.value;
      }
    });

    const customAttributes: Record<string, any> = {};
    listData
      ?.filter((i) => {
        return i?.type === 'custom';
      })
      ?.forEach((i) => {
        if (i?.selectedFileColumn?.value) {
          customAttributes[i?.masterColumn] = i?.selectedFileColumn?.value;
        }
      });

    const fieldMapping: Record<string, Record<string, string>> = {};
    Object.entries(fieldMappingsData).forEach(([key, value]) => {
      fieldMapping[key] = Object.fromEntries(
        value
          .filter((i) => !isEmpty(i?.value))
          ?.map((i) => [i?.masterKey, i?.value])
      );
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
        headerRowNumber: rowNumber,
        fieldMapping: fieldMapping,
        ...(activeStep === 'Order'
          ? { orderNotes: customAttributes }
          : { customAttributes: customAttributes }),
      },
    });
  };
  const onRowNumberChange = (rowNumber: number) => {
    setRowNumber(rowNumber);
    if (rowNumber > 0) {
      getErpColumnMappingRequest({
        params: {
          erpSyncBatchId: params.get('erpSyncBatchId') || '',
          master: codeToMaster[activeStep],
          workspaceId,
          headerRowNumber: rowNumber,
        },
      });
    }
  };

  const onChangeFieldMapping = (newValue, item, fieldIndex) => {
    const columnDbName = item?.columnDbName;
    if (!columnDbName) return;

    setFieldMappingsData((prevState) => ({
      ...prevState,
      [columnDbName]:
        prevState[columnDbName]?.map((f, i) =>
          i === fieldIndex ? { ...f, error: false, value: newValue } : f
        ) ?? [],
    }));
  };

  useEffect(() => {
    if (activeStep && activeStep !== 'ERROR') {
      isInitialRender.current = true;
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
      if (
        getErpColumnMappingResponse?.data?.headerRowNumber &&
        isInitialRender.current
      ) {
        setRowNumber(getErpColumnMappingResponse?.data?.headerRowNumber);
        isInitialRender.current = false;
      }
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

      const {
        columnMapping,
        fileColumnNames,
        masterColumnNames,
        mandatoryColumns,
        orderNotes,
        fieldMappings,
        mandatoryFields,
      } = getErpColumnMappingResponse?.data || {};

      const requiredColumnsSet = new Set(
        mandatoryColumns?.mandatoryColumns || []
      );

      let newListData = [];

      const baseListData = Object.entries(masterColumnNames)
        ?.filter(([i, value]) => {
          return i !== 'customAttributes' && i !== 'orderNotes';
        })
        ?.map(([columnLabel, columnDBName], index) => {
          if (columnMapping) {
            return {
              id: index,
              masterColumn: columnLabel,
              masterColumnLabel: columnLabel,
              selectedFileColumn: {
                label: columnMapping[columnDBName] || '',
                value: columnMapping[columnDBName] || '',
              },
              type: '',
              required: requiredColumnsSet.has(columnDBName),
              columnDbName: columnDBName,
              error: false,
            };
          }
          return {
            id: index,
            masterColumn: columnLabel,
            masterColumnLabel: columnLabel,
            selectedFileColumn: {
              label: '',
              value: '',
            },
            type: '',
            required: requiredColumnsSet.has(columnDBName),
            columnDbName: columnDBName,
            error: false,
          };
        });

      newListData = [...baseListData];

      let customAttributesFields: {
        id: number;
        masterColumn: string;
        masterColumnLabel: string;
        selectedFileColumn: { label: any; value: any };
        type: string;
        required: boolean;
        error: boolean;
      }[] = [];

      if (masterColumnNames['customAttributes']) {
        customAttributesFields = Object?.entries?.(
          masterColumnNames['customAttributes']
        )?.map(([column, value], index) => {
          if (columnMapping) {
            return {
              id: index + newListData?.length,
              masterColumn: column,
              masterColumnLabel: column,
              selectedFileColumn: {
                label: columnMapping?.['customAttributes']?.[value] || '',
                value: columnMapping?.['customAttributes']?.[value] || '',
              },
              type: 'custom',
              required: requiredColumnsSet.has(value),
              error: false,
            };
          }
          return {
            id: index,
            masterColumn: column,
            masterColumnLabel: column,
            selectedFileColumn: {
              label: '',
              value: '',
            },
            type: 'custom',
            required: requiredColumnsSet.has(value),
            error: false,
          };
        });
      }

      newListData = [...newListData, ...customAttributesFields];

      let orderNotesFields: {
        id: number;
        masterColumn: string;
        masterColumnLabel: string;
        selectedFileColumn: { label: any; value: any };
        type: string;
        required: boolean;
        error: boolean;
      }[] = [];

      if (masterColumnNames['orderNotes']) {
        orderNotesFields = Object?.entries?.(
          masterColumnNames['orderNotes']
        )?.map(([column, value], index) => {
          if (columnMapping) {
            return {
              id: index + newListData?.length,
              masterColumn: column,
              masterColumnLabel: column,
              selectedFileColumn: {
                label: orderNotes?.[value] || '',
                value: orderNotes?.[value] || '',
              },
              type: 'custom',
              required: requiredColumnsSet.has(value),
              error: false,
            };
          }
          return {
            id: index,
            masterColumn: column,
            masterColumnLabel: column,
            selectedFileColumn: {
              label: '',
              value: '',
            },
            type: 'custom',
            required: requiredColumnsSet.has(value),
            error: false,
          };
        });
      }

      newListData = [...newListData, ...orderNotesFields];

      setListData([...newListData]);
      const convertedFieldMappingData: FieldMappingsData = {};
      if (fieldMappings) {
        Object.entries(fieldMappings).forEach(([key, value]) => {
          const requiredFields = mandatoryFields?.mandatoryFields[key];
          convertedFieldMappingData[key] = Object.entries(value).map(
            ([subKey, subValue]) => ({
              label: subKey,
              masterKey: subValue,
              value: columnMapping
                ? 'fieldMapping' in columnMapping
                  ? (columnMapping?.fieldMapping?.[key]?.[subValue] ?? '')
                  : ''
                : '',
              error: false,
              required: requiredFields?.includes(subValue),
            })
          );
        });
      }
      setFieldMappingsData(convertedFieldMappingData);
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
    headerColumnData,
    columnData,
    rowData,
    onSubmit,
    updateColumnMappingAPIResponse,
    mappedValue,
    totalValue,
    percentage,
    rowNumber,
    setRowNumber,
    onRowNumberChange,
    fieldMappingsData,
    setFieldMappingsData,
    filteredOptions,
    onChangeFieldMapping,
  };
};
