import React, { useEffect } from 'react';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  ListInputItemOptions,
  getWorkspaceId,
  useAppSelector,
  useLazyGetBulkImportDataQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import { ERPDataSyncInvoiceConfig } from '../configs/invoices';
import { ERPData } from '../model';
import { MappingStatusTag } from './mapping-status-tag';
import { useSearchParams } from 'react-router-dom';
import './views.scss';
import { getFormattedAmount } from '@zonofi/common';

interface InvoicesProps {
  erpData: ERPData;
}

export const Invoices: React.FC<InvoicesProps> = ({ erpData }) => {
  const [params] = useSearchParams();
  const uploadBatchId = params?.get('batchId');
  const workspaceId = useAppSelector(getWorkspaceId);

  const [getInvoicesListAPI, getInvoicesListAPIResponse] =
    useLazyGetBulkImportDataQuery();

  const columns = useReactTableCell(
    ERPDataSyncInvoiceConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getColumnData = () => {
    return erpData?.invoices?.map((item) => {
      return {
        sNo: item.sNo,
        invoiceNumber: item.invoiceNumber,
        invoiceDate: item.invoiceDate,
        coNumber: item.coNumber,
        customerName: item.customerName,
        dueDate: item.dueDate,
        invoiceAmt: getFormattedAmount(item.invoiceAmt),
        amountPaid: getFormattedAmount(item.amountPaid),
        paymentID: item.paymentID,
        mappingStatus: <MappingStatusTag status={item?.mappingStatus} />,
      };
    });
  };

  useEffect(() => {
    getInvoicesListAPI({
      uploadBatchId: uploadBatchId,
      params: {
        entity: 'INVOICE_INBOUND',
        pageNo: 1,
        pageSize: 20,
      },
    });
  }, []);

  return (
    <>
      <div className="erp-sync-preview-custom-header">
        <CustomHeader
          customHeight={50}
          heading={{ text: 'Invoices', fontSize: 16 }}
          subHeading={{
            text: 'Below are the invoices from the file.',
            textColor:'#44546F',
            fontSize: 16,
          }}
          left={['heading']}
          right={['search', 'columns', 'filter', 'other']}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.cfa,
              ListInputItemOptions.customers,
              ListInputItemOptions.criteria,
              ListInputItemOptions.priceListStatus,
            ],
          }}
          columnsFilter={{
            columns: [],
          }}
          search={{
            handleKeyEnter: () => {},
            renderSearchCard: null,
            searchData: [],
            placeholderText: 'Search by Name, Code',
          }}
        />
      </div>
      <div style={{ zIndex: 1, position: 'relative' }}>
        <AppliedSmartFilterView />
      </div>
      <div className="invoice-table">
        {getInvoicesListAPIResponse?.isFetching ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <AllInclusiveTable
            headerPaddingLeft={32}
            rowPaddingLeft={32}
            overrideCellWidth={true}
            columns={columns}
            data={getColumnData() || []}
            wrapperClassName={'fixActionColumn'}
          />
        )}
      </div>
    </>
  );
};

export default Invoices;
