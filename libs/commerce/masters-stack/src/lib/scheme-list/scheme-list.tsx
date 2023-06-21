import React, { useContext, useEffect, useState } from 'react';
import moment from 'moment';
import _ from 'lodash';

import {
  ActivityIndicator,
  Pressable,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';

import {
  areNil,
  colors,
  fontConfig,
  AllInclusiveTable,
  ReactTable,
  SchemeTypes,
  ThemeContext,
  titleTruncate,
} from '@zonofi/shared';
import {
  ColumnConfig,
  ColumnKey,
  ErrorVariants,
  OrderLine,
  Scheme,
  dispatch,
  getActiveOrderLines,
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import EasyIcon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { Tooltip } from '@mui/material';
import Icon from 'react-native-easy-icon';
import { SVGS as sellerSVGS } from 'libs/seller/components/src/lib/Assets';
import { SVGS } from '@zonofi/commerce-design-system';
import AddToCart from '../add-to-cart/add-to-cart';
import { widthPercentageToDP } from 'react-native-responsive-screen';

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

// interface ColumnData {
//   id: string;
//   header: () => JSX.Element;
//   cell: ({ original, ...row}:  Row) => JSX.Element;
// }[]

export const schemeStatus = (
  startAt: Date | string,
  endAt: Date | string,
  containerStyle: boolean
) => {
  return (
    <View>
      <Tooltip
        title={
          moment(startAt).isAfter(moment())
            ? `Starts on ${moment(startAt).format('Do MMMM YYYY')}`
            : moment(endAt).isBefore(moment())
            ? `Expired on ${moment(endAt).format('Do MMMM YYYY')}`
            : `${moment(startAt).format('Do MMMM')} - ${moment(endAt).format(
                'Do MMMM YYYY'
              )}`
        }
        placement="bottom"
        arrow={true}
      >
        <View
          style={{
            backgroundColor: moment(startAt).isAfter(moment())
              ? '#99c9f0'
              : moment(endAt).isBefore(moment())
              ? '#F2c9c7'
              : '#Dffffb',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 4,
            paddingHorizontal: 3,
            paddingVertical: 2,
            width: '5vw',
          }}
        >
          {!containerStyle && (
            <View style={{ marginRight: 2 }}>
              {moment(startAt).isAfter(moment()) ? (
                <Image
                  source={{ uri: SVGS.CommingSoon }}
                  style={{ height: 16, width: 16 }}
                />
              ) : moment(endAt).isBefore(moment()) ? (
                <Image
                  source={{ uri: SVGS.Expired }}
                  style={{ height: 16, width: 16 }}
                />
              ) : (
                <Image
                  source={{ uri: SVGS.Active }}
                  style={{ height: 16, width: 16 }}
                />
              )}
            </View>
          )}
          <p
            style={{
              fontFamily: 'sans-serif',
              fontSize: 10,
              fontWeight: '600',
              color: moment(startAt).isAfter(moment())
                ? '#4481B4'
                : moment(endAt).isBefore(moment())
                ? '#e6564c'
                : '#4f9e52',
              margin: 0,
              padding: 0,
            }}
          >
            {moment(startAt).isAfter(moment())
              ? 'COMING SOON'
              : moment(endAt).isBefore(moment())
              ? 'EXPIRED'
              : 'ACTIVE'}
          </p>
        </View>
      </Tooltip>
    </View>
  );
};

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
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const editIcon = useAppSelector(getPrincipalWorkspaceDetails)?.type === 'S';

  const isSelected = (id: any) => {
    return selectedIds?.includes(id);
  };

  // const tableHeader = (headerText: string) => {
  //   const paddingLeft = headerText === 'Scheme Code' ? 10 : 0;
  //   const sortByList = ['Min Qty', 'Discount', 'Free Qty', 'PTS'];
  //   const selectAll = headerText === 'Scheme Code';
  //   const numberList = ['PTS', 'Free Qty', 'Min Qty', 'Discount'];
  //   let justifyContent = numberList.includes(headerText)
  //     ? 'flex-end'
  //     : 'flex-start';
  //   return (
  //     <div
  //       style={{
  //         display: 'flex',
  //         flexDirection: 'row',
  //         justifyContent: justifyContent,
  //         paddingLeft: paddingLeft,
  //       }}
  //     >
  //       <p
  //         style={{
  //           fontSize: '14px',
  //           color: colors.manatee.color,
  //           fontFamily: theme.fontConfig.bold.fontFamily,
  //           // textAlign: textAlign,
  //         }}
  //       >
  //         {sortByList.includes(headerText) ? (
  //           <>
  //             <div
  //               style={{
  //                 display: 'flex',
  //                 flexDirection: 'row',
  //               }}
  //             >
  //               {headerText}
  //               <img
  //                 src={SVGS.SortIcon}
  //                 style={{ marginLeft: 7 }}
  //                 onClick={() => {
  //                   if (headerText === 'PTS') {
  //                     setSortBy('ProductPrice');
  //                   } else if (headerText === 'Min Qty') {
  //                     setSortBy('minimumQty');
  //                   } else if (headerText === 'Free Qty') {
  //                     setSortBy('freeQty');
  //                   } else if (headerText === 'Discount') {
  //                     setSortBy('discount');
  //                   }
  //                   if (sortDirection === 'ASC') {
  //                     setSortDirection('DESC');
  //                   } else {
  //                     setSortDirection('ASC');
  //                   }
  //                 }}
  //               />
  //             </div>
  //           </>
  //         ) : (
  //           <>
  //             {!selectAll ? (
  //               <>{headerText}</>
  //             ) : (
  //               <>
  //                 {!editIcon ? (
  //                   <>
  //                     <img
  //                       src={
  //                         selectedIds?.length > 0
  //                           ? selectedIds?.length === schemes?.length
  //                             ? SVGS.Checked
  //                             : SVGS.Neutral
  //                           : SVGS.DefaultCheck
  //                       }
  //                       style={{ paddingRight: 20 }}
  //                       onClick={() => {
  //                         let temp = schemes?.map((x: any) => x?.id);
  //                         if (selectedIds?.length !== 0) {
  //                           setSelectedIds([]);
  //                         } else {
  //                           setSelectedIds(temp);
  //                         }
  //                       }}
  //                     />
  //                     {headerText}
  //                   </>
  //                 ) : (
  //                   <>{headerText}</>
  //                 )}
  //               </>
  //             )}
  //           </>
  //         )}
  //       </p>
  //     </div>
  //   );
  // };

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

  // const columnData = [
  //   {
  //     id: 'Scheme Code',
  //     header: () => {
  //       return tableHeader('Scheme Code');
  //     },
  //     cell: (data: {row : Row}) => {
  //       const original = data?.row.original
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
  //             alignItems: 'center',
  //             paddingLeft: 10,
  //           }}
  //         >
  //           {!editIcon && (
  //             <img
  //               src={
  //                 isSelected(original?.id)
  //                   ? SVGS.Checked
  //                   : SVGS.DefaultCheck
  //               }
  //               style={{ paddingLeft: 2 }}
  //               onClick={() => {
  //                 if (!selectedIds?.includes(original?.id)) {
  //                   setSelectedIds([...selectedIds, original?.id]);
  //                 } else {
  //                   setSelectedIds(
  //                     selectedIds.filter(
  //                       (number) => number !== original?.id
  //                     )
  //                   );
  //                 }
  //               }}
  //             />
  //           )}
  //           <View style={{ flexDirection: 'column'}}>
  //             <p
  //               style={{
  //                 fontSize: 14,
  //                 fontFamily: theme.fontConfig.regular.fontFamily,
  //                 color: theme.table.underline,
  //                 textDecoration: 'underline',
  //                 paddingLeft: !editIcon ? 15 : 0,
  //               }}
  //               onClick={() => {
  //                 onOpenDrawer(original?.id);
  //               }}
  //             >
  //               {original?.promotionCode ?? '-'}
  //             </p>

  //             {/* {schemeStatus(data.startsAt, data.endsAt, false)} */}
  //           </View>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'status',
  //     header: () => {
  //       return tableHeader('Status');
  //     },
  //     cell: (props: any) => {
  //       return schemeStatus(
  //         props.row.origin?.startsAt,
  //         props.row.origin?.endsAt,
  //         false
  //       );
  //     },
  //   },
  //   {
  //     id: 'SKU Code',
  //     header: () => {
  //       return tableHeader('SKU Code');
  //     },
  //     cell: (data: {row : Row}) => {
  //       const original = data?.row.original
  //       return (
  //         <p
  //           style={{
  //             fontFamily: theme.fontConfig.regular.fontFamily,
  //             fontSize: 16,
  //             color: theme.text.primary,
  //             // marginLeft: 2,
  //           }}
  //         >
  //           {original?.promotionType === SchemeTypes.BUYXGETY
  //             ? original?.skusX
  //             : original?.promotionType === 'product_discount' ||
  //               original?.promotionType === SchemeTypes.PRODUCTDISCOUNT
  //             ? original?.sku
  //             : '-'}
  //         </p>
  //       );
  //     },
  //   },
  //   {
  //     id: 'Title',
  //     header: () => {
  //       return tableHeader('Scheme Title');
  //     },
  //     cell: (data: {row : Row}) => {
  //       return (
  //         <p
  //           style={{
  //             fontFamily: theme.fontConfig.regular.fontFamily,
  //             fontSize: 16,
  //             color: theme.text.primary,
  //           }}
  //         >
  //           <Tooltip
  //             title={data.row.original?.name}
  //             placement="bottom-start"
  //             arrow={true}
  //           >
  //             <div>{titleTruncate(data.row.original?.name, 14)}</div>
  //           </Tooltip>
  //         </p>
  //       );
  //     },
  //   },
  //   {
  //     id: 'Scheme Type',
  //     header: () => {
  //       return tableHeader('Scheme Type');
  //     },
  //     cell: (data: {row : Row}) => {
  //       const original = data?.row.original
  //       return (
  //         <div
  //           style={{
  //             display: 'inline-block',
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //               fontSize: 16,
  //               color: theme.text.primary,
  //             }}
  //           >
  //             {original?.promotionType === SchemeTypes.BUYXGETY
  //               ? 'FreeProduct'
  //               : 'Offer'}
  //           </span>
  //           {original?.promotionType === SchemeTypes.BUYXGETY
  //             ? getSvgComponent(sellerSVGS.FreeItemIcon)
  //             : original?.promotionType === 'product_discount' ||
  //               original?.promotionType === SchemeTypes.PRODUCTDISCOUNT
  //             ? getSvgComponent(sellerSVGS.DiscountIcon)
  //             : null}
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'PTS',
  //     header: () => {
  //       return tableHeader('PTS');
  //     },
  //     cell: (data: {row : Row} ) => {
  //       const original = data?.row.original
  //       return (
  //         <div>
  //           <p
  //             style={{
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               textAlign: 'right',
  //             }}
  //           >
  //             {Boolean(original?.pts)
  //               ? `₹${(Number(original?.pts) / 100 ?? 0).toFixed(2)}`
  //               : '-'}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'Min Qty',
  //     header: () => {
  //       return tableHeader('Min Qty');
  //     },
  //     cell: (data: {row : Row}) => {
  //       const original = data?.row.original
  //       return (
  //         <div>
  //           <p
  //             style={{
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               textAlign: 'right',
  //             }}
  //           >
  //             {original?.minimumQty ?? 0}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'Free Qty',
  //     header: () => {
  //       return tableHeader('Free Qty');
  //     },
  //     cell: (data: {row : Row}) => {
  //       const original = data?.row.original
  //       return (
  //         <div>
  //           <p
  //             style={{
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               textAlign: 'right',
  //             }}
  //           >
  //             {original?.promotionType === SchemeTypes.BUYXGETY
  //               ? original?.qtyY
  //               : '-'}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'Discount',
  //     header: () => {
  //       return tableHeader('Discount');
  //     },
  //     cell: (data: {row : Row}) => {
  //       const original = data?.row.original
  //       return (
  //         <div>
  //           <p
  //             style={{
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               textAlign: 'right',
  //             }}
  //           >
  //             {original?.promotionType === SchemeTypes.BUYXGETY
  //               ? '-'
  //               : original?.discountPercentage
  //               ? `${original?.discountPercentage}%`
  //               : '-'}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'addToCart',
  //     header: () => tableHeader(''),
  //     cell: (data: {row : Row}) => {
  //       const original = data?.row.original
  //       const selectedOrder: ProductQnty = {
  //         id: parseInt(
  //           original?.promotionType === SchemeTypes.BUYXGETY ||
  //             original?.promotionType === 'buy_x_get_y'
  //             ? JSON.parse(original?.variantIdsX)[0]
  //             : JSON.parse(original?.productVariantIds)[0]
  //         ),
  //         baseUom: original?.baseUom ? original?.baseUom : '-',
  //         minOrderQty:
  //           original?.promotionType === SchemeTypes.BUYXGETY ||
  //           original?.promotionType === 'buy_x_get_y'
  //             ? Number(original?.qtyXFrom)
  //             : original?.minimumQty ?? 1,
  //         maxOrderQty:
  //           original?.promotionType === SchemeTypes.BUYXGETY ||
  //           original?.promotionType === 'buy_x_get_y'
  //             ? Number(original?.qtyXTo)
  //             : original?.maximumQty ?? 100,
  //       };

  //       return <AddToCart selectedOrder={selectedOrder} isScheme={true} />;
  //     },
  //   },
  // ];

  const defaultColor = theme.text.primary;
  const columColors: Partial<Record<ColumnKey, string>> = {
    poNo: theme.table.underline,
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
    columnKey: ColumnKey,
    color: string,
    onClick?: () => void
  ) => {
    const original = data?.row.original;
    const { field, isAdditional } = columnConfig[columnKey];

    // const value = getValue(original, field);
    const value = original[field];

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
      justifyContent: field === 'poNo' ? 'flex-start' : 'center',
      paddingLeft: field === 'poNo' ? 10 : undefined,
      alignItems: 'center',
      marginLeft:
        field === 'invoiceQty' || field === 'invoiceAmt' ? 10 : undefined,
    };

    switch (columnKey) {
      case 'status':
        return schemeStatus(value.startsAt, value.endsAt, false);
      case 'skuCode':
        return (
          <p
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
              color: theme.text.primary,
              // marginLeft: 2,
            }}
          >
            {value.promotionType === SchemeTypes.BUYXGETY
              ? value.skusX
              : value.promotionType === 'product_discount' ||
                value.promotionType === SchemeTypes.PRODUCTDISCOUNT
              ? value.sku
              : '-'}
          </p>
        );
      case 'schemeType':
        return (
          <div
            style={{
              display: 'inline-block',
            }}
          >
            <span
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
              }}
            >
              {value === SchemeTypes.BUYXGETY ? 'FreeProduct' : 'Offer'}
            </span>
            {value === SchemeTypes.BUYXGETY
              ? getSvgComponent(sellerSVGS.FreeItemIcon)
              : value === 'product_discount' ||
                value === SchemeTypes.PRODUCTDISCOUNT
              ? getSvgComponent(sellerSVGS.DiscountIcon)
              : null}
          </div>
        );
      case 'pts':
        return (
          <p
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
              color: theme.text.primary,
              textAlign: 'right',
            }}
          >
            {Boolean(value) ? `₹${(Number(value) / 100 ?? 0).toFixed(2)}` : '-'}
          </p>
        );
      case 'discount':
        return (
          <p
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
              color: theme.text.primary,
              textAlign: 'right',
            }}
          >
            {value.promotionType === SchemeTypes.BUYXGETY
              ? '-'
              : value.discountPercentage
              ? `${value.discountPercentage}%`
              : '-'}
          </p>
        );
      case 'freeQty':
        return (
          <p
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
              color: theme.text.primary,
              textAlign: 'right',
            }}
          >
            {value.promotionType === SchemeTypes.BUYXGETY
              ? value.qtyY
              : '-'}
          </p>
        );
      case 'addToCart':
        const selectedOrder: ProductQnty = {
          id: parseInt(
            value.promotionType === SchemeTypes.BUYXGETY ||
              value.promotionType === 'buy_x_get_y'
              ? JSON.parse(value.variantIdsX)[0]
              : JSON.parse(value.productVariantIds)[0]
          ),
          baseUom: value.baseUom ? value.baseUom : '-',
          minOrderQty:
            value.promotionType === SchemeTypes.BUYXGETY ||
            value.promotionType === 'buy_x_get_y'
              ? Number(value.qtyXFrom)
              : value.minimumQty ?? 1,
          maxOrderQty:
            value.promotionType === SchemeTypes.BUYXGETY ||
            value.promotionType === 'buy_x_get_y'
              ? Number(value.qtyXTo)
              : value.maximumQty ?? 100,
        };

        return <AddToCart selectedOrder={selectedOrder} isScheme={true} />;
      default:
        return (
          <div style={standardCellStyle} onClick={onClick}>
            <p style={standardTextStyle(color)}>{value}</p>
          </div>
        );
    }
  };

  const tableHeader = (headerConfig: ColumnConfig) => {
    if (headerConfig.isAdditional) {
      return null;
    }

    const handleSort = () => {
      // sortByColumns(headerText);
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

  const columns = Object.keys(columnConfig).map((id) => {
    const key = id as ColumnKey;
    return {
      id,
      header: () => tableHeader(columnConfig[key]),
      cell: (data: { row: Row }) =>
        renderCell(data, key, columColors[key] || defaultColor),
    };
  });

  // const requiredColumns = isFilterSelected
  //   ? editIcon
  //     ? columnData.filter((x) =>
  //         [
  //           'Scheme Code',
  //           'status',
  //           'SKU Code',
  //           'Title',
  //           'Scheme Type',
  //           'PTS',
  //           'Min Qty',
  //           'Free Qty',
  //           'Discount',
  //         ].includes(x.id)
  //       )
  //     : columnData.filter((x) =>
  //         [
  //           'Scheme Code',
  //           'status',
  //           'SKU Code',
  //           'Title',
  //           'Scheme Type',
  //           'PTS',
  //           'Min Qty',
  //           'Free Qty',
  //           'Discount',
  //           'addToCart',
  //         ].includes(x.id)
  //       )
  //   : editIcon
  //   ? columnData.filter((x) =>
  //       [
  //         'Scheme Code',
  //         'status',
  //         'SKU Code',
  //         'Title',
  //         'Scheme Type',
  //         'PTS',
  //         'Min Qty',
  //         'Free Qty',
  //         'Discount',
  //       ].includes(x.id)
  //     )
  //   : columnData.filter((x) =>
  //       [
  //         'Scheme Code',
  //         'status',
  //         'SKU Code',
  //         'Title',
  //         'Scheme Type',
  //         'PTS',
  //         'Min Qty',
  //         'Free Qty',
  //         'Discount',
  //         'addToCart',
  //       ].includes(x.id)
  //     );

  const generateNewData = (schemes: any) => {
    const newSchemes = schemes?.filter((x) => x?.promotionType !== null);

    return newSchemes.map((item) => {
      return {
        schemeCode: item?.promotionCode,
        status: {
          startsAt: item?.startsAt,
          endsAt: item?.endsAt,
        },
        skuCode: {
          promotionType: item?.promotionType,
          skusX: item?.skusX,
          sku: item?.sku,
        },
        schemeTitle: item?.name,
        schemeType: item?.promotionType,
        pts: item?.pts,
        minQty: item?.minimumQty,
        freeQty: {
          promotionType: item?.promotionType,
          qtyY: item?.qtyY,
        },
        discount: {
          promotionType: item?.promotionType,
          discountPercentage: item?.discountPercentage,
        },
        addToCart: {
          promotionType: item?.promotionType,
          baseUom: item?.baseUom,
          variantIdsX: item?.variantIdsX,
          productVariantIds: item?.productVariantIds,
          qtyXFrom: item?.qtyXFrom,
          minimumQty: item?.minimumQty,
          qtyXTo: item?.qtyXTo,
          maximumQty: item?.maximumQty,
        },
      };
    });
  };

  console.log('columns: ', columns);
  console.log('schemes: ', schemes);
  console.log('newData: ', generateNewData(schemes));

  return (
    <AllInclusiveTable
      // columns={columnData}
      columns={columns}
      data={generateNewData(schemes) ?? []}
    />
  );
};

export default SchemesList;
