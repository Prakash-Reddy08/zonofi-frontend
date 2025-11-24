import React from 'react';
import './zotokapis-install-view.scss';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import { zotokApisTableConfig } from './zotokapis-table-config';
import { EmptyView } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';

interface ZotokApisInstallViewProps {
  isLoading?: boolean;
  getData: () => any[];
}
export const ZotokApisInstallView: React.FC<ZotokApisInstallViewProps> = ({
  isLoading,
  getData,
}) => {
  const columns = useReactTableCell(zotokApisTableConfig);
  const data = getData();
  return (
    <div className="zotokapis-install-view">
      {isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : data?.length === 0 ? (
        <EmptyView header="No Data Found" image={''} />
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={data}
          wrapperClassName="fixActionColumn zotokapis-install-view-table"
        />
      )}
    </div>
  );
};
