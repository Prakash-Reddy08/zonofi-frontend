import React, { useContext, useEffect, useState } from 'react';
import {
  ColumnConfig,
  ListErpUploadsResponse,
  ListErpUploadsStatus,
  getPaginationKey,
  getWorkspaceId,
  useAppSelector,
  useDownloadErpUploadedFileMutation,
  useListErpUploadsMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { ALL_ROUTES, ThemeContext } from '@zonofi/shared';
import Popup from 'reactjs-popup';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { TailSpin } from 'react-loader-spinner';
import { isNull } from 'lodash';

const mastersToCode = {
  PRODUCT_MASTER: 'Product',
  CUSTOMER_MASTER: 'Customer',
  INVOICE_INBOUND: 'Invoice',
  LEDGER_MASTER: 'Ledger',
};

export const useErpDataSyncList = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);

  const [listErpUploadsAPI, listErpUploadsAPIResponse] =
    useListErpUploadsMutation();
  const [downloadFileAPI, downloadFileAPIResponse] =
    useDownloadErpUploadedFileMutation();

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

  const columnConfig: Record<any, ColumnConfig> = {
    sNo: {
      name: 'S. No.',
    },
    fileName: {
      name: 'File Name',
      field: 'NavigateLink',
    },
    createdData: {
      name: 'Time of Upload',
    },
    taskType: {
      name: 'Task Type',
    },
    numberOfRecords: {
      name: 'No. of Records',
      alignment: 'flex-end',
    },
    numberOfProcessedRecords: {
      name: 'Processed',
      alignment: 'flex-end',
    },
    // numberOfUploadedRecords: {
    //   name: 'Uploaded',
    //   alignment: 'flex-end',
    // },
    notProcessed: {
      name: 'Not Processed',
      alignment: 'flex-end',
    },
    numberOfFailedRecords: {
      name: 'Failed',
      alignment: 'flex-end',
    },
    status: {
      name: 'Task Status',
      alignment: 'center',
    },
    action: {
      name: '',
      field: 'component',
      alignment: 'center',
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getData = (data: ListErpUploadsResponse) => {
    return data?.records?.map((item, index) => {
      let isActive = true;
      if (
        (!isNull(item?.status) &&
          item?.status === ListErpUploadsStatus.PREPARING) ||
        item?.status === ListErpUploadsStatus.COLUMN_MAPPING_FOUND
      ) {
        isActive = false;
      }

      const columnMappingFailed =
        item?.status === ListErpUploadsStatus.COLUMN_MAPPING_NOT_FOUND &&
        !isNull(item?.status);

      const params = new URLSearchParams();
      let masters = item?.columnMappingDetails?.mastersWithNoColumnMapping?.map(
        (i) => {
          return mastersToCode?.[i];
        }
      );
      params?.append('masters', masters?.join(','));
      params?.append('erpSyncBatchId', item?.id);
      return {
        sNo: listErpUploadsAPIResponse?.data?.startRecord + index,
        fileName: {
          title: item?.fileName ? item?.fileName : '<Not Available>',
          isHyperLink: isActive || columnMappingFailed ? true : false,
          navigate: () => {
            columnMappingFailed
              ? navigate(
                  `${
                    ALL_ROUTES.ERP_UPLOAD_BATCH_COLUMN_MAPPING.path
                  }?${params?.toString()}`
                )
              : isActive
              ? navigate(
                  `${ALL_ROUTES.ERP_UPLOAD_BATCH_DETAILS.path}?batchId=${item?.id}&status=${item?.status}`
                )
              : null;
          },
        },
        createdData: moment(item?.createdAt).format('DD/MM/YYYY,  hh:mm a'),
        taskType: item?.sync_type === 'Manual' ? 'File Upload' : 'Automatic',
        numberOfRecords: item?.totalRecords,
        numberOfProcessedRecords: item?.processedRecords,
        // numberOfUploadedRecords: 0,
        numberOfFailedRecords: item?.failedRecords,
        notProcessed: item?.notProcessedRecords,
        status: item?.status ? getStatusTag(item?.status) : '-',
        action: (
          <div className="erp-data-sync-list-download-btn">
            {downloadFileAPIResponse?.originalArgs?.id === item?.id &&
            downloadFileAPIResponse?.isLoading ? (
              <TailSpin
                height={18}
                width={18}
                wrapperStyle={{
                  padding: '8px',
                }}
              />
            ) : (
              <img
                onClick={() => onDownloadFile(item?.id)}
                src={Z_SVGS.DownloadGrey}
                className="erp-data-sync-list-download"
              />
            )}
          </div>
        ),
      };
    });
  };

  const onRefreshList = () => {
    listErpUploadsAPI({
      workspaceId,
      params: {
        pageNo: pageNo,
        pageSize: pageSize,
      },
    });
  };

  const onDownloadFile = (id) => {
    downloadFileAPI({
      id: id,
      params: {
        sellerWorkspaceId: workspaceId,
        sendSSE: false,
      },
    });
  };

  useEffect(() => {
    listErpUploadsAPI({
      workspaceId,
      params: {
        pageNo: pageNo,
        pageSize: pageSize,
      },
    });
  }, [pageNo, pageSize]);

  useEffect(() => {
    if (
      downloadFileAPIResponse?.isSuccess &&
      downloadFileAPIResponse?.data?.signedUrl?.signedURL
    ) {
      window.open(downloadFileAPIResponse?.data?.signedUrl?.signedURL);
    }
  }, [downloadFileAPIResponse]);

  return {
    listErpUploadsAPIResponse,
    columns,
    getData,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    onRefreshList,
  };
};
