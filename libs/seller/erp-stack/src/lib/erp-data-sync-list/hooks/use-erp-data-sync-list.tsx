import React, { useContext, useEffect, useState } from 'react';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import {
  ColumnConfig,
  ListErpUploadsResponse,
  ListErpUploadsStatus,
  getPaginationKey,
  getToken,
  getWorkspaceId,
  mastersToCode,
  useAppSelector,
  useDownloadErpUploadedFileMutation,
  useListErpUploadsMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { ALL_ROUTES, TexWithTruncate, ThemeContext } from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { TailSpin } from 'react-loader-spinner';
import { isNull } from 'lodash';
import { fetchEventSource } from '@microsoft/fetch-event-source';
import { getConfigValue } from '@zonofi/common';

export interface ERPEventResponse {
  sellerWorkspaceId: string;
  data: Data;
}

export interface Data {
  fileName: string;
  workspaceId: string;
  erpSyncBatchId: string;
  message: string;
  requestId: string;
}

export const useErpDataSyncList = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);
  const accessToken = useAppSelector(getToken);

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);
  const [openConfigModal, setOpenConfigModal] = useState(false);

  const [listErpUploadsAPI, listErpUploadsAPIResponse] =
    useListErpUploadsMutation();
  const [downloadFileAPI, downloadFileAPIResponse] =
    useDownloadErpUploadedFileMutation();

  const toggleConfigModal = () => {
    setOpenConfigModal(!openConfigModal);

    const customBatch = listErpUploadsAPIResponse?.data?.records?.find(
      (i) => i?.erpSystemCode === 'CUSTOM'
    );

    let latestErpId = customBatch?.id;
    const currentPath = window.location.pathname;

    const params = new URLSearchParams(window.location.search);
    if (!openConfigModal && latestErpId) {
      params.set('id', latestErpId);
      navigate(`${currentPath}?${params.toString()}`);
    } else {
      navigate(currentPath);
    }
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
            }}
            className="primary-font-semibold seller-font-size-small"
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
            }}
            className="primary-font-semibold seller-font-size-small"
          >
            COLUMN MAPPING FOUND
          </span>
        );
      case ListErpUploadsStatus.PREPARING:
      case ListErpUploadsStatus.WAITING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
            }}
            className="primary-font-semibold seller-font-size-small"
          >
            {status}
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
            }}
            className="primary-font-semibold seller-font-size-small"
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
            }}
            className="primary-font-semibold seller-font-size-small"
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
            }}
            className="primary-font-semibold seller-font-size-small"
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
            }}
            className="primary-font-semibold seller-font-size-small"
          >
            COMPLETED
          </span>
        );
      case ListErpUploadsStatus.FAILED:
      case ListErpUploadsStatus.NO_DATA_FOUND:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#c936311a',
              borderRadius: 4,
              color: '#c93631',
            }}
            className="primary-font-semibold seller-font-size-small"
          >
            {status.replace(/_/g, ' ')}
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
      field: 'component',
    },
    // createdData: {
    //   name: 'Time of Upload',
    // },
    // taskType: {
    //   name: 'Task Type',
    // },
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
        item?.status === ListErpUploadsStatus.COLUMN_MAPPING_FOUND ||
        item?.status === ListErpUploadsStatus.EMPTY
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
        fileName: (
          <div
            className="erp-data-sync-list-filename  primary-font-regular"
            onClick={() => {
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
            }}
          >
            <span
              className={`seller-font-size-medium ${
                isActive || columnMappingFailed
                  ? 'erp-data-sync-list-filename-title-active'
                  : 'erp-data-sync-list-filename-title'
              }`}
            >
              {item?.fileName ? item?.fileName : '<Not Available>'}
            </span>
            <div className="seller-font-size-small erp-data-sync-list-filename-subheading">
              <span>
                {item?.sync_type === 'Manual' ? 'File Upload' : 'Automatic'}
              </span>
              <span>|</span>
              <span>
                {moment(item?.createdAt).format('DD/MM/YYYY,  hh:mm a')}
              </span>
            </div>
          </div>
        ),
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
    if (downloadFileAPIResponse?.isSuccess) {
      const filesData = downloadFileAPIResponse?.data;
      const isTally =
        (filesData[0]?.url?.includes('tally') || filesData?.length < 2) ??
        false;
      if (isTally) {
        const filesData = downloadFileAPIResponse?.data;
        // Each file
        if (filesData?.length) {
          Promise.all(
            filesData.map(async (fileData) => {
              if (!fileData?.url) return;

              // Fetch the file first
              const response = await fetch(fileData.url);
              const blob = await response.blob();

              // Create object URL for download
              const link = document.createElement('a');
              link.href = URL.createObjectURL(blob);
              link.download =
                fileData.fileName ||
                `${downloadFileAPIResponse?.originalArgs?.id}`;
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);

              // Revoke URL after download
              URL.revokeObjectURL(link.href);
            })
          )
            .then(() => {
              console.log('✅ All files have been downloaded');
            })
            .catch((err) => {
              console.error('❌ Error downloading files', err);
            });
        }
      } else {
        // ZIP File
        if (filesData?.length) {
          const zip = new JSZip();

          Promise.all(
            filesData.map(async (fileData, index) => {
              if (!fileData?.url) return;

              // Fetch file
              const response = await fetch(fileData.url);
              const blob = await response.blob();

              // Ensure unique filename
              let fileName =
                fileData.fileName ||
                `${
                  downloadFileAPIResponse?.originalArgs?.id || 'file'
                }_${index}`;

              // Add to zip
              zip.file(fileName, blob);
            })
          )
            .then(() => {
              // Only generate once all files are added
              return zip.generateAsync({ type: 'blob' });
            })
            .then((content) => {
              saveAs(content, 'files.zip');
            })
            .catch((err) => {
              console.error('❌ Error creating ZIP', err);
            });
        }
      }
    }
  }, [downloadFileAPIResponse]);

  useEffect(() => {
    console.log('useEffect running');
    let ctrl = new AbortController();
    const fetchData = async () => {
      try {
        await fetchEventSource(
          getConfigValue('API_ENDPOINT') +
            'communication-v2/api/sse/listen?sellerWorkspaceId=' +
            workspaceId,
          {
            headers: {
              Accept: 'text/event-stream',
              Authorization: 'Bearer ' + accessToken,
            },
            signal: ctrl.signal,
            onopen: async (res) => {
              console.log('connection established');
              console.log('res: ', res);
              const contentType = res.headers.get('content-type');
              console.log('contentType: ', contentType);
              if (!contentType && !contentType?.includes('text/event-stream')) {
                console.log('Content type is not event stream');
                console.log('aborting connection');
                ctrl.abort();
              }
            },
            onmessage(event) {
              console.log('received event');
              console.log('event: ', event);
              console.log('event.data: ', event?.data);
              if (!event?.data?.length) {
                return;
              }
              const eventResponse: ERPEventResponse = JSON.parse(event?.data);
              // const eventResponse: ERPEventResponse = JSON.parse(event?.data);

              console.log('eventResponse: ', eventResponse);
              onRefreshList();
            },
            onclose() {
              console.log('Connection closed by the server');
              console.log('aborting connection');
              ctrl.abort();
              // New instance of ctrl will discard the earlier connection completely
              ctrl = new AbortController();
            },
            onerror(err) {
              console.log('onerror triggered');
              console.log('err', err);
              throw new Error(err);
            },
          }
        );
      } catch (error) {
        console.log('error: ', error);
        console.log('aborting connection');
        ctrl.abort();
        // New instance of ctrl will discard the earlier connection completely
        ctrl = new AbortController();
        // fetchData();
      }
    };

    fetchData();

    return () => {
      console.log('aborting connection');
      ctrl.abort();
    };
  }, []);

  return {
    listErpUploadsAPIResponse,
    columns,
    getData,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    onRefreshList,
    openConfigModal,
    toggleConfigModal,
    getStatusTag,
    onDownloadFile,
    downloadFileAPIResponse,
  };
};
