import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  getWorkspace,
  getWorkspaceId,
  ListData,
  MasterEnum,
  useAppSelector,
  useErpFileUploadMutation,
  useErpUploadBatchDetailsMutation,
  useErpUploadBatchUpdateMutation,
  useGetErpColumnMappingMutation,
  useLazyGetBulkImportDataQuery,
  useUpdateColumnMappingMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { isNull, isUndefined } from 'lodash';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ERPDataSyncColumnMappingConfig } from '../ERPDataSyncPreviewColumnMapping/hooks/use-erp-data-sync-preview-column-mapping';
import { bulkOrderUploadConfig } from '@zonofi/seller-erp-stack';

export const useOrdersUpload = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();

  const [uploadFile, uploadFileResponse] = useErpFileUploadMutation();
  const [getErpColumnMappingRequest, getErpColumnMappingResponse] =
    useGetErpColumnMappingMutation();
  const [erpBatchDetailsAPI, erpBatchDetailsAPIResponse] =
    useErpUploadBatchDetailsMutation();
  const [updateRecordAPI, updateRecordAPIResponse] =
    useErpUploadBatchUpdateMutation();
  const [fetchRecordsAPI, fetchRecordsAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [updateColumnMappingAPI, updateColumnMappingAPIResponse] =
    useUpdateColumnMappingMutation();

  const [activeStep, setActiveStep] = useState('Upload File');
  const [listData, setListData] = useState<ListData[]>([]);
  const [options, setOptions] = useState<
    {
      label: string;
      value: string;
    }[]
  >([]);
  const [rowNumber, setRowNumber] = useState<number>(1);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const isCart = useMemo(() => params.get('m') === 'cart', [params]);

  const columns = useReactTableCell(
    ERPDataSyncColumnMappingConfig,
    () => {},
    '',
    () => {},
    ''
  );
  const ordersColumn = useReactTableCell(
    bulkOrderUploadConfig,
    () => {},
    '',
    () => {},
    ''
  );
  const isInitialRender = useRef(true);
  const onFileUpload = (uploadedFile: File) => {
    const formData = new FormData();
    formData.append(
      'files',
      uploadedFile,
      `${isCart ? 'cart' : 'order_inbound'}-${uploadedFile?.name}`
    );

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
    navigate(-1);
  };

  const steps = useMemo(() => {
    return ['Upload File', 'Column Mapping'];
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

  const getOrderListData = () => {
    interface orderListTableListType {
      rowNo?: number;
      id?: string;
      rowType?: string;
      code: string;
      customerName?: string;
      sku: string;
      productTitle: string;
      quantity: string;
      tags: string;
      reason: string;
    }

    const orderListTableList: orderListTableListType[] = [];

    fetchRecordsAPIResponse?.data?.records?.forEach((item, index) => {
      orderListTableList?.push({
        rowNo: index + 1,
        rowType: 'parent',
        code: item?.code,
        customerName: item?.customerName,
        sku: '-',
        productTitle: '-',
        tags: item?.tag,
        reason: '-',
        quantity: '-',
      });

      item?.itemList &&
        JSON.parse(item?.itemList)?.forEach((product) => {
          orderListTableList?.push({
            code: '-',
            sku: product?.productSku,
            productTitle: product?.productName,
            tags: '-',
            reason: '-',
            quantity: product?.quantity || '-',
          });
        });
    });

    return orderListTableList?.map((item, index) => {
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
        reason: '',
        tags: item?.rowType === 'parent' ? item?.tags : '',
      };
    });
  };

  const createBulkOrder = () => {
    const uploadBatchId = erpBatchDetailsAPIResponse?.data?.records?.find(
      (i) => {
        return (
          i.entity === MasterEnum.CART_INBOUND ||
          i.entity === MasterEnum.ORDER_INBOUND
        );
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
        columnMapping[
          (getErpColumnMappingResponse?.data?.masterColumnNames || {})[
            i?.masterColumn
          ]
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

    updateColumnMappingAPI({
      params: {
        erpSyncBatchId: params.get('erpSyncBatchId') || '',
        master: isCart ? MasterEnum.CART_INBOUND : MasterEnum.ORDER_INBOUND,
        workspaceId,
      },
      body: {
        companyCode: workspaceCode,
        columnMapping: columnMapping,
        headerRowNumber: rowNumber,
        orderNotes: customAttributes,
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
      navigate('/admin/orders', {
        state: {
          selectedTab: 3,
        },
      });
    }
  }, [updateColumnMappingAPIResponse]);
  useEffect(() => {
    if (updateRecordAPIResponse.isSuccess) {
      navigate('/admin/orders', {
        state: {
          selectedTab: 3,
        },
      });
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
    }
  }, [uploadFileResponse]);

  useEffect(() => {
    if (activeStep === 'Column Mapping') {
      getErpColumnMappingRequest({
        params: {
          erpSyncBatchId: params.get('erpSyncBatchId') || '',
          master: isCart ? MasterEnum.CART_INBOUND : MasterEnum.ORDER_INBOUND,
          workspaceId,
        },
      });
    } else if (activeStep === 'Customer Product Mapping') {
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
          return (
            i.entity === MasterEnum.CART_INBOUND ||
            i.entity === MasterEnum.ORDER_INBOUND
          );
        }
      )?.id;
      fetchRecordsAPI({
        uploadBatchId: uploadBatchId || '',
        params: {
          entity: isCart ? MasterEnum.CART_INBOUND : MasterEnum.ORDER_INBOUND,
          pageNo: 1,
          pageSize: pageSize,
        },
      });
    }
  }, [erpBatchDetailsAPIResponse]);
  useEffect(() => {
    if (getErpColumnMappingResponse?.isSuccess) {
      const {
        columnMapping,
        fileColumnNames,
        masterColumnNames,
        mandatoryColumns,
        orderNotes,
        fileData,
        headerRowNumber,
      } = getErpColumnMappingResponse?.data || {};

      if (headerRowNumber && isInitialRender.current) {
        setRowNumber(headerRowNumber);
        isInitialRender.current = false;
      }
      if (!fileColumnNames || !masterColumnNames || !fileData) {
        setActiveStep('ERROR');
        return;
      }
      setOptions(() => {
        return fileColumnNames?.map((i, index) => {
          return {
            label: i,
            value: i,
          };
        });
      });
      if (masterColumnNames) {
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
              error: false,
            };
          });

        newListData = [...baseListData];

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
      }
    }
    if (getErpColumnMappingResponse?.isError) {
      setActiveStep('ERROR');
    }
  }, [getErpColumnMappingResponse, activeStep]);

  useEffect(() => {
    if (activeStep !== 'Customer Product Mapping') return;
    fetchRecordsAPI({
      uploadBatchId: params.get('erpSyncBatchId') || '',
      params: {
        entity: isCart ? MasterEnum.CART_INBOUND : MasterEnum.ORDER_INBOUND,
        pageNo: pageNo,
        pageSize: pageSize,
      },
    });
  }, [pageSize, pageNo]);

  console.log('activeStep', activeStep);

  return {
    steps,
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
    ordersColumn,
    getOrderListData,
    createBulkOrder,
    updateRecordAPIResponse,
    erpBatchDetailsAPIResponse,
    rowNumber,
    setRowNumber,
    onRowNumberChange,
  };
};
