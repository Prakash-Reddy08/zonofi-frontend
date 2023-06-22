import React, { useContext } from 'react';
import moment from 'moment';
import _ from 'lodash';
import {
  AllInclusiveTable,
  SchemeTypes,
  ThemeContext,
  ColumnConfig,
  ColumnKey,
  PrincipalSchemesColumnKey, Tooltip,
  TexWithImage,
} from '@zonofi/shared';
import {

  Scheme,
  getPrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SVGS as sellerSVGS } from 'libs/seller/components/src/lib/Assets';
import { SVGS } from '@zonofi/commerce-design-system';
import { AddToCart, useReactTableCell } from '@zonofi/seller-utilities';
import { useNavigate } from 'react-router-dom';
interface SchemeListProps {
  schemes: Scheme[];
  onOpenDrawer: (id: number) => void;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  isFilterSelected: boolean;
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

interface ProductQnty {
  id: number;
  quantity?: number;
  baseUom: string;
  minOrderQty: number;
  maxOrderQty: number;
}
interface Row {
  original: Scheme;
}



export const SchemesList: React.FC<SchemeListProps> = ({
  schemes,
  onOpenDrawer,
  selectedIds,
  setSelectedIds,
  setSortBy,
  sortDirection,
  setSortDirection,
  isFilterSelected,
  columnConfig,
}) => {
  const navigate = useNavigate()
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const editIcon = useAppSelector(getPrincipalWorkspaceDetails)?.type === 'S';

  const isSelected = (id: any) => {
    return selectedIds?.includes(id);
  };

  const getSvgComponent = (icon: string) => {
    return (
      <img
        alt={icon}
        src={icon}
        style={{
          marginLeft: '5px',
          alignSelf: 'center',
          width: 20,
          height: 20,
        }}
      />
    );
  };
  const defaultColor = theme.text.primary;
  const columColors: Partial<Record<PrincipalSchemesColumnKey, string>> = {
    schemeCode: theme.table.underline,
  };

  const renderCell = (
    data: { row: Row },
    columnKey: PrincipalSchemesColumnKey,
    color: string,
    onClick?: () => void,
    index?: number,

  ) => {
    const original = data?.row.original;
    const { field, isAdditional, alignment } = columnConfig[columnKey];

    // const value = getValue(original, field);
    const value: any = original[field];

    if (isAdditional) {
      return null;
    }

    const standardTextStyle = (color: string) => ({
      fontSize: 16,
      color,
      fontFamily: theme.fontConfig.regular.fontFamily,
      textDecoration: field === 'poNo' ? 'underline' : undefined,
    });

    const standardCellStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: alignment ? alignment : 'flex-start',
      paddingLeft: index === 0 ? 10 : 0,
      alignItems: 'center',

    };
    switch (field) {
      case 'toolTip':
        return <Tooltip title={value.title} bgColor={value.bgColor} image={value.image} textColor={value.color} text={value.text} />;
      case 'textWithImage':
        return <TexWithImage title={value.title} image={value.image} />;
      case 'addToCart':
        return <AddToCart selectedOrder={value.addToCart} isScheme={true} />;
      default:
        return (
          <div style={standardCellStyle} onClick={onClick}>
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

  const handleSort = (headerText: string) => {
    sortByColumns(headerText);
    setSortDirection(sortDirection === 'ASC' ? 'DESC' : 'ASC');
  };



  const getRowCellDataMap = (schemes: Scheme[]) => {
    const newSchemes = schemes?.filter((x) => x?.promotionType !== null);

    return newSchemes.map((item) => {
      return {
        schemeCode: item?.id,
        toolTip: getToolTipMap(item),
        skuCode:
          item.promotionType === SchemeTypes.BUYXGETY
            ? item.skusX
            : item.promotionType === 'product_discount' ||
              item.promotionType === SchemeTypes.PRODUCTDISCOUNT
              ? item.sku
              : '-',

        schemeTitle: item?.name,
        textWithImage: {
          text: item.promotionType === SchemeTypes.BUYXGETY ? 'FreeProduct' : 'Offer',
          image: item.promotionType === SchemeTypes.BUYXGETY
            ? getSvgComponent(sellerSVGS.FreeItemIcon)
            : item.promotionType === 'product_discount' ||
              item.promotionType === SchemeTypes.PRODUCTDISCOUNT
              ? getSvgComponent(sellerSVGS.DiscountIcon)
              : null
        },
        pts: Boolean(item.pts) ? `₹${(Number(item.pts) / 100 ?? 0).toFixed(2)}` : '-',
        minQty: item?.minimumQty,
        freeQty: item.promotionType === SchemeTypes.BUYXGETY ? item.qtyY : '-',
        discount:
          item.promotionType === SchemeTypes.BUYXGETY
            ? '-'
            : item.discountPercentage
              ? `${item.discountPercentage}%`
              : '-',
        addToCart: {
          id: parseInt(
            item.promotionType === SchemeTypes.BUYXGETY ||
              item.promotionType === 'buy_x_get_y'
              ? item.variantIdsX || '0'
              : item.productVariantIds || '0'
          ),
          baseUom: item.baseUom ? item.baseUom : '-',
          minOrderQty:
            item.promotionType === SchemeTypes.BUYXGETY ||
              item.promotionType === 'buy_x_get_y'
              ? Number(item.qtyXFrom)
              : item.minimumQty ?? 1,
          maxOrderQty:
            item.promotionType === SchemeTypes.BUYXGETY ||
              item.promotionType === 'buy_x_get_y'
              ? Number(item.qtyXTo)
              : item.maximumQty ?? 100,
        },
      };
    });
  };

  const handleNavigate = (id: number) => {
    // navigate(
    //   `/admin/${checkRouteType(
    //     principalWorkspaceDetails?.type ?? ''
    //   )}/poOrderDetails?oid=${id}`
    // );
    // dispatch(updateHeaderVisible(false));
  };

  const columns=  useReactTableCell( columnConfig, setSortBy, sortDirection, setSortDirection, SVGS.sortbyIcon, handleNavigate )
  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(schemes) ?? []}
    />
  );
};

export const getToolTipMap = (scheme: Scheme) => {
  const now = moment();
  const startMoment = moment(scheme.startsAt);
  const endMoment = moment(scheme.endsAt);

  const isComingSoon = startMoment.isAfter(now);
  const isExpired = endMoment.isBefore(now);
  const isActive = !isComingSoon && !isExpired;

  const text = isComingSoon
    ? 'COMING SOON'
    : isExpired
      ? 'EXPIRED'
      : 'ACTIVE';
  const color = isComingSoon ? '#4481B4' : isExpired ? '#e6564c' : '#4f9e52';
  const image = isComingSoon
    ? SVGS.CommingSoon
    : isExpired
      ? SVGS.Expired
      : SVGS.Active;
  const bgColor = isComingSoon
    ? '#99c9f0'
    : isExpired
      ? '#F2c9c7'
      : '#Dffffb';
  const title = isComingSoon
    ? `Starts on ${startMoment.format('Do MMMM YYYY')}`
    : isExpired
      ? `Expired on ${endMoment.format('Do MMMM YYYY')}`
      : `${startMoment.format('Do MMMM')} - ${endMoment.format(
        'Do MMMM YYYY'
      )}`;

  return {
    text,
    color,
    image,
    bgColor,
    title,
  };
};

export default SchemesList;
