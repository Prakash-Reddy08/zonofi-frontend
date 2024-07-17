import React from 'react';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  ListInputItemOptions,
  getConfigByTableKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable } from '@zonofi/shared';
import './views.scss';

export const Invoices: React.FC = () => {
  const columnConfig = useAppSelector(getConfigByTableKey('invoiceConfig'));
  const columns = useReactTableCell(columnConfig);
  return (
    <>
      <div className="invoice-custom-header">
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
      <div style={{ zIndex: 1, position:'relative' }}>
          <AppliedSmartFilterView />
        </div>
      <div className="invoice-table">
        <AllInclusiveTable
          headerPaddingLeft={32}
          rowPaddingLeft={32}
          columns={columns}
          data={[]}
          wrapperClassName={'fixActionColumn'}
        />
      </div>
    </>
  );
};

export default Invoices;
