import React, { useContext, useEffect, useState } from 'react';
import {
  ColumnConfig,
  ListErpUploadsResponse,
  ListErpUploadsStatus,
  getPaginationKey,
  getWorkspaceId,
  useAppSelector,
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

  const getStatusTag = (status: ListErpUploadsStatus) => {
    switch (status) {
      case ListErpUploadsStatus.PREPARING:
      case ListErpUploadsStatus.CONFIRMED:
      case ListErpUploadsStatus.READY_TO_PROCESS:
      case ListErpUploadsStatus.PROCESSING:
        return (
          <div
            style={{
              padding: 2,
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              paddingLeft: 4,
              paddingRight: 4,
              ...theme.fontConfig.bold,
            }}
          >
            <span style={{ color: '#5100C6', fontSize: 10 }}>PROCESSING</span>
          </div>
        );
      case ListErpUploadsStatus.COMPLETED:
        return (
          <div
            style={{
              padding: 2,
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              paddingLeft: 4,
              paddingRight: 4,
              ...theme.fontConfig.bold,
            }}
          >
            <span style={{ color: '#4F9E52', fontSize: 10 }}>SUCCESSFUL</span>
          </div>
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
      return {
        sNo: index + 1,
        fileName: {
          title: item?.fileName ? item?.fileName : '<Not Available>',
          isHyperLink: true,
          navigate: () => {
            navigate(
              `${ALL_ROUTES.ERP_UPLOAD_BATCH_DETAILS.path}?batchId=${item?.id}`
            );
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
  };
};
