import React, { useContext } from 'react';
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
} from '@zonofi/shared';
import moment from 'moment';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface PoOrdersListProps {
  data: PoFile[];
  navigate: (path?: string) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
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
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );

  const getValue = (original: any, field: string) => {
    const nestedField = field.split('.');
    if (nestedField.length > 1) {
      return original[nestedField[0]]
        ? original[nestedField[0]][nestedField[1]]
        : null;
    }
    return original[field];
  };

  const renderCell = (
    data: { row: Row },
    field: string,
    color: string,
    onClick?: () => void
  ) => {
    const original = data?.row.original;
    const value = getValue(original, field);

    const standardTextStyle = (color: string) => ({
      fontSize: 16,
      color,
      fontFamily: theme.fontConfig.regular.fontFamily,
      textDecoration: field === 'poNo' ? 'underline' : undefined,
    });

    const standardCellStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: field === 'poNo' ? 'flex-start' : 'center',
      paddingLeft: field === 'poNo' ? 10 : undefined,
      alignItems: 'center',
      marginLeft:
        field === 'invoiceQty' || field === 'invoiceAmt' ? 10 : undefined,
    };

    return (
      <div style={standardCellStyle} onClick={onClick}>
        <p style={standardTextStyle(color)}>
          {field === 'uploadedDate'
            ? moment(value).format('DD MMM, YYYY')
            : value}
        </p>
      </div>
    );
  };

  const sortByColumns = (headerText: string) => {
    const lookupMap: Record<string, string> = {
      'Order Date': 'orderDate',
      'SKU Count': 'skuCount',
      'Order Value': 'orderedAmount',
      'Order Saving': 'orderSavings',
      'Invoice Amt': 'invoicedAmount',
    };

    setSortBy(lookupMap[headerText] || '');
  };

  const handleNavigate = (id: number) => {
    navigate(
      `/admin/${checkRouteType(
        principalWorkspaceDetails?.type ?? ''
      )}/poOrderDetails?oid=${id}`
    );
    dispatch(updateHeaderVisible(false));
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

  const sortableHeaders = new Set([
    'Order Date',
    'SKU Count',
    'Order Value',
    'Order Saving',
    'Invoice Qty',
    'Invoice Amt',
  ]);

  const tableHeader = (headerText: string) => {
    const paddingLeft = headerText === 'PO Number' ? 10 : 0;
    const isSortable = sortableHeaders.has(headerText);

    const handleSort = () => {
      sortByColumns(headerText);
      setSortDirection(sortDirection === 'ASC' ? 'DESC' : 'ASC');
    };

    return (
      <div style={{ ...standardHeaderStyle, paddingLeft }}>
        <p style={standardHeaderTextStyle}>
          {headerText}
          {isSortable && (
            <img
              alt=''
              src={SVGS.SortIcon}
              style={{ marginLeft: 10 }}
              onClick={handleSort}
            />
          )}
        </p>
      </div>
    );
  };

  const columns = [
    {
      id: 'poNo',
      header: () => tableHeader('PO Number'),
      cell: (data: { row: Row }) =>
        renderCell(data, 'number', theme.table.underline, () =>
          handleNavigate(data?.row.original?.number)
        ),
    },
    {
      id: 'date',
      header: () => tableHeader('Order Date'),
      cell: (data: { row: Row }) =>
        renderCell(data, 'uploadedDate', theme.text.primary),
    },

    {
      id: 'skuCount',
      header: () => tableHeader('SKU Count'),
      cell: (data: { row: Row }) =>
        renderCell(data, 'skuCount', theme.text.primary),
    },
    {
      id: 'orderedValue',
      header: () => tableHeader('Order Value'),
      cell: (data: { row: Row }) =>
        renderCell(data, 'totalWithTax', theme.text.primary),
    },
    {
      id: 'orderSaving',
      header: () => tableHeader('Order Saving'),
      cell: (data: { row: Row }) =>
        renderCell(data, 'discount', theme.text.primary),
    },
    {
      id: 'invoiceQty',
      header: () => tableHeader('Invoice Qty'),
      cell: (data: { row: Row }) =>
        renderCell(data, 'invoice.totalQty', theme.text.primary),
    },
    {
      id: 'invoiceAmt',
      header: () => tableHeader('Invoice Amt'),
      cell: (data: { row: Row }) =>
        renderCell(data, 'invoice.totalWithTax', theme.text.primary),
    },
    {
      id: 'download',
      header: () => tableHeader(''),
      cell: () => (
        <Icon
          type={'antdesign'}
          name={'download'}
          color={'#4481B4'}
          size={16}
        />
      ),
    },
  ];
  return <AllInclusiveTable columns={columns} data={data ?? []} />;
};

export default PoOrdersList;
