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
      case ListErpUploadsStatus.PREPARING:
      case ListErpUploadsStatus.CONFIRMED:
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
            READY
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
    numberOfUploadedRecords: {
      name: 'Uploaded',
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
      const isActive =
        item?.status === ListErpUploadsStatus.COMPLETED ||
        item?.status === ListErpUploadsStatus.READY_TO_PROCESS;
      return {
        sNo: index + 1,
        fileName: {
          title: item?.fileName ? item?.fileName : '<Not Available>',
          isHyperLink: isActive ? true : false,
          navigate: () => {
            isActive
              ? navigate(
                  `${ALL_ROUTES.ERP_UPLOAD_BATCH_DETAILS.path}?batchId=${item?.id}`
                )
              : null;
          },
        },
        createdData: moment(item?.createdAt).format('DD/MM/YYYY,  hh:mm a'),
        taskType: item?.sync_type === 'Manual' ? 'File Upload' : 'Automatic',
        numberOfRecords: item?.totalRecords,
        numberOfProcessedRecords: item?.processedRecords,
        numberOfUploadedRecords: 0,
        numberOfFailedRecords: item?.failedRecords,
        status: item?.status ? getStatusTag(item?.status) : '-',
        action: <></>,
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

  const onDownloadFile = () => {
    downloadFileAPI({
      id: '',
      params: {
        sellerWorkspaceId: '',
        sendSSE: false
      }
    })
  }

  useEffect(() => {
    listErpUploadsAPI({
      workspaceId,
      params: {
        pageNo: pageNo,
        pageSize: pageSize,
      },
    });
  }, [pageNo, pageSize]);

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
