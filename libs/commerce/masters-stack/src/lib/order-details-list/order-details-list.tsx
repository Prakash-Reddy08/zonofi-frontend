import React, { useContext } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  colors,
  getFormattedAmount,
  ReactTable,
  ThemeContext,
  titleTruncate,
  CustomPopUp,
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

  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'SKU Code':
          return '9vw';
        case 'Product Title':
          return '9vw';
        case 'PTS':
          return '6vw';
        case 'Tax (GST)':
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
      'Tax (GST)'
    ];
    const justifyContent = numberList.includes(headerText) ? 'flex-end' : 'flex-start';
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: justifyContent,
          alignItems: 'flex-start',
          width: renderWidth(),
        }}
      >
        <p
          style={{
            fontSize: 14,
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.bold.fontFamily,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'flex-start',
            justifyContent: justifyContent,
          }}
        >
          {sortByList.includes(headerText) ? (
            <>
              {headerText}
              <img
                src={SVGS.SortIcon}
                style={{ marginLeft: 10, marginTop: 5 }}
              />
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
            {data?.productVariant?.translations[0]?.name.length < 20 ? (
              <p
                style={{
                  fontSize: 16,
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
              >
                {data?.productVariant?.translations[0]?.name ?? '-'}
              </p>
            ) : (
              <CustomPopUp
                icon={
                  <p
                    style={{
                      fontSize: 16,
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      padding: 0,
                      margin: 0,
                      marginBottom: 3,
                    }}
                  >
                    {titleTruncate(
                      data?.productVariant?.translations[0]?.name ?? '-',
                      20
                    )}
                  </p>
                }
                arrow={true}
                color={'#9399B0'}
                event={'hover'}
                content={
                  <span
                    style={{
                      color: colors.white.color,
                      fontSize: 16,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    }}
                  >
                    {data?.productVariant?.translations[0]?.name}
                  </span>
                }
                padding={'10px'}
                border={{
                  borderRadius: 3,
                }}
              />
            )}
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
              {getFormattedAmount(Number(data?.unitPrice) / 100)}
            </p>
          </div>
        );
      },
    },
    {
      id: 'tax',
      Header: () => tableHeader('Tax (GST)'),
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
              {`${getFormattedAmount(
                (Number(data.linePriceWithTax) - Number(data.linePrice)) / 100
              )}`}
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
              {getFormattedAmount(Number(data?.proratedLinePriceWithTax) / 100)}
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
            >
              {getFormattedAmount(
                Number(data?.discountedLinePriceWithTax) / 100
              )}
            </p>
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
