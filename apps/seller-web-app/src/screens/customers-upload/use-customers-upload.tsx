import React, { useEffect, useMemo, useState } from 'react';
import {
  getWorkspace,
  getWorkspaceId,
  ListData,
  useAppSelector,
  useErpFileUploadMutation,
  useErpUploadBatchDetailsMutation,
  useErpUploadBatchUpdateMutation,
  useGetErpColumnMappingMutation,
  useLazyGetBulkImportDataQuery,
  useUpdateColumnMappingMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MasterEnum } from '../ERPDataSyncPreview/model';
import { camelCase, isNull, isUndefined, startCase } from 'lodash';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ERPDataSyncColumnMappingConfig } from '../ERPColumnMapping/hooks/column-mapping';
import { bulkOrderUploadConfig } from '@zonofi/seller-erp-stack';
import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';

export const useCustomersUpload = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [steps, setSteps] = useState(['Upload File', 'Column Mapping']);
  const [activeStep, setActiveStep] = useState<
    'Customers Mapping' | 'Column Mapping' | 'Upload File' | 'ERROR'
  >('Upload File');
  const [uploadFile, uploadFileResponse] = useErpFileUploadMutation();
  const [getErpColumnMappingRequest, getErpColumnMappingResponse] =
    useGetErpColumnMappingMutation();
  const [erpBatchDetailsAPI, erpBatchDetailsAPIResponse] =
    useErpUploadBatchDetailsMutation();
  const [updateRecordAPI, updateRecordAPIResponse] =
    useErpUploadBatchUpdateMutation();
  const [fetchRecordsAPI, fetchRecordsAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [listData, setListData] = useState<ListData[]>([]);
  const [options, setOptions] = useState<
    {
      label: string;
      value: string;
    }[]
  >([]);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [updateColumnMappingAPI, updateColumnMappingAPIResponse] =
    useUpdateColumnMappingMutation();

  const columns = useReactTableCell(
    ERPDataSyncColumnMappingConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const customersColumn = useReactTableCell(
    bulkOrderUploadConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const onFileUpload = (uploadedFile: File) => {
    const formData = new FormData();
    formData.append('files', uploadedFile, `customer-${uploadedFile?.name}`);

    uploadFile({
      workspaceId,
      params: {
        syncType: 'Manual',
        erpSystemCode: 'CUSTOM',
        companyCode: workspaceCode,
      },
      body: formData,
    });
  };

  const onClickBack = () => {
    navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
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
      return listData?.filter((i) => !isUndefined(i?.selectedFileColumn?.value))
        ?.length;
    }
    return 0;
  }, [JSON.stringify(listData)]);

  const totalValue = useMemo(() => {
    if (getErpColumnMappingResponse?.isSuccess) {
      return getErpColumnMappingResponse?.data?.masterColumnNames?.length;
    }
    return 0;
  }, [getErpColumnMappingResponse]);

  const percentage = useMemo(() => {
    return Math.round((mappedValue / totalValue) * 100);
  }, [mappedValue, totalValue]);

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
    setOptions((prevState) => {
      return temp?.map((i, index) => {
        return {
          label: i,
          value: i,
        };
      });
    });
  };

  const getCustomerListData = () => {
    interface productListTableListType {
      rowNo?: number;
      id?: string;
      rowType?: string;
      code: string;
      customerName?: string;
      sku: string;
      productTitle: string;
      quantity: string;
      tags: string;
      //   mdmerror?: BulkImportDataMdmerror;
      //   upload_status?: string;
      reason: string;
    }

    const productListTableList: productListTableListType[] = [];

    fetchRecordsAPIResponse?.data?.records?.forEach((item, index) => {
      productListTableList?.push({
        rowNo: index + 1,
        rowType: 'parent',
        code: item?.code,
        customerName: item?.customerName,
        sku: '-',
        productTitle: '-',
        tags: item?.tag,
        reason: '-',
        quantity: '-',
        // mdmerror: item?.mdmerror,
        // upload_status: item?.upload_status,
      });

      item?.itemList &&
        JSON.parse(item?.itemList)?.forEach((product) => {
          productListTableList?.push({
            code: '-',
            // customerName: ,
            sku: product?.productSku,
            productTitle: product?.productName,
            tags: '-',
            reason: '-',
            quantity: product?.quantity || '-',
          });
        });
    });

    return productListTableList?.map((item, index) => {
      return {
        sNo: fetchRecordsAPIResponse?.data?.startRecord + index,
        sku: item?.sku,
        code: item?.code,
        productTitle: item?.productTitle,
        quantity: item?.quantity,
        customerName:
          item?.rowType === 'parent' ? (
            <span>{item?.customerName || ''}</span>
          ) : (
            <></>
          ),
        reason:
          //   item?.rowType === 'parent'
          //     ? item?.mdmerror?.message
          //       ? item?.mdmerror?.message
          //       : '-'
          //           :
          '',
        tags: item?.rowType === 'parent' ? item?.tags : '',
      };
    });
  };

  const createBulkProduct = () => {
    const uploadBatchId = erpBatchDetailsAPIResponse?.data?.records?.find(
      (i) => {
        return i.entity === MasterEnum.CUSTOMER_MASTER;
      }
    )?.id;
    updateRecordAPI({
      uploadBatchId,
      body: [],
      params: {
        isConfirmed: true,
      },
    });
  };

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
        erpSyncBatchId: params.get('erpSyncBatchId') || '',
        master: MasterEnum.CUSTOMER_MASTER,
        workspaceId,
      },
      body: {
        companyCode: workspaceCode,
        columnMapping: columnMapping,
      },
    });
  };
  const navigateToCustomersPage = () => {
    navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST, {
      state: {
        showBulkUploadSuccessModal: true,
      },
    });
  };
  useEffect(() => {
    if (updateColumnMappingAPIResponse.isSuccess) {
      navigateToCustomersPage();
    }
  }, [updateColumnMappingAPIResponse]);

  useEffect(() => {
    if (updateRecordAPIResponse.isSuccess) {
      navigateToCustomersPage();
    }
  }, [updateRecordAPIResponse]);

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
      //     MasterEnum.CUSTOMER_MASTER
      //   )
      // ) {
      //   setActiveStep('Column Mapping');
      // } else {
      //   navigateToCustomersPage();
      // }
    }
  }, [uploadFileResponse]);

  useEffect(() => {
    if (activeStep === 'Column Mapping') {
      getErpColumnMappingRequest({
        params: {
          erpSyncBatchId: params.get('erpSyncBatchId') || '',
          master: MasterEnum.CUSTOMER_MASTER,
          workspaceId,
        },
      });
    } else if (activeStep === 'Customers Mapping') {
      erpBatchDetailsAPI({
        erpBatchId: params.get('erpSyncBatchId') || '',
        params: {
          pageNo: 1,
          pageSize: 20,
        },
      });
    }
  }, [activeStep, workspaceId]);
  useEffect(() => {
    if (
      erpBatchDetailsAPIResponse?.isSuccess &&
      erpBatchDetailsAPIResponse?.data
    ) {
      const uploadBatchId = erpBatchDetailsAPIResponse?.data?.records?.find(
        (i) => {
          return i.entity === MasterEnum.CUSTOMER_MASTER;
        }
      )?.id;
      fetchRecordsAPI({
        uploadBatchId: uploadBatchId || '',
        params: {
          entity: MasterEnum.CUSTOMER_MASTER,
          pageNo: 1,
          pageSize: pageSize,
        },
      });
    }
  }, [erpBatchDetailsAPIResponse]);
  useEffect(() => {
    if (getErpColumnMappingResponse?.isSuccess) {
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
                selectedFileColumn: getErpColumnMappingResponse?.data
                  ?.columnMapping[i]
                  ? {
                      label:
                        getErpColumnMappingResponse?.data?.columnMapping[i] ||
                        '',
                      value:
                        getErpColumnMappingResponse?.data?.columnMapping[i] ||
                        '',
                    }
                  : null,
                // type: 'Type: Value - 13 Char',
                type: '',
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
  }, [getErpColumnMappingResponse, activeStep]);

  useEffect(() => {
    if (activeStep !== 'Customers Mapping') return;
    fetchRecordsAPI({
      uploadBatchId: params.get('erpSyncBatchId') || '',
      params: {
        entity: MasterEnum.CUSTOMER_MASTER,
        pageNo: pageNo,
        pageSize: pageSize,
      },
    });
  }, [pageSize, pageNo]);

  return {
    steps,
    setSteps,
    activeStep,
    setActiveStep,
    onFileUpload,
    onClickBack,
    uploadFileResponse,
    columns,
    listData,
    setListData,
    onSelectValue,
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
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    fetchRecordsAPIResponse,
    customersColumn,
    getCustomerListData,
    createBulkProduct,
    updateRecordAPIResponse,
    erpBatchDetailsAPIResponse,
  };
};
