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
import _ from 'lodash';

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
    const key = Object.keys(columnConfigs).find(
      (k) => columnConfigs[k as ColumnKey].name === headerText
    ) as ColumnKey;
    setSortBy(columnConfigs[key]?.sortField || '');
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


  const tableHeader = (headerText: string, isSortable: boolean) => {
    const paddingLeft = headerText === 'PO Number' ? 10 : 0;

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

  type ColumnKey =
    | 'poNo'
    | 'date'
    | 'skuCount'
    | 'orderedValue'
    | 'orderSaving'
    | 'invoiceQty'
    | 'invoiceAmt'
    | 'download';

  const columnConfigs: Record<
    ColumnKey,
    { name: string; field: string; sortField?: string }
  > = {
    poNo: { name: 'PO Number', field: 'number' },
    date: { name: 'Order Date', field: 'uploadedDate', sortField: 'orderDate' },
    skuCount: { name: 'SKU Count', field: 'skuCount', sortField: 'skuCount' },
    orderedValue: {
      name: 'Order Value',
      field: 'totalWithTax',
      sortField: 'orderedAmount',
    },
    orderSaving: {
      name: 'Order Saving',
      field: 'discount',
      sortField: 'orderSavings',
    },
    invoiceQty: { name: 'Invoice Qty', field: 'invoice.totalQty' },
    invoiceAmt: {
      name: 'Invoice Amt',
      field: 'invoice.totalWithTax',
      sortField: 'invoicedAmount',
    },
    download: { name: '', field: '' },
  };
  const defaultColor = theme.text.primary;
  const columColors: Partial<Record<ColumnKey, string>> = {
    poNo: theme.table.underline,
  };

  const columns = Object.keys(columnConfigs).map((id) => {
    const key = id as ColumnKey;
    if (key !== 'download') {
      return {
        id,
        header: () =>
          tableHeader(
            columnConfigs[key].name,
            !_.isUndefined(columnConfigs[key].sortField)
          ),
        cell: (data: { row: Row }) =>
          renderCell(
            data,
            columnConfigs[key].field,
            columColors[key] || defaultColor,
            key === 'poNo'
              ? () => handleNavigate(data?.row.original?.number)
              : undefined
          ),
      };
    } else {
      return {
        id: 'download',
        header: () =>
          tableHeader(
            columnConfigs[key].name,
            !_.isUndefined(columnConfigs[key].sortField)
          ),
        cell: () => (
          <Icon
            type={'antdesign'}
            name={'download'}
            color={'#4481B4'}
            size={16}
          />
        ),
      };
    }
  });

  return <AllInclusiveTable columns={columns} data={data ?? []} />;
};

export default PoOrdersList;
