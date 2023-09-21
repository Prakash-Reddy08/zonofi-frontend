import { Division } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, ColumnConfig, ColumnKey } from '@zonofi/shared';
import React from 'react';
import { View } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import { ActivityIndicator } from 'react-native-paper';
import { useReactTableCell } from '@zonofi/seller-utilities';

/* eslint-disable-next-line */
export interface DivisionListProps {
  data: Division[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  sortBy: string;
  isLoading?: boolean;
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

export const DivisionList: React.FC<DivisionListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  sortBy,
  columnConfig,
  isLoading,
}) => {
  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon
  );

  const getRowCellDataMap = (data: Division[]) => {
    return data.map((division, index) => {
      return {
        name: division.name,
        divisionCode: division.code,
        headerDivisionName: division?.headDivision?.name,
        headerDivisionCode: division?.headDivision?.code,
        noOfCustomers: division?.numberOfCustomer || '-',
      };
    });
  };

  return (
    <View style={{ flex: 1, height: '90vh' }}>
      {isLoading ? (
        <ActivityIndicator
          color={'#9295A5'}
          animating
          size={'large'}
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        />
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(data ?? [])}
        />
      )}
    </View>
  );
};

export default DivisionList;
