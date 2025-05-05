import { getFormattedAmount } from '@zonofi/common';
import { MappingStatusTag } from '@zonofi/seller-components';
import {
  BulkImportDataRecord,
  BulkImportStatus,
  ColumnConfig,
  getPaginationKey,
  useAppSelector,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  CFA_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export const useERPProductsPreview = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const uploadBatchId = params.get('uploadBatchId');
  const pagination = useAppSelector(getPaginationKey);
  const [isProcessing, setIsProcessing] = useState(true);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);

  const [uploadBatchDetailsAPI, uploadBatchDetailsAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [updateUploadBatchAPI, updateUploadBatchAPIResponse] =
    useErpUploadBatchUpdateMutation();

  const onCompleteProcessing = () => {
    setIsProcessing(false);
  };

  const onClickUpdateUploadBatch = () => {
    const records = uploadBatchDetailsAPIResponse?.data?.records?.filter(
      (item) => selectedRowIds.includes(item?.id)
    );
    const body =
      records
        ?.filter((item) => !defaultItemsToBeProcessedIds.includes(item?.id))
        ?.map((item) => {
          return {
            id: item?.id,
            phone: item?.phone,
            distributorCode: item?.distributorCode,
            customerDetails_companyName: item?.customerDetails_companyName,
            mapping_status: item?.mapping_status,
            mapping_criteria: item?.mapping_criteria,
            mapping_selected: item?.mapping_selected,
            toBeProcessed: true,
          };
        }) || [];
    defaultItemsToBeProcessedIds.forEach((id) => {
      if (!selectedRowIds.includes(id)) {
        const item = uploadBatchDetailsAPIResponse?.data?.records?.find(
          (i) => i?.id === id
        );
        if (item) {
          body.push({
            id: item?.id,
            phone: item?.phone,
            distributorCode: item?.distributorCode,
            customerDetails_companyName: item?.customerDetails_companyName,
            mapping_status: item?.mapping_status,
            mapping_criteria: item?.mapping_criteria,
            mapping_selected: item?.mapping_selected,
            toBeProcessed: false,
          });
        }
      }
    });
    updateUploadBatchAPI({
      uploadBatchId: uploadBatchId || '',
      body: body,
      params: {
        isConfirmed: true,
      },
    });
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const erpProductColumnConfig: Record<any, ColumnConfig> = {
    update: { name: 'Update Data', field: 'component' },
    productName: { name: 'Product Name' },
    sku: { name: 'SKU' },
    sellingPrice: { name: 'Selling Price', alignment: 'flex-end' },
    mappingStatus: { name: 'Mapping Status' },
  };

  const columns = useReactTableCell(
    erpProductColumnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    {
      handleCheckboxClick: () => {
        if (
          selectedRowIds.length ===
          uploadBatchDetailsAPIResponse?.data?.records?.length
        ) {
          setSelectedRowIds([]);
        } else {
          setSelectedRowIds(
            uploadBatchDetailsAPIResponse?.data?.records?.map(
              (x: any) => x?.id
            ) ?? []
          );
        }
      },
      checkboxIcon:
        selectedRowIds.length ===
        uploadBatchDetailsAPIResponse?.data?.records?.length
          ? SHARED_SVGS.CheckBoxZonoBlue
          : SHARED_SVGS.CheckBoxDefault,
    }
  );

  const getMappingBasedOnText = (key: string) => {
    const getKey = () => {
      switch (key) {
        case 'SKU':
          return 'Sku';
        case 'PRODUCT_NAME':
          return 'Product Name';
        case 'DOC_NUMBER':
          return 'Doc Number';
        default:
          return '';
      }
    };
    if (!key) {
      return <></>;
    }

    if (key === 'NEW') {
      return (
        <span
          style={{ color: '#414854' }}
          className="seller-font-size-small primary-font-italic"
        >
          We will add as new product
        </span>
      );
    }

    return (
      <span
        style={{ color: '#414854' }}
        className="seller-font-size-small primary-font-italic"
      >
        Mapping based on{' '}
        <span style={theme.fontConfig.semiBoldItalic}>{getKey()}</span>
      </span>
    );
  };

  const isBatchEditable = useMemo(() => {
    if (
      uploadBatchDetailsAPIResponse?.data?.status === BulkImportStatus.ANALYSED
    ) {
      return true;
    }
    return false;
  }, [uploadBatchDetailsAPIResponse]);

  const defaultItemsToBeProcessedIds = useMemo(() => {
    return (
      uploadBatchDetailsAPIResponse?.data?.records
        ?.filter((item) => item?.toBeProcessed)
        ?.map((item) => item?.id) ?? []
    );
  }, [uploadBatchDetailsAPIResponse?.data?.records]);

  const toggleSelection = (id: string) => {
    if (!id) return;
    if (selectedRowIds.includes(id)) {
      setSelectedRowIds(selectedRowIds.filter((row) => row !== id));
    } else {
      setSelectedRowIds([...selectedRowIds, id]);
    }
  };

  const renderCheckbox = (item: BulkImportDataRecord, disabled: boolean) => {
    let onCheck = undefined;
    let opacity = 0.5;
    if (isBatchEditable) {
      onCheck = () => toggleSelection(item?.id);
      opacity = 1;
    }
    return (
      <img
        alt="checkbox"
        className="erp-sync-checkbox"
        src={
          selectedRowIds.includes(item?.id)
            ? SHARED_SVGS.CheckBoxZonoBlue
            : SHARED_SVGS.CheckBoxDefault
        }
        onClick={onCheck}
        style={{
          padding: '0px 32px',
          opacity: opacity,
        }}
      />
    );
  };

  const getData = useCallback(() => {
    return uploadBatchDetailsAPIResponse?.data?.records?.map((item) => {
      return {
        update: renderCheckbox(item, false),
        productName: item?.name,
        sku: item?.parentSku,
        sellingPrice: getFormattedAmount(item?.productVariants_listPrice / 100),
        mappingStatus: (
          <MappingStatusTag
            status={
              item?.mapping_status === 'MAPPING_NOT_FOUND'
                ? 'NEW'
                : item?.mapping_status
            }
            entity="PRODUCT"
            subText={getMappingBasedOnText(
              item?.mapping_criteria?.criteria || ''
            )}
          />
        ),
      };
    });
  }, [uploadBatchDetailsAPIResponse, isBatchEditable, selectedRowIds]);

  useEffect(() => {
    if (uploadBatchId && !isProcessing) {
      uploadBatchDetailsAPI({
        uploadBatchId: uploadBatchId || '',
        params: {
          entity: 'PRODUCT_MASTER',
          pageNo: pageNo,
          pageSize: pageSize,
        },
        body: {
          in: {},
        },
      });
    }
  }, [uploadBatchId, pageSize, pageNo, isProcessing]);

  useEffect(() => {
    if (defaultItemsToBeProcessedIds.length) {
      setSelectedRowIds((prev) =>
        Array.from(new Set([...defaultItemsToBeProcessedIds, ...prev]))
      );
    }
  }, [defaultItemsToBeProcessedIds]);

  useEffect(() => {
    if (updateUploadBatchAPIResponse?.isSuccess) {
      navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST, {
        state: {
          showBulkUploadSuccessModal: true,
        },
      });
    }
  }, [updateUploadBatchAPIResponse]);

  console.log('selectedRowIds: ', selectedRowIds);

  return {
    isProcessing,
    uploadBatchId,
    onCompleteProcessing,
    uploadBatchDetailsAPIResponse,
    pageNo,
    setPageNo,
    setPageSize,
    pageSize,
    pagination,
    onSelectPage,
    columns,
    getData,
    onClickUpdateUploadBatch,
    updateUploadBatchAPIResponse,
  };
};
