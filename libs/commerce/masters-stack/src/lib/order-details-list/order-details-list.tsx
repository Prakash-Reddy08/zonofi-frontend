import React, { useContext } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  colors,
  getFormattedAmount,
  ReactTable,
  ThemeContext,
} from '@zonofi/shared';
import moment from 'moment';
import { View } from 'react-native';
import { LineData } from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface OrderDetailsListProps {
  data: LineData[];
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  setSelectedId: (id: number) => void;
  setIsOpen: (state: boolean) => void;
}

export const OrderDetailsList: React.FC<OrderDetailsListProps> = ({
  data,
  selectedIds,
  setSelectedIds,
  setSelectedId,
  setIsOpen,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const orderList: any = [
    {
      id: 1,
      skuCode: 'TNQ9Y6M2NK',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      offer: '10%',
      pts: '₹ 275.00',
      invAmt: '₹ 86,631.00',
      invItems: 13,
    },
    {
      id: 2,
      skuCode: 'WHW2WE6HD8',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      offer: '10%',
      pts: '₹ 275.00',
      invAmt: '₹ 86,631.00',
      invItems: 13,
    },
    {
      id: 3,
      skuCode: 'TNQ9Y6M2NA',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      offer: '10%',
      pts: '₹ 275.00',
      invAmt: '₹ 86,631.00',
      invItems: 13,
    },
    {
      id: 4,
      skuCode: 'TNQ9Y6M2NB',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      offer: '10%',
      pts: '₹ 275.00',
      invAmt: '₹ 86,631.00',
      invItems: 13,
    },
    {
      id: 5,
      skuCode: 'TNQ9Y6M2NC',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      offer: '10%',
      pts: '₹ 275.00',
      invAmt: '₹ 86,631.00',
      invItems: 13,
    },
    {
      id: 6,
      skuCode: 'TNQ9Y6M2NR',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      offer: '10%',
      pts: '₹ 275.00',
      invAmt: '₹ 86,631.00',
      invItems: 13,
    },
    {
      id: 7,
      skuCode: 'TNQ9Y6M2NJ',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      offer: '10%',
      pts: '₹ 275.00',
      invAmt: '₹ 86,631.00',
      invItems: 13,
    },
    {
      id: 8,
      skuCode: 'TNQ9Y6M2NM',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      offer: '10%',
      pts: '₹ 275.00',
      invAmt: '₹ 86,631.00',
      invItems: 13,
    },
    {
      id: 9,
      skuCode: 'TNQ9Y6M2ND',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      offer: '10%',
      pts: '₹ 275.00',
      invAmt: '₹ 86,631.00',
      invItems: 13,
    },
    {
      id: 10,
      skuCode: 'TNQ9Y6M2NM',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      offer: '10%',
      pts: '₹ 275.00',
      invAmt: '₹ 86,631.00',
      invItems: 13,
    },
  ];
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'SKU Code':
          return '9vw';
        case 'Product Title':
          return '9vw';
        case 'PTS':
          return '6vw';
        case 'Ordered Qty':
          return '6vw';
        case 'Invoiced Items':
          return '9vw';
        case 'Ordered Amt':
          return '6vw';
        case 'Invoiced Amt':
          return '6vw';
        case 'Offer/Free':
          return '6vw';
        default:
          return '3vw';
      }
    };
    const paddingLeft = headerText === 'SKU Code' ? 10 : 0;
    const sortByList = [
      'PTS',
      'Ordered Qty',
      'Invoiced Items',
      'Ordered Amt',
      'Invoiced Amt',
      'Offer/Free',
    ];
    const numberList = [
      'PTS',
      'Ordered Qty',
      'Invoiced Items',
      'Ordered Amt',
      'Invoiced Amt',
      'Offer/Free',
    ];
    let justifyContent = numberList.includes(headerText) ? 'end' : 'flex-start';
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: justifyContent,
          width: renderWidth(),
          // paddingLeft,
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
            <>
              {headerText === 'SKU Code' && (
                <img
                  src={
                    selectedIds?.length > 0
                      ? selectedIds?.length === data?.length
                        ? SVGS.Checked
                        : SVGS.Neutral
                      : SVGS.DefaultCheck
                  }
                  style={{ paddingRight: 20, paddingLeft: 5 }}
                  onClick={() => {
                    const temp = data?.map((x: any) => x?.id);
                    if (selectedIds?.length !== 0) {
                      setSelectedIds([]);
                    } else {
                      setSelectedIds(temp);
                    }
                  }}
                />
              )}
              {headerText}
            </>
          )}
        </p>
      </div>
    );
  };
  const columns = [
    {
      id: 'sku',
      Header: () => tableHeader('SKU Code'),
      accessor: (data: LineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <img
              src={
                selectedIds?.includes(data?.id)
                  ? SVGS.Checked
                  : SVGS.DefaultCheck
              }
              style={{ paddingRight: 20, paddingLeft: 5 }}
              onClick={() => {
                selectedIds?.includes(data?.id)
                  ? setSelectedIds(selectedIds.filter((x) => x !== data?.id))
                  : setSelectedIds([...selectedIds, data?.id]);
              }}
            />
            <p
              style={{
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.table.underline,
                textDecoration: 'underline',
              }}
              onClick={() => {
                setIsOpen(true);
                setSelectedId(Number(data?.productVariant?.sku));
              }}
            >
              {data?.productVariant?.sku ?? '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'title',
      Header: () => tableHeader('Product Title'),
      accessor: (data: LineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.productVariant?.translations[0]?.name ?? '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'pts',
      Header: () => tableHeader('PTS'),
      accessor: (data: LineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: '6vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {getFormattedAmount(Number(data?.proratedUnitPriceWithTax))}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderedQty',
      Header: () => tableHeader('Ordered Qty'),
      accessor: (data: LineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: '6vw',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.quantity}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderedAmt',
      Header: () => tableHeader('Ordered Amt'),
      accessor: (data: LineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: '6vw',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {getFormattedAmount(Number(data?.proratedLinePriceWithTax))}
            </p>
          </div>
        );
      },
    },
    {
      id: 'offer',
      Header: () => tableHeader('Offer/Free'),
      accessor: (data: LineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: '6vw',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            ></p>
          </div>
        );
      },
    },
    {
      id: 'invoicedItems',
      Header: () => tableHeader('Invoiced Items'),
      accessor: (data: LineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: '9vw',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.invoice?.totalQty}
            </p>
          </div>
        );
      },
    },
    {
      id: 'invoiceAmt',
      Header: () => tableHeader('Invoiced Amt'),
      accessor: (data: LineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: '6vw',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.invoice?.totalAmount}
            </p>
          </div>
        );
      },
    },
  ];
  return (
    <View style={{ flex: 1, height: '90vh' }}>
      <ReactTable
        columns={columns}
        data={data ?? []}
        isCustomer={false}
        navigation={() => {}}
        padding={5}
        rowBorder={true}
      />
    </View>
  );
};

export default OrderDetailsList;
