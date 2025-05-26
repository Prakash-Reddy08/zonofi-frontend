import React, { useMemo } from 'react';
import './erp-data-sync-table.scss';
import {
  ListErpUploadsResponse,
  ListErpUploadsStatus,
  mastersToCode,
} from '@zonofi/seller-rtk-store';
import { isNull } from 'lodash';
import moment from 'moment';
import { ALL_ROUTES } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { Z_SVGS } from '@zonofi/seller-design-system';

interface ERPDataSyncListTableProps {
  data: ListErpUploadsResponse;
  getStatusTag: (status: ListErpUploadsStatus) => any;
}

enum MasterEnum {
  'BATCH_MASTER' = 'BATCH_MASTER',
  'CFA_MASTER' = 'CFA_MASTER',
  'CUSTOMER_MASTER' = 'CUSTOMER_MASTER',
  'DIVISION_MASTER' = 'DIVISION_MASTER',
  'HEADER_DIVISION_MASTER' = 'Head HEADER_DIVISION_MASTER',
  'PRODUCT_MASTER' = 'PRODUCT_MASTER',
  'LEDGER_DETAILS' = 'LEDGER_DETAILS',
  'ORDER_INBOUND' = 'ORDER_INBOUND',
  'RETURN_ORDER_INBOUND' = 'RETURN_ORDER_INBOUND',
  'INVOICE_INBOUND' = 'INVOICE_INBOUND',
  'PRICE_LIST' = 'PRICE_LIST',
  'CART_INBOUND' = 'CART_INBOUND',
}

export const ERPDataSyncListTable: React.FC<ERPDataSyncListTableProps> = ({
  data,
  getStatusTag,
}) => {
  const navigate = useNavigate();

  const dataRows = useMemo(() => {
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

      const customerData = item?.uploadBatches?.filter(
        (i) => i?.entity === MasterEnum.CUSTOMER_MASTER
      )?.[0];
      const productData = item?.uploadBatches?.filter(
        (i) => i?.entity === MasterEnum.PRODUCT_MASTER
      )?.[0];
      const invoiceData = item?.uploadBatches?.filter(
        (i) => i?.entity === MasterEnum.INVOICE_INBOUND
      )?.[0];
      const ledgerData = item?.uploadBatches?.filter(
        (i) => i?.entity === MasterEnum.LEDGER_DETAILS
      )?.[0];

      return {
        sno: data?.startRecord + index,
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
        uploadedAt: moment(item?.createdAt).format('DD/MM/YYYY,  hh:mm a'),
        totalRecords: item?.totalRecords,
        taskType: item?.sync_type === 'Manual' ? 'File Upload' : 'Automatic',
        customer: [
          customerData?.processedRecords || 0,
          customerData?.notProcessedRecords || 0,
          customerData?.failedRecords || 0,
        ],
        product: [
          productData?.processedRecords || 0,
          productData?.notProcessedRecords || 0,
          productData?.failedRecords || 0,
        ],
        ledger: [
          ledgerData?.processedRecords || 0,
          ledgerData?.notProcessedRecords || 0,
          ledgerData?.failedRecords || 0,
        ],
        invoice: [
          invoiceData?.processedRecords || 0,
          invoiceData?.notProcessedRecords || 0,
          invoiceData?.failedRecords || 0,
        ],
        status: item?.status ? getStatusTag(item?.status) : '-',
      };
    });
  }, [data]);

  return (
    <div className="erp-data-sync-list-table-container">
      <table className="erp-data-sync-list-table primary-font-regular">
        <thead>
          <tr className=" primary-font-semibold">
            <th id="generic-table-header-text"></th>
            <th id="generic-table-header-text"></th>
            <th id="generic-table-header-text"></th>
            <th id="generic-table-header-text"></th>
            <th id="generic-table-header-text" colSpan={3}>
              Customer Records
            </th>
            <th id="generic-table-header-text" colSpan={3}>
              Product Records
            </th>
            <th id="generic-table-header-text" colSpan={3}>
              Ledger Records
            </th>
            <th id="generic-table-header-text" colSpan={3}>
              Invoice Records
            </th>
            <th id="generic-table-header-text"></th>
          </tr>
          <tr className=" primary-font-semibold">
            <th id="generic-table-header-text">S.no</th>
            <th id="generic-table-header-text">File Name</th>
            <th id="generic-table-header-text">Total Records</th>
            <th id="generic-table-header-text">Task Type</th>
            {Array.from(Array(4).keys()).map((i, index) => (
              <>
                <th id="generic-table-header-text">
                  <img src={Z_SVGS.ERPSuccess} />
                </th>
                <th id="generic-table-header-text">
                  <img src={Z_SVGS.ERPNotProcessed} />
                </th>
                <th id="generic-table-header-text">
                  <img src={Z_SVGS.ERPFailed} />
                </th>
              </>
            ))}

            <th id="generic-table-header-text">Task Status</th>
          </tr>
        </thead>
        <tbody>
          {dataRows.map((row, idx) => (
            <tr key={idx}>
              <td className="erp-data-sync-list-table-text-left ">{row.sno}</td>
              <td className="erp-data-sync-list-table-text-left ">
                {row.fileName}
              </td>
              <td>{row.totalRecords}</td>
              <td>{row.taskType}</td>
              {row.customer?.map((i) => {
                return <td>{i}</td>;
              })}
              {row.product?.map((i) => {
                return <td>{i}</td>;
              })}
              {row.ledger?.map((i) => {
                return <td>{i}</td>;
              })}
              {row.invoice?.map((i) => {
                return <td>{i}</td>;
              })}
              <td>
                <span>{row.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
