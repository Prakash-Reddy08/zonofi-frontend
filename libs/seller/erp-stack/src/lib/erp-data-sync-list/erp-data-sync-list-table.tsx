import React from 'react';
import './erp-data-sync-table.scss';
import {
  ListErpUploadsResponse,
  ListErpUploadsResponseUploadBatch,
  ListErpUploadsStatus,
  mastersToCode,
} from '@zonofi/seller-rtk-store';
import { isNull } from 'lodash';
import moment from 'moment';
import { ALL_ROUTES } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { TailSpin } from 'react-loader-spinner';
import { ZoTooltip } from '@zonofi/zo-components';

interface ERPDataSyncListTableProps {
  data: ListErpUploadsResponse;
  getStatusTag: (status: ListErpUploadsStatus) => any;
  onDownloadFile: (id: string) => void;
  downloadFileAPIResponse: any;
}

export const ERPDataSyncListTable: React.FC<ERPDataSyncListTableProps> = ({
  data,
  getStatusTag,
  onDownloadFile,
  downloadFileAPIResponse,
}) => {
  const navigate = useNavigate();

  console.log('data', data);

  return (
    <div className="erp-data-sync-list-table-container">
      <table className="erp-data-sync-list-table primary-font-regular">
        <thead>
          <tr className=" primary-font-semibold">
            <th id="generic-table-header-text">S.no</th>
            <th id="generic-table-header-text">File Name</th>
            <th id="generic-table-header-text">Total Records</th>
            <th id="generic-table-header-text">Master</th>
            <th id="generic-table-header-text">
              <ZoTooltip
                title="Processed"
                hideIcon={true}
                placement="left"
                className="erp-tooltip-container"
              >
                <img src={Z_SVGS.ERPNotProcessed} />
              </ZoTooltip>
            </th>
            <th id="generic-table-header-text">
              <ZoTooltip
                title="Not Processed"
                hideIcon={true}
                placement="bottom"
                className="erp-tooltip-container"
              >
                <img src={Z_SVGS.ERPSuccess} />
              </ZoTooltip>
            </th>
            <th id="generic-table-header-text">
              <ZoTooltip
                title="Failed"
                hideIcon={true}
                placement="right"
                className="erp-tooltip-container"
              >
                <img src={Z_SVGS.ERPFailed} />
              </ZoTooltip>
            </th>
            <th id="generic-table-header-text">Total</th>
            <th id="generic-table-header-text">Status</th>
            <th id="generic-table-header-text">Task Status</th>
            <th id="generic-table-header-text">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.records?.map((row, idx) => {
            let rowSpan = row?.uploadBatches?.length || 1;
            let isActive = true;
            if (
              (!isNull(row?.status) &&
                row?.status === ListErpUploadsStatus.PREPARING) ||
              row?.status === ListErpUploadsStatus.COLUMN_MAPPING_FOUND ||
              row?.status === ListErpUploadsStatus.EMPTY
            ) {
              isActive = false;
            }

            const columnMappingFailed =
              row?.status === ListErpUploadsStatus.COLUMN_MAPPING_NOT_FOUND &&
              !isNull(row?.status);

            const params = new URLSearchParams();
            let masters =
              row?.columnMappingDetails?.mastersWithNoColumnMapping?.map(
                (i) => {
                  return mastersToCode?.[i];
                }
              );
            params?.append('masters', masters?.join(','));
            params?.append('erpSyncBatchId', row?.id);
            return (
              <>
                <tr key={idx}>
                  <td
                    className="erp-data-sync-list-table-text-left "
                    rowSpan={rowSpan}
                  >
                    {data?.startRecord + idx}
                  </td>
                  <td
                    className="erp-data-sync-list-table-text-left "
                    rowSpan={rowSpan}
                  >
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
                              `${ALL_ROUTES.ERP_UPLOAD_BATCH_DETAILS.path}?batchId=${row?.id}&status=${row?.status}`
                            )
                          : null;
                      }}
                    >
                      <div className="seller-font-size-regular erp-data-sync-list-filename-subheading">
                        <span>
                          {row?.sync_type === 'Manual'
                            ? 'File Upload'
                            : 'Automatic'}
                        </span>
                        <span>|</span>
                        <span>
                          {moment(row?.createdAt).format(
                            'DD/MM/YYYY,  hh:mm a'
                          )}
                        </span>
                      </div>
                      <span
                        className={`seller-font-size-medium ${
                          isActive || columnMappingFailed
                            ? 'erp-data-sync-list-filename-title-active'
                            : 'erp-data-sync-list-filename-title'
                        }`}
                      >
                        {row?.fileName ? row?.fileName : '<Not Available>'}
                      </span>
                    </div>
                  </td>
                  <td rowSpan={rowSpan}>{row.totalRecords}</td>
                  <td className="erp-data-sync-list-table-gray-text">
                    {mastersToCode?.[row?.uploadBatches?.[0]?.entity]}
                  </td>
                  <td className="erp-data-sync-list-table-gray-text">
                    {row?.uploadBatches?.[0]?.processedRecords || '-'}
                  </td>
                  <td className="erp-data-sync-list-table-gray-text">
                    {row?.uploadBatches?.[0]?.notProcessedRecords || '-'}
                  </td>
                  <td className="erp-data-sync-list-table-gray-text">
                    {row?.uploadBatches?.[0]?.failedRecords || '-'}
                  </td>
                  <td className="erp-data-sync-list-table-gray-text">
                    {row?.uploadBatches?.[0]?.totalRecords || '-'}
                  </td>
                  <td>
                    {row?.uploadBatches?.[0]?.status
                      ? getUploadBatchStatusTag(row?.uploadBatches?.[0])
                      : '-'}
                  </td>
                  <td rowSpan={rowSpan}>
                    <span>{row?.status ? getStatusTag(row?.status) : '-'}</span>
                  </td>
                  <td rowSpan={rowSpan}>
                    <div className="erp-data-sync-list-download-btn">
                      {downloadFileAPIResponse?.originalArgs?.id === row?.id &&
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
                          onClick={() => onDownloadFile(row?.id)}
                          src={Z_SVGS.DownloadGrey}
                          className="erp-data-sync-list-download"
                        />
                      )}
                    </div>
                  </td>
                </tr>
                {row?.uploadBatches?.slice(1).map((batch, batchIdx) => (
                  <tr key={`${idx}-${batchIdx}`}>
                    <td className="erp-data-sync-list-table-gray-text">
                      {mastersToCode?.[batch.entity]}
                    </td>
                    <td className="erp-data-sync-list-table-gray-text">
                      {batch.processedRecords || '-'}
                    </td>
                    <td className="erp-data-sync-list-table-gray-text">
                      {batch.notProcessedRecords || '-'}
                    </td>
                    <td className="erp-data-sync-list-table-gray-text">
                      {batch.failedRecords || '-'}
                    </td>
                    <td className="erp-data-sync-list-table-gray-text">
                      {batch.totalRecords || '-'}
                    </td>
                    <td>
                      {batch.status ? getUploadBatchStatusTag(batch) : '-'}
                    </td>
                  </tr>
                ))}
              </>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export const getUploadBatchStatusTag = (
  batch: ListErpUploadsResponseUploadBatch
) => {
  const statusMap = {
    [ListErpUploadsStatus.COLUMN_MAPPING_NOT_FOUND]: {
      text: 'COLUMN MAPPING NOT FOUND',
      bgColor: '#5100C61A',
      textColor: '#5100C6',
    },
    [ListErpUploadsStatus.COLUMN_MAPPING_FOUND]: {
      text: 'COLUMN MAPPING FOUND',
      bgColor: '#4F9E521A',
      textColor: '#4F9E52',
    },
    [ListErpUploadsStatus.ANALYSED]: {
      text: 'ANALYSED',
      bgColor: '#4F9E521A',
      textColor: '#4F9E52',
    },
    [ListErpUploadsStatus.PREPARING]: {
      text: 'PREPARING',
      bgColor: '#5100C61A',
      textColor: '#5100C6',
    },
    [ListErpUploadsStatus.PROCESSING]: {
      text: 'PROCESSING',
      bgColor: '#5100C61A',
      textColor: '#5100C6',
    },
    [ListErpUploadsStatus.READY_TO_PROCESS]: {
      text: 'READY TO PROCESS',
      bgColor: '#4F9E521A',
      textColor: '#4F9E52',
    },
    [ListErpUploadsStatus.TRANSFORMED]: {
      text: 'TRANSFORMED',
      bgColor: '#5100C61A',
      textColor: '#5100C6',
    },
    [ListErpUploadsStatus.COMPLETED]: {
      text: 'COMPLETED',
      bgColor: '#4F9E521A',
      textColor: '#4F9E52',
    },
    [ListErpUploadsStatus.CONFIRMED]: {
      text: 'CONFIRMED',
      bgColor: '#5100C61A',
      textColor: '#5100C6',
    },
    [ListErpUploadsStatus.FAILED]: {
      text: 'FAILED',
      bgColor: '#c936311a',
      textColor: '#c93631',
    },
  };

  let statusData = statusMap[batch?.status] || {
    text: '-',
    bgColor: '#fff',
    textColor: '#000',
  };

  if (batch?.msgsAheadInQueue > 0) {
    statusData.text = `In Queue: ${batch?.msgsAheadInQueue}`;
    statusData.bgColor = '#fff';
    statusData.textColor = '#595959';
  }

  return (
    <span
      style={{
        padding: '4px 7px',
        backgroundColor: statusData.bgColor,
        borderRadius: 4,
        color: statusData.textColor,
      }}
      className="primary-font-regular seller-font-size-small"
    >
      {statusData.text}
    </span>
  );
};
