import React, { useContext } from 'react';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { ListInputItemOptions } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import './views.scss';
import { TexitWithBgColor } from '@zonofi/commerce-price-list-stack';
import { ERPDataSyncInvoiceConfig } from '../configs/invoices';
import { ERPData } from '../model';
import { MappingStatusTag } from './mapping-status-tag';

const getIcon = () => {
  return (
    <img alt="icon" src={SHARED_SVGS.Warning} width={'12px'} height={'12px'} />
  );
};
interface InvoicesProps {
  erpData: ERPData;
}

export const Invoices: React.FC<InvoicesProps> = ({ erpData }) => {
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
        invoiceAmt: item.invoiceAmt,
        amountPaid: item.amountPaid,
        paymentID: item.paymentID,
        mappingStatus: <MappingStatusTag status={item?.mappingStatus} />,
      };
    });
  };

  return (
    <>
      <div className="erp-sync-preview-custom-header">
        <CustomHeader
          customHeight={50}
          heading={{ text: 'Invoices', fontSize: 16 }}
          subHeading={{
            text: 'Below are the invoices from the file.',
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
        <AllInclusiveTable
          headerPaddingLeft={32}
          rowPaddingLeft={32}
          columns={columns}
          data={getColumnData() || []}
          wrapperClassName={'fixActionColumn'}
        />
      </div>
    </>
  );
};

export default Invoices;
