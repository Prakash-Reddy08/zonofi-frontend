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
import { ERPDataSyncColumnMappingConfig } from '../../ERPColumnMapping/hooks/column-mapping';
import { bulkOrderUploadConfig } from '@zonofi/seller-erp-stack';

export const useUploadOrderFlow = () => {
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

  const [steps, setSteps] = useState(['Upload File']);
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
      //   mdmerror?: BulkImportDataMdmerror;
      //   upload_status?: string;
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
        // mdmerror: item?.mdmerror,
        // upload_status: item?.upload_status,
      });

      item?.itemList &&
        JSON.parse(item?.itemList)?.forEach((product) => {
          orderListTableList?.push({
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
      //   setActiveStep('Customer Product Mapping');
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
      if (
        uploadFileResponse?.data?.columnMappingDetails?.mastersWithNoColumnMapping?.includes(
          isCart ? MasterEnum.CART_INBOUND : MasterEnum.ORDER_INBOUND
        )
      ) {
        setSteps((prev) => [
          ...prev,
          'Column Mapping',
          //   'Customer Product Mapping',
        ]);
        setActiveStep('Column Mapping');
      } else {
        // setSteps((prev) => [...prev, 'Customer Product Mapping']);
        // setActiveStep('Customer Product Mapping');
        navigate('/admin/orders', {
          state: {
            selectedTab: 3,
          },
        });
      }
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
      if (getErpColumnMappingResponse?.data?.masterColumnNames) {
        const requiredColumns =
          getErpColumnMappingResponse?.data?.mandatoryColumns?.mandatoryColumns;
        setListData(() => {
          return Object.entries(
            getErpColumnMappingResponse?.data?.masterColumnNames || {}
          )?.map(([i, value], index) => {
            return {
              id: index,
              masterColumn: i,
              masterColumnLabel: i,
              selectedFileColumn: null,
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
