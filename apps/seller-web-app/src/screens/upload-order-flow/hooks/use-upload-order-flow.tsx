import React, { useEffect, useMemo, useState } from 'react';
import {
  BulkImportDataMdmerror,
  getWorkspace,
  getWorkspaceId,
  ListData,
  useAppSelector,
  useErpFileUploadMutation,
  useGetErpColumnMappingMutation,
  useLazyGetBulkImportDataQuery,
  useUpdateColumnMappingMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MasterEnum } from '../../ERPDataSyncPreview/model';
import { camelCase, isNull, isUndefined, startCase } from 'lodash';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ERPDataSyncColumnMappingConfig } from '../../ERPColumnMapping/hooks/column-mapping';
import { bulkOrderUploadConfig } from '@zonofi/seller-erp-stack';
import { getFormattedAmount } from '@zonofi/common';
import { getTaskTag } from '../../ERPDataSyncPreview/hooks/getTaskStatus';

export const useUploadOrderFlow = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [steps, setSteps] = useState(['Upload File']);
  const [activeStep, setActiveStep] = useState('Upload File');
  const [uploadFile, uploadFileResponse] = useErpFileUploadMutation();
  const [getErpColumnMappingRequest, getErpColumnMappingResponse] =
    useGetErpColumnMappingMutation();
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
  const ordersColumn = useReactTableCell(bulkOrderUploadConfig);
  const onFileUpload = (uploadedFile: File) => {
    const formData = new FormData();
    formData.append('files', uploadedFile, `order-${uploadedFile?.name}`);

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

  const getPriceListData = () => {
    interface orderListTableListType {
      rowNo?: number;
      id?: string;
      rowType?: string;
      code: string;
      name: string;
      productSku: string;
      productPts: string;
      priceListItems: string;
      productPtr: string;
      productName: string;
      customers?: {
        customerId: string;
        customerName: string;
      }[];
      mdmerror?: BulkImportDataMdmerror;
      upload_status?: string;
    }

    let orderListTableList: orderListTableListType[] = [];

    fetchRecordsAPIResponse?.data?.records?.forEach((item, index) => {
      orderListTableList?.push({
        rowNo: index + 1,
        rowType: 'parent',
        code: item?.code,
        name: item?.name,
        productSku: '-',
        productName: '-',
        productPts: '-',
        productPtr: '-',
        priceListItems: item?.priceListItems,
        customers: item?.customers,
        mdmerror: item?.mdmerror,
        upload_status: item?.upload_status,
      });

      item?.priceListItems &&
        JSON.parse(item?.priceListItems)?.forEach((product) => {
          orderListTableList?.push({
            code: '',
            name: '',
            productSku: product?.skuCode || '-',
            productPts: getFormattedAmount(Number(product?.pts) || 0) || '-',
            priceListItems: '',
            productPtr: getFormattedAmount(Number(product?.ptr) || 0) || '-',
            productName: product?.productName || '-',
            customers: item?.customers,
          });
        });
    });

    return orderListTableList?.map((item, index) => {
      return {
        sku: item?.productSku,
        priceListName: item?.name,
        code: item?.code,
        price: item?.productPts,
        priceWithMargin: item?.productPtr,
        productName: item?.productName,
        customerName:
          item?.rowType === 'parent' ? (
            <span>{item?.customers?.[0]?.customerName || ''}</span>
          ) : (
            <></>
          ),
        reason:
          item?.rowType === 'parent'
            ? item?.mdmerror?.message
              ? item?.mdmerror?.message
              : '-'
            : '',
        taskStatus:
          item?.rowType === 'parent'
            ? item?.upload_status
              ? getTaskTag(item?.upload_status)
              : ''
            : '',
      };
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
        master: MasterEnum.CART_INBOUND,
        workspaceId,
      },
      body: {
        companyCode: workspaceCode,
        columnMapping: columnMapping,
      },
    });
  };
  useEffect(() => {
    if (updateColumnMappingAPIResponse.isSuccess) {
      setActiveStep('Customer Product Mapping');
    }
  }, [updateColumnMappingAPIResponse]);
  useEffect(() => {
    if (uploadFileResponse?.isSuccess) {
      params.set('erpSyncBatchId', uploadFileResponse?.data?.id);
      if (
        uploadFileResponse?.data?.columnMappingDetails?.mastersWithNoColumnMapping?.includes(
          MasterEnum.CART_INBOUND
        )
      ) {
        setSteps((prev) => [
          ...prev,
          'Column Mapping',
          'Customer Product Mapping',
        ]);
        setActiveStep('Column Mapping');
      } else {
        setSteps((prev) => [...prev, 'Customer Product Mapping']);
        setActiveStep('Customer Product Mapping');
      }
    }
  }, [uploadFileResponse]);

  useEffect(() => {
    if (activeStep === 'Column Mapping') {
      getErpColumnMappingRequest({
        params: {
          erpSyncBatchId: params.get('erpSyncBatchId') || '',
          master: MasterEnum.CART_INBOUND,
          workspaceId,
        },
      });
    } else if (activeStep === 'Customer Product Mapping') {
      fetchRecordsAPI({
        uploadBatchId: params.get('erpSyncBatchId') || '',
        params: {
          entity: MasterEnum.CART_INBOUND,
          pageNo: 1,
          pageSize: pageSize,
        },
      });
    }
  }, [activeStep, workspaceId]);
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
                selectedFileColumn: null,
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
    if (activeStep !== 'Customer Product Mapping') return;
    fetchRecordsAPI({
      uploadBatchId: params.get('erpSyncBatchId') || '',
      params: {
        entity: MasterEnum.CART_INBOUND,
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
  };
};
