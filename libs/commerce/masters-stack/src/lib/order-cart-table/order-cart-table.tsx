import { CustomFooter, SVGS, Tag } from '@zonofi/commerce-design-system';
import {
  Button,
  CustomPopUp,
  ReactTable,
  ThemeContext,
  colors,
  hash,
  titleTruncate,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import { View } from 'react-native';
import AddToCart from '../add-to-cart/add-to-cart';
import { Orderline } from '../extended-orders-cart/extended-orders-cart';
import Icon from 'react-native-easy-icon';

const mockOrderData = [
  {
    skuName: 'Aditya',
    skuCode: 'TNQ9Y6M2NK',
    product: {
      name: 'Syringes',
      promotion: {
        offer: 10,
      },
      collection: 'New',
    },
    division: 'Medicine',
    price: 5634,
    tax: 18,
    moq: 50,
    orderedQty: 50,
  },
  {
    skuName: 'Rohit',
    skuCode: 'WHW2WE6HD8',
    product: {
      name: 'Sun Screen Lotion SPF 50',
      promotion: {
        offer: 10,
      },
    },
    division: 'Skin Care',
    price: 6230,
    tax: 18,
    moq: 11,
    orderedQty: 11,
  },
  {
    skuName: 'Rohit',
    skuCode: 'C0ZNNKH0DO',
    product: {
      name: 'Johnson Baby Oil',
    },
    division: 'Surgical',
    price: 6230,
    tax: 18,
    moq: 29,
    orderedQty: 29,
  },
  {
    skuName: 'Aditya',
    skuCode: '0HURVS0J0J',
    product: {
      name: 'Ensure Diabetes Care Vanilla …',
      promotion: {
        freeProduct: 10,
      },
      collection: 'New',
    },
    division: 'Covid',
    price: 9220,
    tax: 18,
    moq: 36,
    orderedQty: 36,
  },
  {
    skuName: 'Aditya',
    skuCode: 'YU8QM9HR4S',
    product: {
      name: 'Pure Whey Protein Powder',
    },
    division: 'Mom & Baby',
    price: 6230,
    tax: 18,
    moq: 16,
    orderedQty: 16,
  },
  {
    skuName: 'Rohit',
    skuCode: 'YU8QM9HR4S',
    product: {
      name: 'Pure Whey Protein Powder',
    },
    division: 'Mom & Baby',
    price: 6230,
    tax: 18,
    moq: 16,
    orderedQty: 16,
  },
  {
    skuName: 'Sachin Tendulkar',
    skuCode: 'YU8QM9HR4S',
    product: {
      name: 'Pure Whey Protein Powder',
    },
    division: 'Mom & Baby',
    price: 6230,
    tax: 18,
    moq: 16,
    orderedQty: 16,
  },
  {
    skuName: 'Sachin Tendulkar',
    skuCode: 'YU8QM9HR4S',
    product: {
      name: 'Pure Whey Protein Powder',
    },
    division: 'Mom & Baby',
    price: 6230,
    tax: 18,
    moq: 16,
    orderedQty: 16,
  },
];
const getModifiedOrderData = (order) => {
  const skuNames = {};

  order.forEach((currentOrder) => {
    if (!skuNames[currentOrder.skuName]) {
      skuNames[currentOrder.skuName] = {
        skuName: currentOrder.skuName,
        subRows: [{ ...currentOrder }],
      };
    } else {
      skuNames[currentOrder.skuName].subRows.push({ ...currentOrder });
    }
  });

  Object.values(skuNames).forEach((skuOrder) => {
    // @ts-ignore
    skuOrder.subRows = skuOrder.subRows.map((order) => ({
      ...order,
      // @ts-ignore
      commonSkuCount: skuOrder.subRows.length,
    }));
  });

  return Object.values(skuNames);
};

/* eslint-disable-next-line */
export interface OrderCartTableProps {
  sort: { by: string; direction: string };
  setSort: (state: { by: string; direction: string }) => void;
  selectedIds: number[];
  setSelectedIds: (val: number[]) => void;
  data: Orderline[];
}

interface OrderLine extends Orderline {
  id: number;
}

export const OrderCartTable: React.FC<OrderCartTableProps> = ({
  sort,
  setSort,
  selectedIds,
  setSelectedIds,
  data,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [orderData, setOrderData] = useState<OrderLine[]>();

  useEffect(() => {
    setOrderData(
      data.map((item, index) => {
        return { ...item, id: index };
      })
    );
  }, [data]);

  const getTag = (text: string, icon?: string) => {
    const divisionTagStyles = [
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

    const tagStyle =
      text === 'Not Mapped'
        ? {
            backgroundColor: theme.primary,
            borderColor: theme.status.danger,
            text: theme.status.danger,
          }
        : divisionTagStyles[hash(text, divisionTagStyles.length)];

    return (
      <Tag
        style={
          icon
            ? {
                backgroundColor: theme.primary,
                borderRadius: 2,
                borderColor: colors.chineseWhite.primary,
                text: theme.text.primary,
              }
            : { ...tagStyle, borderRadius: 2 }
        }
        label={text}
        fontSize={10}
        variant="small"
        iconLeft={icon ? <img src={icon} /> : undefined}
      />
    );
  };

  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'SKU Code':
          return '12vw';
        case 'Product Title':
          return '18vw';
        case 'Division':
          return '8vw';
        case 'PTS':
          return '3.5vw';
        case 'Offer / Free':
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
    const paddingLeft = headerText === 'SKU Code' ? 40 : 0;
    const sortByList = ['PTS', 'Total'];
    const selectAll = headerText === 'SKU Code';
    const numberList = ['MOQ', 'Tax (GST)', 'PTS', 'Offer / Free', 'Total'];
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
          ) : !selectAll ? (
            headerText
          ) : (
            <>
              {/* <img
                src={
                  selectedIds?.length > 0
                    ? selectedIds?.length === data?.length
                      ? SVGS.Checked
                      : SVGS.Neutral
                    : SVGS.DefaultCheck
                }
                style={{ paddingRight: 20, paddingLeft: 5 }}
                onClick={() => {
                  const temp = orderData?.map((x) => x.id) ?? [];
                  if (selectedIds?.length !== 0) {
                    setSelectedIds([]);
                  } else {
                    setSelectedIds(temp);
                  }
                }}
              /> */}
              {headerText}
            </>
          )}
        </p>
      </div>
    );
  };

  const columns = [
    {
      id: 'sku-code',
      Header: () => tableHeader('SKU Code'),
      accessor: (data: OrderLine) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '12vw',
              paddingLeft: 15,
            }}
          >
            {/* <img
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
            /> */}
            <p
              style={{
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.table.underline,
                textDecoration: 'underline',
              }}
            >
              {data?.skuCode}
            </p>
          </div>
        );
      },
    },
    {
      id: 'product-title',
      Header: () => tableHeader('Product Title'),
      accessor: (data: OrderLine) => {
        const product = data.product;
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '18vw',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                justifyContent: 'space-between',
              }}
            >
              {product?.name?.length > 30 ? (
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
                  {product?.name}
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
                      {titleTruncate(product?.name ?? '-', 30)}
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
                      {product?.name}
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
                {product?.mapped === false && getTag('Not Mapped')}
                {product?.isSpecial && getTag('Special Product', SVGS.Special)}
                {product?.collection && getTag(product?.collection, SVGS.New)}
                {product?.promotion &&
                  (product?.promotion?.offer
                    ? getTag('Offer', SVGS.offer)
                    : getTag('Free Product', SVGS.Free))}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      id: 'division',
      Header: () => tableHeader('Division'),
      accessor: (data: OrderLine) => (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'flex-start',
            width: '8vw',
            alignItems: 'center',
          }}
        >
          {getTag(data.division)}
        </div>
      ),
    },
    {
      id: 'pts',
      Header: () => tableHeader('PTS'),
      accessor: (data: OrderLine) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: '3.5vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {`₹${(data?.price / 100 ?? 0).toFixed(2)}`}
            </p>
          </div>
        );
      },
    },
    {
      id: 'tax',
      Header: () => tableHeader('Tax (GST)'),
      accessor: (data: OrderLine) => {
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
              {`${data.tax}%`}
            </p>
          </div>
        );
      },
    },
    {
      id: 'moq',
      Header: () => tableHeader('MOQ'),
      accessor: (data: OrderLine) => {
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
              {data?.moq}
            </p>
          </div>
        );
      },
    },
    {
      id: 'promotion',
      Header: () => tableHeader('Offer / Free'),
      accessor: (data: OrderLine) => {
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
              {data?.product?.promotion?.offer
                ? `${data?.product?.promotion?.offer}%`
                : data?.product?.promotion?.freeProduct
                ? data?.product?.promotion?.freeProduct
                : '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'total',
      Header: () => tableHeader('Total'),
      accessor: (data: OrderLine) => {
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
              {`₹${(data?.price / 100 ?? 0).toFixed(2)}`}
            </p>
          </div>
        );
      },
    },
    {
      id: 'options',
      Header: () => tableHeader('Ordered Qty'),
      accessor: (data: OrderLine) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              // justifyContent: 'flex-end',
              width: '12vw',
            }}
          >
            {data.product?.mapped !== false && (
              <AddToCart selectedOrder={data} />
            )}
          </div>
        );
      },
    },
  ];

  const CfaView = ({ row }) => {
    const cfaColors = [
      {
        background: '#E3FEFE', //light blue
        tagColor: '#65A49E',
        tagBackground: 'rgba(101, 164, 158, 0.1)',
      },
      {
        background: '#F6DDD4', // light brown
        tagColor: '#8D532F',
        tagBackground: 'rgba(141, 83, 47, 0.1)',
      },
      {
        background: '#FDF6D6', // light yellow
        tagColor: '#957F39',
        tagBackground: 'rgb(149, 127, 57, 0.1)',
      },
      {
        background: '#EFFBDA', // light green
        tagColor: '#7AA049',
        tagBackground: 'rgb(122, 160, 73, 0.1)',
      },
    ];

    return (
      <div
        style={{
          boxSizing: 'border-box',
          width: 'max-content',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          height: 32,
          marginLeft: 15,
          marginTop: 10,
          backgroundColor: cfaColors[row.index % cfaColors.length].background,
          gap: 10,
          paddingRight: 10,
        }}
      >
        <div
          style={{
            height: '100%',
            width: 12,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: `${
              cfaColors[row.index % cfaColors.length].tagBackground
            } 0% 0% no-repeat padding-box`,
            borderRadius: '4px 0px 0px 0px'
          }}
        >
          <span
            style={{
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
              fontSize: 10,
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: cfaColors[row.index % cfaColors.length].tagColor,
              fontWeight: 'bold',
            }}
          >
            CFA
          </span>
        </div>
        {/* @ts-ignore  */}
        <span
          style={{
            fontSize: 16,
            fontFamily: theme.fontConfig.regular.fontFamily,
            color: theme.table.underline,
            textDecoration: 'underline',
          }}
        >
          {/* @ts-ignore */}
          {row.original.skuName}{' '}
        </span>
        |{' '}
        <span
          style={{
            fontSize: 16,
            fontFamily: theme.fontConfig.regular.fontFamily,
            color: theme.text.primary,
            fontWeight: 'bold',
          }}
        >
          {/* @ts-ignore */}
          {row.original.subRows.length > 1
            ? //  @ts-ignore
              `${row.original.subRows.length} SKU's`
            : //  @ts-ignore
              `${row.original.subRows.length} SKU`}
        </span>
        <div style={{ cursor: 'pointer' }}>
          <Icon type="antdesign" name="delete" color="black" size={15} />{' '}
        </div>
        <div
          onClick={() => {
            //  @ts-ignore
            row.toggleRowExpanded();
          }}
          style={{
            cursor: 'pointer',
          }}
        >
          {/* @ts-ignore */}
          {row.isExpanded ? (
            <Icon type="antdesign" name="up" color="black" size={15} />
          ) : (
            <Icon type="antdesign" name="down" color="black" size={15} />
          )}
        </div>
      </div>
    );
  };

  return (
    <View>
      <ReactTable
        columns={columns}
        padding={5}
        data={ getModifiedOrderData(mockOrderData) ?? []}
        isCustomer={false}
        navigation={() => {}}
        excludeColumnIds={['addToCart']}
        isExpandable={true}
        ExpandableComponent={CfaView}
      />
      {!_.isEmpty(selectedIds) && (
        <CustomFooter
          left={`${selectedIds.length} Products selected`}
          right={
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
                paddingHorizontal: 16,
              }}
            >
              <Button
                variant="plain"
                text="Cancel"
                style={{
                  borderRadius: 4,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderColor: colors.steelBlue.color,
                  borderWidth: 1,
                  paddingVertical: 10,
                  paddingHorizontal: 24,
                }}
                textStyle={[
                  theme.fontConfig.bold,
                  { fontSize: 16, color: colors.steelBlue.color },
                ]}
                plainColor={colors.white.color}
              />
              <Button
                variant="gradient"
                text="Delete"
                style={{
                  borderRadius: 4,
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingVertical: 10,
                  paddingHorizontal: 24,
                }}
                textStyle={[
                  theme.fontConfig.bold,
                  { fontSize: 16, color: colors.white.color },
                ]}
                gradientColors={Object.values(theme.gradientFilter)}
                icon={<img src={SVGS.DeleteWhite} />}
                outerStyle={{ marginLeft: 16 }}
              />
            </View>
          }
        />
      )}
    </View>
  );
};

export default OrderCartTable;
