import { useEffect, useMemo, useRef, useState } from 'react';
import {
  getWorkspace,
  getWorkspaceId,
  ListData,
  MasterEnum,
  useAppSelector,
  useErpFileUploadMutation,
  useGetErpColumnMappingMutation,
  useUpdateColumnMappingMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { isNull, isUndefined } from 'lodash';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ERPDataSyncColumnMappingConfig } from '../ERPDataSyncPreviewColumnMapping/hooks/use-erp-data-sync-preview-column-mapping';
import { CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';

type Steps = 'Products' | 'Column Mapping' | 'Upload File' | 'ERROR';

export const useProductUpload = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [showWarning, setShowWarning] = useState(false);
  const [listData, setListData] = useState<ListData[]>([]);
  const [activeStep, setActiveStep] = useState<Steps>('Upload File');
  const [options, setOptions] = useState<
    {
      label: string;
      value: string;
    }[]
  >([]);
  const [rowNumber, setRowNumber] = useState<number>(1);
  const [uploadFile, uploadFileResponse] = useErpFileUploadMutation();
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
  const isInitialRender = useRef(true);
  const steps: Steps[] = useMemo(() => {
    return ['Upload File', 'Column Mapping', 'Products'];
  }, []);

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
      return listData?.filter((i) => !isUndefined(i?.selectedFileColumn?.value))
        ?.length;
    }
    return 0;
  }, [JSON.stringify(listData)]);

  const totalValue = useMemo(() => {
    if (getErpColumnMappingResponse?.isSuccess) {
      return Object.keys(
        getErpColumnMappingResponse?.data?.masterColumnNames || {}
      )?.length;
    }
    return 0;
  }, [getErpColumnMappingResponse]);

  const percentage = useMemo(() => {
    return Math.round((mappedValue / totalValue) * 100);
  }, [mappedValue, totalValue]);

  const onUpdateColumnMapping = (isChecked: boolean) => {
    setShowWarning(false);
    onSubmit(isChecked);
  };

  const onFileUpload = (uploadedFile: File) => {
    const formData = new FormData();
    formData.append('files', uploadedFile, `product-${uploadedFile?.name}`);

    uploadFile({
      workspaceId,
      params: {
        syncType: 'Manual',
        erpSystemCode: 'CUSTOM',
        companyCode: workspaceCode,
        isBulkUpload: true,
      },
      body: formData,
    });
  };

  const onClickBack = () => {
    navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
  };

  const onSelectValue = (selectedIndex: number, selectedValue: any) => {
    setListData((prevState) => {
      const tempArr = [...prevState];
      let temp = { ...tempArr?.[selectedIndex] };
      temp = {
        ...temp,
        selectedFileColumn: selectedValue,
      };
      tempArr[selectedIndex] = temp;
      return tempArr;
    });

    let temp = [...(getErpColumnMappingResponse?.data?.fileColumnNames || [])];
    listData?.forEach((i, index) => {
      if (i?.selectedFileColumn && selectedIndex !== index) {
        temp = temp?.filter((j) => j !== i?.selectedFileColumn?.value);
      }
    });
    if (!isNull(selectedValue)) {
      temp = temp?.filter((i) => i !== selectedValue?.value);
    }
    setOptions(() => {
      return temp?.map((i) => {
        return {
          label: i,
          value: i,
        };
      });
    });
  };

  const onSubmit = (tempColumnMapping: boolean) => {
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
          (getErpColumnMappingResponse?.data?.masterColumnNames || {})[
            i?.masterColumn
          ]
        ] = i?.selectedFileColumn?.value;
      }
    });

    updateColumnMappingAPI({
      params: {
        erpSyncBatchId: params.get('erpSyncBatchId') || '',
        master: MasterEnum.PRODUCT_MASTER,
        workspaceId,
        ...(tempColumnMapping ? { tempColumnMapping: tempColumnMapping } : {}),
      },
      body: {
        companyCode: workspaceCode,
        columnMapping: columnMapping,
      },
    });
  };
  const onRowNumberChange = (rowNumber: number) => {
    setRowNumber(rowNumber);
    if (rowNumber > 0) {
      getErpColumnMappingRequest({
        params: {
          erpSyncBatchId: params.get('erpSyncBatchId') || '',
          master: MasterEnum.DIVISION_MASTER,
          workspaceId,
          headerRowNumber: rowNumber,
        },
      });
    }
  };
  useEffect(() => {
    if (updateColumnMappingAPIResponse.isSuccess) {
      // navigateToProductsPage();
      setActiveStep('Products');
    }
  }, [updateColumnMappingAPIResponse]);

  useEffect(() => {
    if (uploadFileResponse?.isSuccess) {
      if (!params.get('erpSyncBatchId')) {
        setParams((prev) => {
          prev.append('erpSyncBatchId', uploadFileResponse?.data?.id);
          return prev;
        });
      }

      setActiveStep('Column Mapping');
      // if (
      //   uploadFileResponse?.data?.columnMappingDetails?.mastersWithNoColumnMapping?.includes(
      //     MasterEnum.PRODUCT_MASTER
      //   )
      // ) {
      //   setActiveStep('Column Mapping');
      // } else {
      //   navigateToProductsPage();
      // }
    }
  }, [uploadFileResponse]);

  useEffect(() => {
    if (activeStep === 'Column Mapping') {
      getErpColumnMappingRequest({
        params: {
          erpSyncBatchId: params.get('erpSyncBatchId') || '',
          master: MasterEnum.PRODUCT_MASTER,
          workspaceId,
        },
      });
    }
  }, [activeStep, workspaceId]);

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
        return getErpColumnMappingResponse?.data?.fileColumnNames?.map((i) => {
          return {
            label: i,
            value: i,
          };
        });
      });
      if (getErpColumnMappingResponse?.data?.masterColumnNames) {
        const requiredColumns =
          getErpColumnMappingResponse?.data?.mandatoryColumns?.mandatoryColumns;
        setListData(() => {
          return Object.entries(
            getErpColumnMappingResponse?.data?.masterColumnNames || {}
          )?.map(([i, value], index) => {
            let selectedVal = null;
            if (
              getErpColumnMappingResponse?.data?.columnMapping?.[i] &&
              getErpColumnMappingResponse?.data?.fileColumnNames?.includes(
                getErpColumnMappingResponse?.data?.columnMapping?.[i]
              )
            ) {
              selectedVal = {
                label:
                  getErpColumnMappingResponse?.data?.columnMapping?.[i] || '',
                value:
                  getErpColumnMappingResponse?.data?.columnMapping?.[i] || '',
              };
            }
            return {
              id: index,
              masterColumn: i,
              masterColumnLabel: i,
              selectedFileColumn: selectedVal,
              // type: 'Type: Value - 13 Char',
              type: '',
              required: requiredColumns?.includes(value),
              error: false,
            };
          });
        });
      }
    }
    if (getErpColumnMappingResponse?.isError) {
      setActiveStep('ERROR');
    }
  }, [getErpColumnMappingResponse, activeStep]);

  return {
    activeStep,
    steps,
    onFileUpload,
    onClickBack,
    uploadFileResponse,
    columns,
    listData,
    onSelectValue,
    isScreenLoading,
    options,
    headerColumnData,
    columnData,
    rowData,
    onSubmit,
    updateColumnMappingAPIResponse,
    mappedValue,
    totalValue,
    percentage,
    showWarning,
    setShowWarning,
    onUpdateColumnMapping,
    rowNumber,
    setRowNumber,
    onRowNumberChange,
  };
};
