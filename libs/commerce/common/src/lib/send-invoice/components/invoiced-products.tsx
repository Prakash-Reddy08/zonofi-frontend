import { getConfigByTableKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import React from 'react';
import { LineItems } from '../common/interface';

interface InvoicedProducts {
  data: LineItems[];
  isLoading: boolean;
}

export const InvoicedProducts: React.FC<InvoicedProducts> = ({
  data,
  isLoading,
}) => {
  const columnConfig = useAppSelector(
    getConfigByTableKey('sendInvoicedProducts')
  );

  const columns = useReactTableCell(columnConfig);
  return (
    <div className="invoiced-products">
      <span className="invoiced-products-header primary-font-semibold">
        Invoiced Products
      </span>
      {isLoading || data.length !== 0 ? (
        <div className="invoiced-products-body">
          {isLoading ? (
            <div className="invoiced-products-body-skeletonn">
              <TableSkeleton columnCount={3} />
            </div>
          ) : (
            <AllInclusiveTable
              data={data}
              columns={columns}
              wrapperClassName="fixActionColumn"
              overrideCellWidth={true}
            />
          )}
        </div>
      ) : (
        <div className="invoiced-products-text">
          <span className="primary-font-regular">No invoiced products</span>
        </div>
      )}
    </div>
  );
};
