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
import { MappingStatusTag } from './mapping-status-tag';
import './views.scss';
import { getFormattedAmount } from '@zonofi/common';

interface InvoicesProps {
  uploadBatchId: string;
}

export const Invoices: React.FC<InvoicesProps> = ({ uploadBatchId }) => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const [getInvoicesPreviewAPI, getInvoicesPreviewAPIResponse] =
    useLazyGetBulkImportDataQuery();

  const columns = useReactTableCell(
    ERPDataSyncInvoiceConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getColumnData = () => {
    return getInvoicesPreviewAPIResponse?.data?.records?.map((item, index) => {
      return {
        sNo: index + 1,
        invoiceNumber: item?.docNumber || '-',
        invoiceDate: item?.invoiceDate || '-',
        coNumber: '-',
        customerName: item?.distributorCode || '-',
        dueDate: item?.dueDate || '-',
        invoiceAmt: getFormattedAmount(item?.invoiceAmount),
        amountPaid: getFormattedAmount(0),
        paymentID: '-',
        mappingStatus: (
          <MappingStatusTag status={item?.mapping_status} entity="INVOICE" />
        ),
      };
    });
  };

  useEffect(() => {
    getInvoicesPreviewAPI({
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
            textColor: '#44546F',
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
        {getInvoicesPreviewAPIResponse?.isFetching ? (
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
