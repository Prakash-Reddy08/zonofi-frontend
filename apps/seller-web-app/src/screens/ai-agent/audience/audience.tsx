import { getConfigByTableKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, useReactTableCell } from '@zonofi/shared';
import React from 'react';

export const Audience: React.FC = () => {
  const columnConfig = useAppSelector(getConfigByTableKey('customers'));

  const columns = useReactTableCell(columnConfig);

  return <AllInclusiveTable columns={columns} data={[]} />;
};
