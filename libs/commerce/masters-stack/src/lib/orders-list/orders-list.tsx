import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  updateHeaderVisible,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  checkRouteType,
  colors,
  ReactTable,
  ThemeContext,
  titleTruncate,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import generateColumns from '../generate-columns/generate-columns';
import EStyleSheet from 'react-native-extended-stylesheet';

/* eslint-disable-next-line */
export interface OrdersListProps {
  navigate: (path?: string) => void;
  ordersListData: any;
  columns: any;
  calculatedWidth: string
}

export const OrdersList: React.FC<OrdersListProps> = ({ navigate, ordersListData, columns, calculatedWidth }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
 
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const handleNavigate = (id: number) => {
    navigate(
      `/admin/${checkRouteType(
        principalWorkspaceDetails?.type ?? ''
      )}/orderDetails?oid=${id}`
    );
    dispatch(updateHeaderVisible(false));
  };
  // const tableHeader = (headerText: string) => {
  //   const renderWidth = () => {
  //     switch (headerText) {
  //       case 'Order No':
  //         return '6vw';
  //       case 'PO No.':
  //         return '9vw';
  //       case 'Order Date':
  //         return '6vw';
  //       case 'Status':
  //         return '9vw';
  //       case 'CO No.':
  //         return '6vw';
  //       case 'SKU Count':
  //         return '6vw';
  //       case 'Ordered Amt':
  //         return '6vw';
  //       case 'Invoice No.':
  //         return '6vw';
  //       case 'Invoice Amt':
  //         return '6vw';
  //       case 'Invoice Qty':
  //         return '6vw';
  //       default:
  //         return '3vw';
  //     }
  //   };
  //   const paddingLeft = headerText === 'Order No' ? 10 : 0;
  //   const sortByList = [
  //     'Order Date',
  //     'SKU Count',
  //     'Ordered Amt',
  //     'Invoice Amt',
  //     'Invoice Qty',
  //   ];
  //   const numberList = [
  //     'SKU Count',
  //     'Ordered Amt',
  //     'Invoice Amt',
  //     'Invoice Qty',
  //     '',
  //   ];
  //   const justifyContent = numberList.includes(headerText)
  //     ? 'end'
  //     : 'flex-start';

  //   return (
  //     <div
  //       style={{
  //         display: 'flex',
  //         flexDirection: 'row',
  //         justifyContent: justifyContent,
  //         width: renderWidth(),
  //         paddingLeft,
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
  //           <>{headerText}</>
  //         )}
  //       </p>
  //     </div>
  //   );
  // };
  // const columns = [
  //   {
  //     id: 'orderNo',
  //     Header: () => tableHeader('Order No'),
  //     accessor: (data: any) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
  //             width: '6vw',
  //             paddingLeft: 10,
  //           }}
  //           onClick={() => {
  //             handleNavigate(data?.id);
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.table.underline,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //               textDecoration: 'underline',
  //             }}
  //           >
  //             {/* {data.id} */}
  //             {data?.orderNo}
  //             {/* {data.fulfillmentLocationCode} */}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'poNo',
  //     Header: () => tableHeader('PO No.'),
  //     accessor: (data: any) => {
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
  //             {data?.poNo}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'date',
  //     Header: () => tableHeader('Order Date'),
  //     accessor: (data: any) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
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
  //             {data?.orderDate}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'status',
  //     Header: () => tableHeader('Status'),
  //     accessor: (data: any) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
  //             width: '9vw',
  //           }}
  //         >
  //           <OrderStatusTags orderStatus={data?.status} inList={true} />
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'coNo',
  //     Header: () => tableHeader('CO No.'),
  //     accessor: (data: any) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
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
  //             {data?.coNo}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },

  //   {
  //     id: 'skuCount',
  //     Header: () => tableHeader('SKU Count'),
  //     accessor: (data: any) => {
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
  //             {data?.skuCount}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'orderedAmt',
  //     Header: () => tableHeader('Ordered Amt'),
  //     accessor: (data: any) => {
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
  //             {data?.orderedAmt}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'invoiceNo',
  //     Header: () => tableHeader('Invoice No.'),
  //     accessor: (data: any) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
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
  //             {data?.invNo}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'invoiceAmt',
  //     Header: () => tableHeader('Invoice Amt'),
  //     accessor: (data: any) => {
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
  //             {data?.invAmt}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'invoiceQty',
  //     Header: () => tableHeader('Invoice Qty'),
  //     accessor: (data: any) => {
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
  //             {data?.invQty}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'cart',
  //     Header: () => tableHeader(''),
  //     accessor: (data: any) => {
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
  //           <Icon
  //             type={'antdesign'}
  //             name={'shoppingcart'}
  //             color={'#4481B4'}
  //             size={16}
  //           />
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'download',
  //     Header: () => tableHeader(''),
  //     accessor: (data: any) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'end',
  //             width: '3vw',
  //             alignItems: 'center',
  //           }}
  //         >
  //           <Icon
  //             type={'antdesign'}
  //             name={'download'}
  //             color={'#4481B4'}
  //             size={16}
  //           />
  //         </div>
  //       );
  //     },
  //   },
  // ];
  // const deafultColumnMap = {
  //   orderNo: {
  //     name: 'Order No.',
  //     width: '6vw',
  //     isSortBy: false,
  //     isNumberList: false,
  //   },
  //   poNo: {
  //     name: 'PO No.',
  //     width: '9vw',
  //     isSortBy: false,
  //     isNumberList: false,
  //   },
  //   orderDate: {
  //     name: 'Order Date',
  //     width: '6vw',
  //     isSortBy: true,
  //     isNumberList: false,
  //   },
  //   status: {
  //     name: 'Status',
  //     width: '9vw',
  //     isSortBy: false,
  //     isNumberList: false,
  //   },
  //   coNo: {
  //     name: 'CO No.',
  //     width: '6vw',
  //     isSortBy: false,
  //     isNumberList: false,
  //   },
  //   skuCount: {
  //     name: 'SKU Count',
  //     width: '6vw',
  //     isSortBy: true,
  //     isNumberList: true,
  //   },
  //   orderedAmt: {
  //     name: 'Ordered Amt',
  //     width: '6vw',
  //     isSortBy: false,
  //     isNumberList: true,
  //   },
  //   invNo: {
  //     name: 'Invoice No.',
  //     width: '6vw',
  //     isSortBy: false,
  //     isNumberList: false,
  //   },
  //   invAmt: {
  //     name: 'Invoice Amt',
  //     width: '6vw',
  //     isSortBy: false,
  //     isNumberList: true,
  //   },
  //   invQty: {
  //     name: 'Invoice Qty',
  //     width: '6vw',
  //     isSortBy: true,
  //     isNumberList: true,
  //   },
  // };

  // const defaultColumns = [
  //   'orderNo'
  //   , 'poNo', 'orderDate', 'status', 'coNo', 'skuCount', 'orderedAmt', 'invNo', 'invAmt', 'invQty'];
  // const columnWidthMap = {
  //   orderNo: '6vw',
  //   poNo: '9vw',
  //   orderDate: '6vw',
  //   status: '9vw',
  //   coNo: '6vw',
  //   skuCount: '6vw',
  //   orderedAmt: '6vw',
  //   invNo: '6vw',
  //   invAmt: '6vw',
  //   invQty: '6vw',
  // };
  // const sortData = {};

  // const defaultColumnObject: Iterable<any> = [
  //   [
  //     'orderNo',
  //     {
  //       name: 'Order No.',
  //       width: '6vw',
  //       isSortBy: false,
  //       isNumberList: false,
  //       type: 'link',
  //       // handleNavigate:(id: any) => {  handleNavigate(id)}
  //     },
  //   ],
  //   [
  //     'poNo',
  //     {
  //       name: 'PO No.',
  //       width: '9vw',
  //       isSortBy: false,
  //       isNumberList: false,
  //     },
  //   ],
  //   [
  //     'orderDate',
  //     {
  //       name: 'Order Date',
  //       width: '6vw',
  //       isSortBy: true,
  //       isNumberList: false,
  //       type: 'date'
  //     },
  //   ],
  //   [
  //     'status',
  //     {
  //       name: 'Status',
  //       width: '9vw',
  //       isSortBy: false,
  //       isNumberList: false,
  //       type: 'status'
  //     },
  //   ],
  //   [
  //     'coNo',
  //     {
  //       name: 'CO No.',
  //       width: '6vw',
  //       isSortBy: false,
  //       isNumberList: false,
  //     },
  //   ],
  //   [
  //     'skuCount',
  //     {
  //       name: 'SKU Count',
  //       width: '6vw',
  //       isSortBy: true,
  //       isNumberList: true,
  //       type: 'number'
  //     },
  //   ],
  //   [
  //     'orderedAmt',
  //     {
  //       name: 'Ordered Amt',
  //       width: '6vw',
  //       isSortBy: false,
  //       isNumberList: true,
  //       type: 'number'

  //     },
  //   ],
  //   [
  //     'invNo',
  //     {
  //       name: 'Invoice No.',
  //       width: '6vw',
  //       isSortBy: false,
  //       isNumberList: false,

  //     },
  //   ],
  //   [
  //     'invAmt',
  //     {
  //       name: 'Invoice Amt',
  //       width: '6vw',
  //       isSortBy: false,
  //       isNumberList: true,
  //       type: 'number'

  //     },
  //   ],
  //   [
  //     'invQty',
  //     {
  //       name: 'Invoice Qty',
  //       width: '6vw',
  //       isSortBy: true,
  //       isNumberList: true,
  //       type: 'number'

  //     },
  //   ],
  //   // [
  //   //   'cart',
  //   //   {
  //   //     name: '',
  //   //     width: '3vw',
  //   //     type: 'action',
  //   //     render: (
  //   //       <div
  //   //         style={{
  //   //           display: 'flex',
  //   //           flexDirection: 'row',
  //   //           justifyContent: 'end',
  //   //           width: '3vw',
  //   //           alignItems: 'center',
  //   //         }}
  //   //       >
  //   //         <Icon
  //   //           type={'antdesign'}
  //   //           name={'shoppingcart'}
  //   //           color={'#4481B4'}
  //   //           size={16}
  //   //         />
  //   //       </div>
  //   //     )
  //   //   }
  //   // ],
  //   // [
  //   //   'download',
  //   //   {
  //   //     name: '',
  //   //     width: '3vw',
  //   //     type: 'action',
  //   //     render: (
  //   //       <div
  //   //         style={{
  //   //           display: 'flex',
  //   //           flexDirection: 'row',
  //   //           justifyContent: 'end',
  //   //           width: '3vw',
  //   //           alignItems: 'center',
  //   //         }}
  //   //       >
  //   //         <Icon
  //   //           type={'antdesign'}
  //   //           name={'download'}
  //   //           color={'#4481B4'}
  //   //           size={16}
  //   //         />
  //   //       </div>
  //   //     )
  //   //   },
      
  //   // ]
  // ];
  // const actionColumns = [
  //   {
  //     name: '',
  //     width: '3vw',
  //     type: 'action',
  //     key: 'cart',
  //     render: (
  //       <div
  //         style={{
  //           display: 'flex',
  //           flexDirection: 'row',
  //           justifyContent: 'end',
  //           width: '3vw',
  //           alignItems: 'center',
  //         }}
  //       >
  //         <Icon
  //           type={'antdesign'}
  //           name={'shoppingcart'}
  //           color={'#4481B4'}
  //           size={16}
  //         />
  //       </div>
  //     )
  //   },
  //   {
  //     name: '',
  //     width: '3vw',
  //     type: 'action',
  //     key: 'download',
  //     render:  (
  //       <div
  //         style={{
  //           display: 'flex',
  //           flexDirection: 'row',
  //           justifyContent: 'end',
  //           width: '3vw',
  //           alignItems: 'center',
  //         }}
  //       >
  //         <Icon
  //           type={'antdesign'}
  //           name={'download'}
  //           color={'#4481B4'}
  //           size={16}
  //         />
  //       </div>
  //     )
  //   }


  // ]

  // const defaultColumnMap = new Map(defaultColumnObject);

  // const columns = generateColumns({
  //   rowData: ordersListData,
  //   defaultColumnMap,
  //   actionColumns
  // }).newColumns;
  return (
    <View style={[ styles.mainTable ,  { flex: 1, height: '90vh' } ]}>
      <ReactTable
        columns={columns}
        data={ordersListData ?? []}
        isCustomer={false}
        navigation={() => {}}
        padding={5}
        rowBorder={true}
        isCustomColumns={true}
        calculatedWidth={calculatedWidth}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainTable: {
    overflow: 'scroll',
    width: '100%',
    // backgroundColor: 'cyan',
    // borderColor: 'red'
  }
})

export default OrdersList;
