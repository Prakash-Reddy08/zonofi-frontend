import { SVGS, Tag } from '@zonofi/commerce-design-system';
import {
  CustomPopUp,
  ReactTable,
  Strings,
  ThemeContext,
  colors,
  customizeSvg,
  hash,
  titleTruncate,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useState } from 'react';
import { View, Text } from 'react-native';
import AddToCart from '../add-to-cart/add-to-cart';
import OfferTooltip from '../offer-tooltip/offer-tooltip';
import { POLineData } from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface OrderCartTableProps {
  sort: { by: string; direction: string };
  setSort: (state: { by: string; direction: string }) => void;
  orderData: POLineData[];
}

export const OrderCartTable: React.FC<OrderCartTableProps> = ({
  sort,
  setSort,
  orderData,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [info, setInfo] = useState(false);

  const getTag = (text: string) => {
    const tagStyles = [
      { backgroundColor: '#DBD1F5', borderColor: '#DBD1F5', text: '#24118A' },
      { backgroundColor: '#EFFBDA', borderColor: '#EFFBDA', text: '#7AA049' },
      { backgroundColor: '#F6DDD4', borderColor: '#F6DDD4', text: '#A38E4E' },
      { backgroundColor: '#DEF0FC', borderColor: '#DEF0FC', text: '#862E29' },
      { backgroundColor: '#FDF6D6', borderColor: '#FDF6D6', text: '#5E9A75' },
      { backgroundColor: '#F9E9D4', borderColor: '#F9E9D4', text: '#8D532F' },
      { backgroundColor: '#F1D5D6', borderColor: '#F1D5D6', text: '#862E29' },
      { backgroundColor: '#F1EFE6', borderColor: '#F1EFE6', text: '#A38E4E' },
      { backgroundColor: '#DFFBEF', borderColor: '#DFFBEF', text: '#5E9A75' },
    ];

    const tagStyle = tagStyles[hash(text, tagStyles.length)];

    return (
      <Tag
        style={{ ...tagStyle, borderRadius: 2 }}
        label={text}
        fontSize={10}
        variant="small"
      />
    );
  };

  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'SKU Code':
          return '10vw';
        case 'Product Title':
          return '15vw';
        case 'Division':
          return '6vw';
        case 'PTS':
          return '4vw';
        case 'Scheme Savings':
          return '5vw';
        case 'Tax (GST)':
          return '5vw';
        case 'MOQ':
          return '5vw';
        case 'Total':
          return '5vw';
        case 'Ordered Qty':
          return '12vw';
        default:
          return '6vw';
      }
    };
    const paddingLeft = headerText === 'SKU Code' ? 30 : 0;
    const sortByList = ['PTS', 'Total'];
    const numberList = ['MOQ', 'Tax (GST)', 'PTS', 'Scheme Savings', 'Total'];
    const justifyContent = numberList.includes(headerText)
      ? 'flex-end'
      : 'flex-start';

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
            ...theme.fontConfig.bold,
          }}
        >
          {sortByList.includes(headerText) ? (
            <>
              {headerText}
              <img
                src={SVGS.SortIcon}
                style={{ marginLeft: 10 }}
                onClick={() => {
                  if (headerText === 'PTS') {
                    setSort({ ...sort, by: 'price' });
                  } else {
                    setSort({ ...sort, by: '' });
                  }
                  if (sort.direction === 'ASC') {
                    setSort({ ...sort, direction: 'DESC' });
                  } else {
                    setSort({ ...sort, direction: 'ASC' });
                  }
                }}
              />
            </>
          ) : headerText === 'MOQ' ? (
            <>
              <div style={{ flexDirection: 'row', display: 'flex' }}>
                {headerText}
                <CustomPopUp
                  icon={
                    <div style={{ marginLeft: 2 }}>
                      {customizeSvg(SVGS.Info, {
                        fill: info
                          ? colors.steelBlue.color
                          : colors.manatee.color,
                      })}
                    </div>
                  }
                  event="click"
                  arrow={true}
                  color={theme.primary}
                  onOpen={() => setInfo(true)}
                  onClose={() => setInfo(false)}
                  content={
                    <View
                      style={[
                        { backgroundColor: theme.primary },
                        {
                          padding: 16,
                          width: 250,
                          shadowColor: colors.black.color,
                          shadowOpacity: 0.08,
                          shadowRadius: 12,
                          shadowOffset: { height: 4, width: 0 },
                        },
                      ]}
                    >
                      <Text
                        style={[
                          {
                            ...theme.fontConfig.bold,
                            color: theme.filter.text,
                          },
                          { letterSpacing: 1, fontSize: 10 },
                        ]}
                      >
                        {'MOQ INFO'}
                      </Text>
                      <Text
                        style={{
                          ...theme.fontConfig.regular,
                          fontSize: 16,
                          color: theme.text.primary,
                          paddingTop: 12,
                        }}
                      >
                        When any scheme is applied MOQ displays scheme related
                        values. Incase if any scheme isn’t applicable product
                        MOQ will be displayed.
                      </Text>
                    </View>
                  }
                />
              </div>
            </>
          ) : (
            headerText
          )}
        </p>
      </div>
    );
  };

  const columns = [
    {
      id: 'sku-code',
      Header: () => tableHeader('SKU Code'),
      accessor: (data: POLineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '10vw',
              paddingLeft: 30,
            }}
          >
            <p
              style={{
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.table.underline,
                textDecoration: 'underline',
              }}
            >
              {data?.product.sku ?? '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'product-title',
      Header: () => tableHeader('Product Title'),
      accessor: (data: POLineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '15vw',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                justifyContent: 'space-between',
              }}
            >
              {data.product.description.length < 20 ? (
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
                  {data.product.description ?? '-'}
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
                      {titleTruncate(data.product.description ?? '-', 20)}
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
                      {data.product.description}
                    </span>
                  }
                  padding={'10px'}
                  border={{
                    borderRadius: 3,
                  }}
                />
              )}
              <div
                style={{
                  flexDirection: 'row',
                  display: 'flex',
                }}
              >
                {data.promotionId !== 0 && (
                  <OfferTooltip
                    offerApplied={true}
                    promotionId={data.promotionId}
                  />
                )}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      id: 'division',
      Header: () => tableHeader('Division'),
      accessor: (data: POLineData) => (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'flex-start',
            width: '6vw',
            alignItems: 'center',
          }}
        >
          {getTag(data.divisionName)}
        </div>
      ),
    },
    {
      id: 'pts',
      Header: () => tableHeader('PTS'),
      accessor: (data: POLineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: '4vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.unitPrice
                ? `${Strings.AMOUNT_RUPPES.replace(
                    'X',
                    Number(data?.unitPrice).toFixed(2)
                  )}`
                : '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'tax',
      Header: () => tableHeader('Tax (GST)'),
      accessor: (data: POLineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: '5vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {`${Strings.AMOUNT_RUPPES.replace(
                'X',
                (
                  Number(data.linePriceWithTax) - Number(data.linePrice)
                ).toFixed(2)
              )} (18%)`}
            </p>
          </div>
        );
      },
    },
    {
      id: 'promotion',
      Header: () => tableHeader('Scheme Savings'),
      accessor: (data: POLineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: '5vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: colors.middleGreen.color,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {Number(data?.linePrice) - Number(data.discountedLinePrice) > 0
                ? `${Strings.AMOUNT_RUPPES.replace(
                    'X',
                    (
                      Number(data?.linePrice) - Number(data.discountedLinePrice)
                    ).toFixed(2)
                  )}`
                : '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'total',
      Header: () => tableHeader('Total'),
      accessor: (data: POLineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: '5vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.linePriceWithTax
                ? `${Strings.AMOUNT_RUPPES.replace(
                    'X',
                    Number(data?.proratedLinePriceWithTax).toFixed(2)
                  )}`
                : '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'moq',
      Header: () => tableHeader('MOQ'),
      accessor: (data: POLineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: '5vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.product.MOQ ?? '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'options',
      Header: () => tableHeader('Ordered Qty'),
      accessor: (data: POLineData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              // justifyContent: 'flex-end',
              width: '12vw',
            }}
          >
            <AddToCart selectedOrder={data} />
          </div>
        );
      },
    },
  ];

  return (
    <ReactTable
      columns={columns}
      padding={5}
      data={orderData ?? []}
      isCustomer={false}
      navigation={() => {}}
      excludeColumnIds={['addToCart']}
    />
  );
};

export default OrderCartTable;
