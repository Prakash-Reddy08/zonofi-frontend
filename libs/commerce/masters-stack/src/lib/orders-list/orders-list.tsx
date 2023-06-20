import { SVGS } from '@zonofi/commerce-design-system';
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
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import './styles.css';

/* eslint-disable-next-line */
export interface OrdersListProps {
  navigate: (path?: string) => void;
  columns: any;
  calculatedWidth: string;
  data: OrderData[];
}

export const OrdersList: React.FC<OrdersListProps> = ({
  navigate,
  data,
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
    const justifyContent = numberList.includes(headerText) ? 'end' : 'flex-start';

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

  return (
    <View
      style={[
        styles.mainTable,
        {
          height: '75vh',
        },
      ]}
    >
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
