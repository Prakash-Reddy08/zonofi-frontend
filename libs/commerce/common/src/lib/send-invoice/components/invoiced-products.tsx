import { getConfigByTableKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable } from '@zonofi/shared';
import React from 'react';

interface InvoicedProducts {
  data: any;
}

export const InvoicedProducts: React.FC<InvoicedProducts> = ({ data }) => {
  const columnConfig = useAppSelector(
    getConfigByTableKey('sendInvoicedProducts')
  );

  const columns = useReactTableCell(columnConfig);
  return (
    <div className="invoiced-products">
      <span className="invoiced-products-header primary-font-semibold">
        Invoiced Products
      </span>
      <div className="invoiced-products-body">
        <AllInclusiveTable
          data={data}
          columns={columns}
          wrapperClassName="fixActionColumn"
          overrideCellWidth={true}
        />
      </div>
    </div>
  );
};
