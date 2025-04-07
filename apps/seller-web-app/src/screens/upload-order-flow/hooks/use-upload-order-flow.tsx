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

const customData = [
  {
    id: 'f7c5b973-434d-4454-9eae-ebe89fa420ea',
    name: 'PL-5',
    code: 'PL-5',
    isArchived: false,
    doMerge: null,
    entityObj: null,
    companyCode: 'VSRINC',
    priceListItems:
      '[{"skuCode": "7789", "pts": 45.0, "ptr": null, "productName": null, "sortOrder": null}]',
    priceConditions: '[{"criteria": "customer-price", "customerCode": null}]',
    customerFirmName: null,
    isActive: true,
    criteria: 'customer-price',
    type: '',
    uploadBatchAttemptsId: null,
    uploadBatchId: 'e73f06a5-6bfd-4066-8e4a-428ca5c80d60',
    startDate: '2015-09-19T00:00:00.000Z',
    endDate: null,
    updatedAt: '2025-04-02T07:23:35.000Z',
    createdAt: '2025-04-02T07:23:11.000Z',
    messageId: 'a46bb18b-d481-4252-a27b-26d62f4392ee',
    isMsgConsumed: true,
    upload_status: 'SUCCESSFUL',
    mapping_status: 'MAPPING_NOT_FOUND',
    mapping_criteria: null,
    customers: [
      {
        customerId: null,
        customerName: null,
      },
    ],
    mapping_suggested: null,
    mapping_selected: null,
    toBeProcessed: true,
    mdmerror: null,
  },
  {
    id: 'c1d5a8b6-8f2a-4e59-904c-58b21b7e60a5',
    name: 'PL-6',
    code: 'PL-6',
    isArchived: false,
    doMerge: null,
    entityObj: null,
    companyCode: 'XYZCORP',
    priceListItems:
      '[{"skuCode": "1234", "pts": 55.0, "ptr": null, "productName": "Product A", "sortOrder": 1}]',
    priceConditions:
      '[{"criteria": "region-based", "customerCode": "REG-001"}]',
    customerFirmName: 'ABC Traders',
    isActive: true,
    criteria: 'region-based',
    type: 'wholesale',
    uploadBatchAttemptsId: null,
    uploadBatchId: 'd26e75b4-b3cd-4a45-a999-30561c0db217',
    startDate: '2024-06-01T00:00:00.000Z',
    endDate: '2025-12-31T00:00:00.000Z',
    updatedAt: '2025-04-02T10:15:22.000Z',
    createdAt: '2025-04-02T10:10:45.000Z',
    messageId: 'e97c4f7b-12a1-4963-9876-53b4572a79a4',
    isMsgConsumed: false,
    upload_status: 'PENDING',
    mapping_status: 'MAPPING_IN_PROGRESS',
    mapping_criteria: 'customer-region',
    customers: [
      {
        customerId: 'CUST-789',
        customerName: 'John Doe Enterprises',
      },
    ],
    mapping_suggested: 'AUTO',
    mapping_selected: null,
    toBeProcessed: false,
    mdmerror: 'Missing region mapping',
  },
  {
    id: 'd89f6b12-3a4f-42b6-917c-92e57e95c531',
    name: 'PL-7',
    code: 'PL-7',
    isArchived: true,
    doMerge: true,
    entityObj: null,
    companyCode: 'TECHCO',
    priceListItems:
      '[{"skuCode": "5678", "pts": 30.5, "ptr": 35.0, "productName": "Product B", "sortOrder": 2}]',
    priceConditions:
      '[{"criteria": "bulk-discount", "customerCode": "BULK-002"}]',
    customerFirmName: 'XYZ Supplies',
    isActive: false,
    criteria: 'bulk-discount',
    type: 'retail',
    uploadBatchAttemptsId: 'a2f5d7c1-8e29-43d8-b87b-92c41687cbde',
    uploadBatchId: 'f56a3f92-0d8e-4b67-ae35-ff43bcad5a9f',
    startDate: '2023-12-15T00:00:00.000Z',
    endDate: '2024-12-15T00:00:00.000Z',
    updatedAt: '2025-03-30T14:45:10.000Z',
    createdAt: '2025-03-30T14:30:00.000Z',
    messageId: 'b28e1f95-ef1b-4a5c-b5f4-8d56f41bc8ad',
    isMsgConsumed: true,
    upload_status: 'FAILED',
    mapping_status: 'MAPPING_FOUND',
    mapping_criteria: 'customer-bulk',
    customers: [
      {
        customerId: 'CUST-456',
        customerName: 'Global Distributors',
      },
    ],
    mapping_suggested: 'MANUAL',
    mapping_selected: 'MANUAL',
    toBeProcessed: true,
    mdmerror: 'Invalid discount structure',
  },
];

export const useUploadOrderFlow = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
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
  const ordersColumn = useReactTableCell(
    bulkOrderUploadConfig,
    () => {},
    '',
    () => {},
    ''
  );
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

  const getOrderListData = () => {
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
      //   mdmerror?: BulkImportDataMdmerror;
      upload_status?: string;
    }

    const orderListTableList: orderListTableListType[] = [];

    customData.forEach((item, index) => {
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
        // mdmerror: item?.mdmerror,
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
          //   item?.rowType === 'parent'
          //     ? item?.mdmerror?.message
          //       ? item?.mdmerror?.message
          //       : '-'
          //           :
          '',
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
      if (!params.get('erpSyncBatchId')) {
        setParams((prev) => {
          prev.append('erpSyncBatchId', uploadFileResponse?.data?.id);
          return prev;
        });
      }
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
    getOrderListData,
  };
};
