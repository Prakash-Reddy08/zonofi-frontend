import React from 'react';
import './zotokapis-install-view.scss';
import {
  AllInclusiveTable,
  useReactTableCell,
  TableSkeleton,
} from '@zonofi/shared';
import { zotokApisTableConfig } from './zotokapis-table-config';

interface ZotokApisInstallViewProps {
  isLoading?: boolean;
  getData: () => any[];
}
export const ZotokApisInstallView: React.FC<ZotokApisInstallViewProps> = ({
  isLoading,
  getData,
}) => {
  const columns = useReactTableCell(zotokApisTableConfig);
  return isLoading ? (
    <TableSkeleton columnCount={5} />
  ) : (
    <div className="zotokapis-install-view">
      <AllInclusiveTable
        columns={columns}
        data={getData()}
        wrapperClassName="fixActionColumn"
      />
    </div>
  );
};
