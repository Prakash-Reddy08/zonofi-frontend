import React, { useEffect } from 'react';
import {
  getWorkspace,
  ListErpUploadsStatus,
  useAppSelector,
  useErpUploadBatchDetailsMutation,
  useLazyGetBulkImportDataQuery,
  useLazyGetuploadedFileDataQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { useContext, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { orderUploadBatchDetailsConfig } from '../order-upload-batch-details-table-config';
import { MasterEnum } from '../../ERPDataSyncPreview/model';

export const useErpOrderUploadBatchDetails = () => {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const workspaceDetails = useAppSelector(getWorkspace);
  const companyCode = workspaceDetails?.code;
  const [getUploadedFileData, fileDataResponse] =
    useLazyGetuploadedFileDataQuery();
  const [params] = useSearchParams();
  const batchId = params.get('batchId');
  const status = params.get('status');
  const fileName = params.get('fileName');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [fetchRecordsAPI, fetchRecordsAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [erpBatchDetailsAPI, erpBatchDetailsAPIResponse] =
    useErpUploadBatchDetailsMutation();
  const columns = useReactTableCell(orderUploadBatchDetailsConfig);
  const onSetPageNo = (pageNumber: number) => {
    setPageNo(pageNumber);
  };
  const onSetPageSize = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };
  const getStatusTag = (status: ListErpUploadsStatus) => {
    switch (status) {
      case ListErpUploadsStatus.COLUMN_MAPPING_NOT_FOUND:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            COLUMN MAPPING NOT FOUND
          </span>
        );
      case ListErpUploadsStatus.COLUMN_MAPPING_FOUND:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            COLUMN MAPPING FOUND
          </span>
        );
      case ListErpUploadsStatus.PREPARING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            PREPARING
          </span>
        );
      case ListErpUploadsStatus.CONFIRMED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            CONFIRMED
          </span>
        );
      case ListErpUploadsStatus.PROCESSING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.READY_TO_PROCESS:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            READY TO PROCESS
          </span>
        );
      case ListErpUploadsStatus.COMPLETED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            COMPLETED
          </span>
        );
      case ListErpUploadsStatus.FAILED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#c936311a',
              borderRadius: 4,
              color: '#c93631',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            FAILED
          </span>
        );
      default:
        return <>-</>;
    }
  };
  const onClickBack = () => {
    navigate(-1);
  };
  const onDownload = () => {
    getUploadedFileData({
      uploadBatchId: batchId,
      companyCode,
    });
  };
  useEffect(() => {
    if (
      erpBatchDetailsAPIResponse?.isSuccess &&
      erpBatchDetailsAPIResponse?.data
    ) {
      const uploadBatchId = erpBatchDetailsAPIResponse?.data?.records?.find(
        (i) => {
          return i.entity === MasterEnum.CART_INBOUND;
        }
      )?.id;
      fetchRecordsAPI({
        uploadBatchId,
        params: {
          entity: MasterEnum.CART_INBOUND,
          pageNo,
          pageSize: pageSize,
        },
      });
    }
  }, [pageNo, erpBatchDetailsAPIResponse, pageSize]);

  useEffect(() => {
    erpBatchDetailsAPI({
      erpBatchId: batchId,
      params: {
        pageNo: 1,
        pageSize: 20,
      },
    });
  }, [batchId]);

  const getColumnData = () => {
    return fetchRecordsAPIResponse?.data?.records?.map((item, index) => {
      const sNo = fetchRecordsAPIResponse?.data?.startRecord + index;
      let skuCount = 0;
      try {
        skuCount = JSON.parse(item?.itemList)?.length;
      } catch (error) {
        console.log(error);
      }
      return {
        sNo: sNo,
        orderedDate: item?.orderDate || '-',
        orderNo: {
          title: item?.refOrderNumber || '<Not Available>',
          isHyperLink: false,
          navigate: () => {},
        },
        customerName: {
          companyName: item?.CompanyName || item?.customerName || '-',
          profilePic: '',
          name: item?.customerName || '-',
          status: '',
          onClick: () => {},
          textOverflowLimit: 25,
        },
        status: getStatusTag(ListErpUploadsStatus.COMPLETED),
        skuCount: skuCount,
        netOrderValue: '-',
        tags: item?.tag ? (item?.tag === 'AM' ? 'Morning' : 'Evening') : '-',
      };
    });
  };
  return {
    onClickBack,
    getStatusTag,
    pageNo,
    pageSize,
    onSetPageNo,
    onSetPageSize,
    columns,
    getColumnData,
    fetchRecordsAPIResponse,
    status,
    fileName,
    onDownload,
    erpBatchDetailsAPIResponse,
  };
};
