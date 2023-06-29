import React, { useContext, useState } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  PoFile,
  getPrincipalWorkspaceDetails,
  updateHeaderVisible,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  checkRouteType,
  colors,
  ThemeContext,
  AllInclusiveTable,
  ColumnKey,
  ColumnConfig,
  getFormattedAmount,
} from '@zonofi/shared';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import { useReactTableCell } from '@zonofi/seller-utilities';

/* eslint-disable-next-line */
export interface PoOrdersListProps {
  data: PoFile[];
  navigate: (path?: string) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (value: string) => void;
}

interface Row {
  original: PoFile;
}

export const PoOrdersList: React.FC<PoOrdersListProps> = ({
  navigate,
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );

  const getValue = (original: any, field: string) => {
    const nestedField = field?.split('.');
    if (nestedField?.length > 1) {
      return original[nestedField[0]]
        ? original[nestedField[0]][nestedField[1]]
        : null;
    }
    return original[field];
  };

  const renderCell = (
    data: { row: Row },
    columnKey: ColumnKey,
    color: string,
    onClick?: () => void
  ) => {
    const original = data?.row.original;
    const { field, isAdditional } = columnConfig[columnKey];
    let value = getValue(original, field);

    if (isAdditional) {
      return null;
    }

    if (columnKey === 'poNo' && !value) {
      if (original.importSource === 'upload') {
        value = '<not available>';
      } else {
        value = '<manual order>';
      }
    }

    const standardTextStyle = (color: string) => ({
      fontSize: 16,
      color,
      fontFamily: theme.fontConfig.regular.fontFamily,
      textDecoration: columnKey === 'poNo' ? 'underline' : undefined,
    });

    const standardCellStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'row',
      justifyContent:
        columnKey === 'poNo' || columnKey === 'date' ? 'flex-start' : 'center',
      paddingLeft: columnKey === 'poNo' ? 10 : undefined,
      paddingRight: columnKey === 'invoicedQty' ? 50 : undefined,
      alignItems: 'center',
      marginLeft:
        field === 'invoiceQty' || field === 'invoiceAmt' ? 10 : undefined,
      cursor: columnKey === 'poNo' ? 'pointer' : undefined,
    };

    return (
      <div style={standardCellStyle} onClick={onClick}>
        <p style={standardTextStyle(color)}>
          {['totalWithTax', 'discount', 'invoice.totalWithTax'].includes(field)
            ? getFormattedAmount(Number(value ?? '0'))
            : field === 'uploadedDate'
            ? moment(value).format('DD/MM/YYYY')
            : value}
        </p>
      </div>
    );
  };

  const sortByColumns = (headerText: string) => {
    const key = Object.keys(columnConfig).find(
      (k) => columnConfig[k as ColumnKey].name === headerText
    ) as ColumnKey;
    setSortBy(columnConfig[key]?.sortField || '');
  };

  const standardHeaderStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
  };

  const standardHeaderTextStyle: React.CSSProperties = {
    fontSize: 14,
    color: colors.manatee.color,
    fontFamily: theme.fontConfig.bold.fontFamily,
  };

  const tableHeader = (headerConfig: ColumnConfig) => {
    if (headerConfig.isAdditional) {
      return null;
    }

    const handleSort = () => {
      sortByColumns(headerText);
      setSortDirection(sortDirection === 'ASC' ? 'DESC' : 'ASC');
    };

    const headerText = headerConfig.name;
    const paddingLeft = headerText === 'PO Number' ? 10 : 0;
    const isSortable = !!headerConfig.sortField;

    return (
      <div style={{ ...standardHeaderStyle, paddingLeft }}>
        <p style={standardHeaderTextStyle}>
          {headerText}
          {isSortable && (
            <img
              alt=""
              src={SVGS.SortIcon}
              style={{ marginLeft: 10 }}
              onClick={handleSort}
            />
          )}
        </p>
      </div>
    );
  };

  const defaultColor = theme.text.primary;
  const columColors: Partial<Record<ColumnKey, string>> = {
    poNo: theme.table.underline,
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    handleNavigate
  );

  // const columns = Object.keys(columnConfig).map((id) => {
  //   const key = id as ColumnKey;
  //   if (!columnConfig[key].isActionable) {
  //     return {
  //       id,
  //       header: () => tableHeader(columnConfig[key]),
  //       cell: (data: { row: Row }) =>
  //         renderCell(
  //           data,
  //           key,
  //           columColors[key] || defaultColor,
  //           key === 'poNo'
  //             ? () => handleNavigatePo(data?.row.original?.id)
  //             : undefined
  //         ),
  //     };
  //   } else {
  //     return {
  //       id: 'download',
  //       header: () => tableHeader(columnConfig[key]),
  //       cell: () => (
  //         <Icon
  //           type={'antdesign'}
  //           name={'download'}
  //           color={'#4481B4'}
  //           size={16}
  //         />
  //       ),
  //     };
  //   }
  // });

  return <AllInclusiveTable columns={columns} data={data ?? []} />;
};

export default PoOrdersList;
