import React, { useContext } from 'react';
import {
  Tooltip,
  TexWithImage,
  ThemeContext,
  ColumnConfig,
  ColumnKey,
  colors,
  AvatarNameStatus,
  CustomerListStatusTag,
  CustomerGroups,
  CustomerListActions,
  CfaCustomersListOptions,
} from '@zonofi/shared';
import { AddToCart } from '../add-to-cart/add-to-cart';
import Icon from 'react-native-easy-icon';

interface additionalColumnElement {
  key: string;
  name: string;
  isVisible: boolean;
}

export const useReactTableCell = (
  columnConfig: Record<ColumnKey, ColumnConfig>,
  setSortBy: (value: string) => void,
  sortDirection: string,
  setSortDirection: (value: string) => void,
  sortIcon: any,
  handleNavigate: any,
  additionalColumns?: additionalColumnElement[]
) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const defaultColor = theme.text.primary;
  const linkColor = theme.table.underline;

  let updatedColumnConfig = columnConfig;

  additionalColumns &&
    additionalColumns.forEach((item) => {
      if (item.isVisible) {
        updatedColumnConfig[item.key] = { name: item.name, field: item.key };
      } else {
        delete updatedColumnConfig[item.key];
      }
    });

  const tableHeader = (headerConfig: ColumnConfig) => {
    const { alignment } = headerConfig;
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

    const standardHeaderStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: alignment ? alignment : 'flex-start',
    };

    const standardHeaderTextStyle: React.CSSProperties = {
      fontSize: 14,
      color: colors.manatee.color,
      fontFamily: theme.fontConfig.bold.fontFamily,
    };

    return (
      <div style={{ ...standardHeaderStyle, paddingLeft }}>
        <p style={standardHeaderTextStyle}>
          {headerText}
          {isSortable && (
            <img
              alt=""
              src={sortIcon}
              style={{ marginLeft: 10 }}
              onClick={handleSort}
            />
          )}
        </p>
      </div>
    );
  };

  const renderCell = (
    data: { row: any },
    columnKey: ColumnKey,
    color: string,
    index?: number
  ) => {
    const original = data?.row.original;
    const { field, isAdditional, alignment, isHyperlink } =
      columnConfig[columnKey];

    const value: any = original[field];

    if (isAdditional) {
      return null;
    }

    const standardTextStyle = (color: string) => ({
      fontSize: 16,
      color,
      fontFamily: theme.fontConfig.regular.fontFamily,
      textDecoration: index === 0 && isHyperlink ? 'underline' : undefined,
      cursor: isHyperlink ? 'pointer' : undefined,
    });

    const standardCellStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: alignment ? alignment : 'flex-start',
      paddingLeft: index === 0 ? 10 : 0,
      alignItems: 'center',
    };
    switch (field) {
      case 'cfaCustomersListOptions':
        return (
          <CfaCustomersListOptions
            uploadIcon={value.uploadIcon}
            searchLargeIcon={value.searchLargeIcon}
            navigate={value.navigate}
            onClickUploadFile={value.onClickUploadFile}
          />
        );
      case 'customerListActions':
        return (
          <CustomerListActions
            rowData={value.rowData}
            useInActiveCustomerMutation={value.useInActiveCustomerMutation}
            useInviteViaEmailMutation={value.useInviteViaEmailMutation}
            setEditGroupModal={value.setEditGroupModal}
            setData={value.setData}
          />
        );
      case 'customerGroups':
        return <CustomerGroups customerGroups={value} />;
      case 'customerListStatusTag':
        return <CustomerListStatusTag isActive={value.isActive} />;
      case 'avatarNameStatus':
        return (
          <AvatarNameStatus
            companyName={value.companyName}
            profilePic={value.profilePic}
            status={value.status}
            onClick={value.onClick}
          />
        );
      case 'toolTip':
        return (
          <Tooltip
            title={value.title}
            bgColor={value.bgColor}
            image={value.image}
            textColor={value.color}
            text={value.text}
          />
        );
      case 'textWithImage':
        return (
          <TexWithImage
            title={value.title}
            image={value.image}
            isHyperLink={value.isHyperLink}
            navigate={value.navigate}
          />
        );
      case 'addToCart':
        return <AddToCart selectedOrder={value} isScheme={true} />;
      default:
        return (
          <div
            style={standardCellStyle}
            onClick={
              isHyperlink
                ? () => handleNavigate(data?.row.original?.id)
                : undefined
            }
          >
            <p style={standardTextStyle(color)}>{value}</p>
          </div>
        );
    }
  };

  const sortByColumns = (headerText: string) => {
    const key = Object.keys(columnConfig).find(
      (k) => columnConfig[k as ColumnKey].name === headerText
    ) as ColumnKey;
    setSortBy(columnConfig[key]?.sortField || '');
  };

  const columns = Object.keys(columnConfig).map((id, i) => {
    const key = id as ColumnKey;
    if (!columnConfig[key].isActionable) {
      return {
        id,
        header: () => tableHeader(columnConfig[key]),
        cell: (data: { row: any }) =>
          renderCell(
            data,
            key,
            columnConfig[key].isHyperlink ? linkColor : defaultColor
          ),
      };
    } else {
      return {
        id: 'download',
        header: () => tableHeader(columnConfig[key]),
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

  return columns;
};
