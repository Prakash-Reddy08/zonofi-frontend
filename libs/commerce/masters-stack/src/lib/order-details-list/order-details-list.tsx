import React, { useContext } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  AllInclusiveTable,
  colors,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
  ReactTable,
  ThemeContext,
} from '@zonofi/shared';
import moment from 'moment';
import { View } from 'react-native';
import { LineData } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';

/* eslint-disable-next-line */
export interface OrderDetailsListProps {
  data: LineData[];
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  setSelectedId: (id: number) => void;
  setIsOpen: (state: boolean) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number) => void;
}

export const OrderDetailsList: React.FC<OrderDetailsListProps> = ({
  data,
  selectedIds,
  setSelectedIds,
  setSelectedId,
  setIsOpen,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  // const tableHeader = (headerText: string) => {
  //   const renderWidth = () => {
  //     switch (headerText) {
  //       case 'SKU Code':
  //         return '9vw';
  //       case 'Product Title':
  //         return '9vw';
  //       case 'PTS':
  //         return '6vw';
  //       case 'Ordered Qty':
  //         return '6vw';
  //       case 'Invoiced Items':
  //         return '9vw';
  //       case 'Ordered Amt':
  //         return '6vw';
  //       case 'Invoiced Amt':
  //         return '6vw';
  //       case 'Offer/Free':
  //         return '6vw';
  //       default:
  //         return '3vw';
  //     }
  //   };
  //   const paddingLeft = headerText === 'SKU Code' ? 10 : 0;
  //   const sortByList = [
  //     'PTS',
  //     'Ordered Qty',
  //     'Invoiced Items',
  //     'Ordered Amt',
  //     'Invoiced Amt',
  //     'Offer/Free',
  //   ];
  //   const numberList = [
  //     'PTS',
  //     'Ordered Qty',
  //     'Invoiced Items',
  //     'Ordered Amt',
  //     'Invoiced Amt',
  //     'Offer/Free',
  //   ];
  //   let justifyContent = numberList.includes(headerText) ? 'end' : 'flex-start';
  //   return (
  //     <div
  //       style={{
  //         display: 'flex',
  //         flexDirection: 'row',
  //         justifyContent: justifyContent,
  //         width: renderWidth(),
  //       }}
  //     >
  //       <p
  //         style={{
  //           fontSize: 14,
  //           color: colors.manatee.color,
  //           fontFamily: theme.fontConfig.bold.fontFamily,
  //         }}
  //       >
  //         {sortByList.includes(headerText) ? (
  //           <>
  //             {headerText}
  //             <img src={SVGS.SortIcon} style={{ marginLeft: 10 }} />
  //           </>
  //         ) : (
  //           <>
  //             {headerText === 'SKU Code' && (
  //               <img
  //                 src={
  //                   selectedIds?.length > 0
  //                     ? selectedIds?.length === data?.length
  //                       ? SVGS.Checked
  //                       : SVGS.Neutral
  //                     : SVGS.DefaultCheck
  //                 }
  //                 style={{ paddingRight: 20, paddingLeft: 5 }}
  //                 onClick={() => {
  //                   const temp = data?.map((x: any) => x?.id);
  //                   if (selectedIds?.length !== 0) {
  //                     setSelectedIds([]);
  //                   } else {
  //                     setSelectedIds(temp);
  //                   }
  //                 }}
  //               />
  //             )}
  //             {headerText}
  //           </>
  //         )}
  //       </p>
  //     </div>
  //   );
  // };
  // const columns = [
  //   {
  //     id: 'sku',
  //     Header: () => tableHeader('SKU Code'),
  //     accessor: (data: LineData) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
  //             width: '9vw',
  //           }}
  //         >
  //           <img
  //             src={
  //               selectedIds?.includes(data?.id)
  //                 ? SVGS.Checked
  //                 : SVGS.DefaultCheck
  //             }
  //             style={{ paddingRight: 20, paddingLeft: 5 }}
  //             onClick={() => {
  //               selectedIds?.includes(data?.id)
  //                 ? setSelectedIds(selectedIds.filter((x) => x !== data?.id))
  //                 : setSelectedIds([...selectedIds, data?.id]);
  //             }}
  //           />
  //           <p
  //             style={{
  //               fontSize: 16,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //               color: theme.table.underline,
  //               textDecoration: 'underline',
  //             }}
  //             onClick={() => {
  //               setIsOpen(true);
  //               setSelectedId(Number(data?.productVariant?.sku));
  //             }}
  //           >
  //             {data?.productVariant?.sku ?? '-'}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'title',
  //     Header: () => tableHeader('Product Title'),
  //     accessor: (data: LineData) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
  //             width: '9vw',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {data?.productVariant?.translations[0]?.name ?? '-'}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'pts',
  //     Header: () => tableHeader('PTS'),
  //     accessor: (data: LineData) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'end',
  //             width: '6vw',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {getFormattedAmount(Number(data?.unitPrice) / 100)}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'orderedQty',
  //     Header: () => tableHeader('Ordered Qty'),
  //     accessor: (data: LineData) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'end',
  //             width: '6vw',
  //             alignItems: 'center',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {data?.quantity}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'orderedAmt',
  //     Header: () => tableHeader('Ordered Amt'),
  //     accessor: (data: LineData) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'end',
  //             width: '6vw',
  //             alignItems: 'center',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {getFormattedAmount(Number(data?.proratedLinePriceWithTax) / 100)}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'offer',
  //     Header: () => tableHeader('Offer/Free'),
  //     accessor: (data: LineData) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'end',
  //             width: '6vw',
  //             alignItems: 'center',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {getFormattedAmount(Number(data?.discountedLinePriceWithTax) / 100)}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'invoicedItems',
  //     Header: () => tableHeader('Invoiced Items'),
  //     accessor: (data: LineData) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'end',
  //             width: '9vw',
  //             alignItems: 'center',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {data?.invoice?.totalQty}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'invoiceAmt',
  //     Header: () => tableHeader('Invoiced Amt'),
  //     accessor: (data: LineData) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'end',
  //             width: '6vw',
  //             alignItems: 'center',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {data?.invoice?.totalAmount}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  // ];

  const getRowCellDataMap = (orderItems: LineData[]) => {
    const sortedOrderByOrderId =
      [...orderItems].sort(
        (orderItem1, orderItem2) => orderItem2.id - orderItem1.id
      ) ?? []; // in DESC
    return sortedOrderByOrderId.map((item) => {
      return {
        skuCode: {
          title: item?.productVariant?.sku ?? '-',
          image: (
            <img
              src={
                selectedIds?.includes(item?.id)
                  ? SVGS.Checked
                  : SVGS.DefaultCheck
              }
              style={{ paddingRight: 20, paddingLeft: 5 }}
              onClick={() => {
                selectedIds?.includes(item?.id)
                  ? setSelectedIds(selectedIds.filter((x) => x !== item?.id))
                  : setSelectedIds([...selectedIds, item?.id]);
              }}
            />
          ),
          isHyperLink: true,
          navigate: () => {
            setIsOpen(true);
            setSelectedId(Number(item?.productVariant?.sku));
          },
        },
        productTitle: item?.productVariant?.translations[0]?.name ?? '-',
        pts: getFormattedAmount(Number(item?.unitPrice) / 100),
        orderedQty: item?.quantity,
        orderedAmt: getFormattedAmount(
          Number(item?.proratedLinePriceWithTax) / 100
        ),
        offer:
          getFormattedAmount(Number(item?.discountedLinePriceWithTax) / 100) ||
          '-',
        invoicedItems: item?.invoice?.totalQty,
        invoicedAmt: item?.invoice?.totalAmount,
      };
    });
  };

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === data?.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      const temp = data?.map((x: any) => x?.id);
      if (selectedIds?.length !== 0) {
        setSelectedIds([]);
      } else {
        setSelectedIds(temp);
      }
    },
  };
  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    handleNavigate,
    checkboxData
  );
  return (
    <View style={{ flex: 1, height: '90vh' }}>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(data ?? [])}
      />
    </View>
  );
};

export default OrderDetailsList;
