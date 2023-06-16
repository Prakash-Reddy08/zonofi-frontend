import { CustomPopUp, SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  OrderData,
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
import moment from 'moment';
import React, { useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import DownloadButton from '../download-button/download-button';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import generateColumns from '../generate-columns/generate-columns';
import EStyleSheet from 'react-native-extended-stylesheet';
import './styles.css'

/* eslint-disable-next-line */
export interface OrdersListProps {
  navigate: (path?: string) => void;
  ordersListData: any;
  columns: any;
  calculatedWidth: string;
  data: OrderData[];
}

export const OrdersList: React.FC<OrdersListProps> = ({
  navigate,
  data,
  ordersListData,
  columns,
  calculatedWidth,
}) => {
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

  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Order No':
          return '6vw';
        case 'PO No.':
          return '9vw';
        case 'Order Date':
          return '6vw';
        case 'Status':
          return '9vw';
        case 'CO No.':
          return '6vw';
        case 'SKU Count':
          return '6vw';
        case 'Ordered Amt':
          return '6vw';
        case 'Invoice No.':
          return '9vw';
        case 'Invoice Amt':
          return '6vw';
        case 'Invoice Qty':
          return '6vw';
        default:
          return '3vw';
      }
    };
    const paddingLeft = headerText === 'Order No' ? 10 : 0;
    const sortByList = [
      'Order Date',
      'SKU Count',
      'Ordered Amt',
      'Invoice Amt',
      'Invoice Qty',
    ];
    const numberList = [
      'SKU Count',
      'Ordered Amt',
      'Invoice Amt',
      'Invoice Qty',
      '',
    ];
    let justifyContent = numberList.includes(headerText) ? 'end' : 'flex-start';

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: justifyContent,
          width: renderWidth(),
          paddingLeft,
        }}
      >
        <p
          style={{
            fontSize: 14,
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          {sortByList.includes(headerText) ? (
            <>
              {headerText}
              <img src={SVGS.SortIcon} style={{ marginLeft: 10 }} />
            </>
          ) : (
            <>{headerText}</>
          )}
        </p>
      </div>
    );
  };
  // const columns = [
  //   {
  //     id: 'orderNo',
  //     Header: () => tableHeader('Order No'),
  //     accessor: (data: OrderData) => {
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
  //             {data?.id}
  //             {data?.isSpecial && <img src={SVGS.Special} />}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'poNo',
  //     Header: () => tableHeader('PO No.'),
  //     accessor: (data: OrderData) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
  //             width: '9vw',
  //           }}
  //         >
  //           {data?.poFile?.map((x, index) =>
  //             index < 1 ? (
  //               <p
  //                 style={{
  //                   fontSize: 16,
  //                   color: theme.text.primary,
  //                   fontFamily: theme.fontConfig.regular.fontFamily,
  //                 }}
  //               >
  //                 {x?.poNumber}
  //               </p>
  //             ) : (
  //               <CustomPopUp
  //                 icon={<>{data?.poFile?.length - 1}</>}
  //                 event={'click'}
  //                 arrow={true}
  //                 color={'#9399B0'}
  //                 arrowColor={'#9399B0'}
  //                 content={
  //                   <span
  //                     style={{
  //                       color: colors.white.color,
  //                       fontSize: 16,
  //                       fontFamily: theme.fontConfig.regular.fontFamily,
  //                     }}
  //                   >
  //                     {data?.poFile?.map((x, index) =>
  //                       index >= 1 ? <>{x?.poNumber}</> : <></>
  //                     )}
  //                   </span>
  //                 }
  //                 padding={'10px'}
  //                 border={{
  //                   borderRadius: 3,
  //                 }}
  //               />
  //             )
  //           )}
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'date',
  //     Header: () => tableHeader('Order Date'),
  //     accessor: (data: OrderData) => {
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
  //             {moment(data?.orderMetaData?.createdDate).format('DD/MM/YYYY')}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'status',
  //     Header: () => tableHeader('Status'),
  //     accessor: (data: OrderData) => {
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
  //     accessor: (data: OrderData) => {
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
  //             {/* {data?.coNo} */}
  //             {'-'}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },

  //   {
  //     id: 'skuCount',
  //     Header: () => tableHeader('SKU Count'),
  //     accessor: (data: OrderData) => {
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
  //             {data?.orderLine?.length}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'orderedAmt',
  //     Header: () => tableHeader('Ordered Amt'),
  //     accessor: (data: OrderData) => {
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
  //             ₹{data?.total ?? '-'}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'invoiceNo',
  //     Header: () => tableHeader('Invoice No.'),
  //     accessor: (data: OrderData) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
  //             width: '9vw',
  //             alignItems: 'center',
  //           }}
  //         >
  //           {data?.invoice?.invoices?.map((x, index) =>
  //             index < 1 ? (
  //               <p
  //                 style={{
  //                   fontSize: 16,
  //                   color: theme.text.primary,
  //                   fontFamily: theme.fontConfig.regular.fontFamily,
  //                 }}
  //               >
  //                 {x?.id}
  //               </p>
  //             ) : (
  //               <CustomPopUp
  //                 icon={<>{data?.invoice?.invoices?.length - 1}</>}
  //                 event={'click'}
  //                 arrow={true}
  //                 color={'#9399B0'}
  //                 arrowColor={'#9399B0'}
  //                 content={
  //                   <span
  //                     style={{
  //                       color: colors.white.color,
  //                       fontSize: 16,
  //                       fontFamily: theme.fontConfig.regular.fontFamily,
  //                     }}
  //                   >
  //                     {data?.invoice?.invoices?.map((x, index) =>
  //                       index >= 1 ? <>{x?.id}</> : <></>
  //                     )}
  //                   </span>
  //                 }
  //                 padding={'10px'}
  //                 border={{
  //                   borderRadius: 3,
  //                 }}
  //               />
  //             )
  //           )}
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'invoiceAmt',
  //     Header: () => tableHeader('Invoice Amt'),
  //     accessor: (data: OrderData) => {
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
  //             ₹{data?.invoice?.totalAmount ?? '-'}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'invoiceQty',
  //     Header: () => tableHeader('Invoice Qty'),
  //     accessor: (data: OrderData) => {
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
  //             {data?.invoice?.totalQty}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   // {
  //   //   id: 'cart',
  //   //   Header: () => tableHeader(''),
  //   //   accessor: (data: OrderData) => {
  //   //     return (
  //   //       <div
  //   //         style={{
  //   //           display: 'flex',
  //   //           flexDirection: 'row',
  //   //           justifyContent: 'end',
  //   //           width: '6vw',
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
  //   //     );
  //   //   },
  //   // },
  //   {
  //     id: 'download',
  //     Header: () => tableHeader(''),
  //     accessor: (data: OrderData) => {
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
  //           <DownloadButton id={data?.id} fromTable={true} />
  //         </div>
  //       );
  //     },
  //   },
  // ];
  return (
    <View style={[styles.mainTable, { 
       height: '75vh'
        }]}>
      <ReactTable
        className="flex-table-2"
        columns={columns}
        data={data ?? []}
        // data={ordersListData ?? []}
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
  },
});

export default OrdersList;
