import React, { useEffect, useState } from 'react';
import { SVGS } from '../../../../Assets';
import Popup from 'reactjs-popup';
import {
  ProductVariantsData,
  useAppSelector,
  getActiveOrder,
} from '@zonofi/seller-rtk-store';
import { colors, ReactTable } from '@zonofi/shared';

const data = [
  {
    id: '834AE36441',
    sku: '834AE36441',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'DZ' },
    isSelected: false,
  },
  {
    id: '834AE36442',
    sku: '834AE36442',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'CSE' },
    isSelected: false,
  },
  {
    id: '834AE36443',
    sku: '834AE36443',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'DZ' },
    isSelected: false,
  },
  {
    id: '834AE36444',
    sku: '834AE36444',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'CSE' },
    isSelected: false,
  },
  {
    id: '834AE36445',
    sku: '834AE36445',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'CSE' },
    isSelected: false,
  },
  {
    id: '834AE36446',
    sku: '834AE36446',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'CSE' },
    isSelected: false,
  },
  {
    id: '834AE36447',
    sku: '834AE36447',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'CSE' },
    isSelected: false,
  },
  {
    id: '834AE36448',
    sku: '834AE36448',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'CSE' },
    isSelected: false,
  },
  {
    id: '834AE36449',
    sku: '834AE364429',
    skuName: 'Goodknight Active +Coil (Low Smoke )',
    unitPrice: 175.0,
    uomConversion: 56,
    quantity: 10,
    discountedLinePriceWithTax: 58656.0,
    orderLineMetaData: { uom: 'CSE' },
    isSelected: false,
  },
];

interface ProductQnty {
  id: number;
  quantity: number;
}

const ProductsList = (props) => {
  const { response, setAddItems, addItems } = props;
  const [productIds, setProductIds] = useState<number[]>([]);
  const [productQnty, setProductQnty] = useState<ProductQnty[]>([]);
  const order = useAppSelector(getActiveOrder);

  useEffect(() => {
    setProductQnty(
      response?.data?.productVariantsData?.map((product) => {
        return {
          id: product?.id,
          quantity: 0,
        };
      })
    );
  }, [response]);

  const updateQuantity = (productId, value) => {
    setProductQnty(
      productQnty.map((x) => {
        return x.id === productId
          ? { ...x, quantity: parseInt(value.length === 0 ? 0 : value) }
          : x;
      })
    );
    if (value.length !== 0) {
      setProductIds(
        productIds.includes(productId) ? productIds : [...productIds, productId]
      );
    } else {
      setProductIds(productIds.filter((id) => id !== productId));
    }
  };

  useEffect(() => {
    setAddItems(
      productIds?.length > 0
        ? productQnty
            ?.filter((x) => {
              return productIds?.includes(x.id);
            })
            .map((selected) => {
              return {
                orderId: String(order?.id),
                productVariantId: String(selected?.id),
                quantity: selected?.quantity,
              };
            })
        : []
    );
  }, [productIds, productQnty]);

  const updateSelection = (id: number) => {
    setProductIds(
      productIds.includes(id)
        ? productIds.filter((productId) => productId !== id)
        : [...productIds, id]
    );
  };
  const tableHeader = (headerText: string) => {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-start',
          textAlign: 'left',
          width: headerText === 'Title' ? '20vw' : '',
        }}
      >
        <span
          style={{
            textAlign: 'left',
            fontSize: '12px',
            color: colors.lightGrey.color,
            fontFamily: 'Fira Sans',
            paddingLeft: headerText === 'Price' ? '6px' : '',
          }}
        >
          {headerText}
          {headerText === 'Value' && ' (₹)'}
        </span>
      </div>
    );
  };
  const columns = [
    {
      id: 'sku',
      Header: () => {
        return tableHeader('SKU');
      },
      accessor: (data: ProductVariantsData) => {
        return (
          <div
            style={{
              flexDirection: 'row',
              display: 'flex',
            }}
          >
            <img
              onClick={() => {
                updateSelection(data?.id);
              }}
              src={
                productIds.includes(data?.id)
                  ? SVGS.CheckBoxGreen
                  : SVGS.CheckBox
              }
            />
            <div
              style={{
                textAlign: 'left',
                fontSize: '14px',
                fontFamily: 'Fira Sans',
                marginLeft: '20px',
              }}
            >
              {data.sku ?? '-'}
            </div>
          </div>
        );
      },
    },
    {
      id: 'Title',
      Header: () => {
        return tableHeader('Title');
      },
      accessor: (data: ProductVariantsData) => {
        const skuName = data?.translations[0].name ?? '-';
        return (
          <div
            style={{
              textAlign: 'left',
              fontSize: '14px',
              fontFamily: 'Fira Sans',
              flexDirection: 'row',
              display: 'flex',
              width: '20vw',
              marginLeft: '2%',
            }}
          >
            <p
              style={{
                textOverflow: 'ellipsis',
                margin: 0,
                overflow: 'hidden',
                maxWidth: '250px',
                whiteSpace: 'nowrap',
              }}
            >
              {skuName}
            </p>
          </div>
        );
      },
    },
    {
      id: 'Price',
      Header: () => {
        return tableHeader('Price');
      },
      accessor: (data: ProductVariantsData) => {
        const price = data?.productVariantPrices[0]?.price ?? 0;
        return (
          <div
            style={{
              textAlign: 'left',
              fontSize: '14px',
              fontFamily: 'Fira Sans',
              marginLeft: '4%',
            }}
          >
            <sup>₹</sup>
            {price
              ?.toString()
              .replace(/(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g, '$1,')}
          </div>
        );
      },
    },
    {
      id: 'Quantity',
      Header: () => {
        return tableHeader('Quantity');
      },
      accessor: (data: ProductVariantsData) => {
        let qnty = productQnty?.find((x) => x.id === data?.id)?.quantity ?? 0;
        return (
          <div>
            <div
              style={{
                flexDirection: 'row',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                marginLeft: '6%',
              }}
            >
              <div className="editInputBox">
                <input
                  style={{
                    borderWidth: 1,
                    borderStyle: 'solid',
                    borderColor: productIds?.includes(data?.id)
                      ? colors.mediumAquamarine.color
                      : colors.borderGray.secondary,
                    borderRadius: 4,
                    width: 47,
                    height: 35,
                    fontSize: 14,
                    padding: 3,
                    color: colors.zonoWhite.color,
                    marginRight: 4,
                    textAlign: 'center',
                    backgroundColor: colors.borderGray.firstColor,
                    alignSelf: 'center',
                    fontFamily: 'Fira Sans',
                    outline: 'none',
                  }}
                  value={qnty}
                  onChange={(e) => updateQuantity(data?.id, e.target.value)}
                />
              </div>
              <div
                style={{
                  textAlign: 'center',
                  fontSize: '14px',
                  color: colors.lightGrey.color,
                  fontFamily: 'Fira Sans',
                }}
              >
                {data?.productVariantAttribute?.baseUom ?? 'PCS'}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      id: 'UOM',
      Header: () => {
        return tableHeader('UOM Conversion');
      },
      accessor: (data: ProductVariantsData) => {
        return (
          <div
            style={{
              textAlign: 'left',
              fontSize: '14px',
              fontFamily: 'Fira Sans',
              marginLeft: '8%',
            }}
          >
            {data?.productVariantAttribute?.packSize ?? '-'}
          </div>
        );
      },
    },
    {
      id: 'value',
      Header: () => {
        return tableHeader('Value');
      },
      accessor: (data: ProductVariantsData) => {
        let value =
          (productQnty?.find((x) => x.id === data?.id)?.quantity ?? 0) *
          (data?.productVariantPrices[0]?.price ?? 0);
        return (
          <div
            style={{
              flexDirection: 'row',
              display: 'flex',
              justifyContent: 'space-between',
              marginLeft: '10%',
            }}
          >
            <div
              style={{
                textAlign: 'left',
                fontSize: '14px',
                fontFamily: 'Fira Sans',
              }}
            >
              <sup>₹</sup>
              {value
                ?.toString()
                .replace(/(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g, '$1,')}
            </div>
            <Popup
              trigger={
                <img
                  src={SVGS.DownloadCircle}
                  style={{
                    cursor: 'pointer',
                    zIndex: 9999,
                    marginRight: '30px',
                  }}
                />
              }
              position={'bottom right'}
              on={'click'}
              closeOnDocumentClick
              contentStyle={{ zIndex: 99999 }}
            >
              <div
                style={{
                  backgroundColor: colors.blackLinearGradient.firstcolor,
                  borderRadius: 5,
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 520,
                  height: 120,
                  padding: 10,
                  boxShadow: '0px 0px 10px #00000040',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    backgroundColor: colors.gunMetal.teritiary,
                    borderRadius: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 480,
                    height: 80,
                    padding: 20,
                  }}
                >
                  <div
                    style={{
                      textAlign: 'center',
                      fontSize: '12px',
                      lineHeight: '18px',
                      fontFamily: 'Fira Sans',
                      fontWeight: 'bold',
                      color: colors.yellow.color,
                    }}
                  >
                    Get 4 quantity free with 50
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      width: '100%',
                      height: '100%',
                    }}
                  >
                    <div
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '40%',
                        height: '100%',
                        display: 'flex',
                      }}
                    >
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: '12px',
                          lineHeight: '18px',
                          fontFamily: 'Fira Sans',
                          color: colors.metallicSilver.color,
                        }}
                      >
                        Average Sales
                      </span>
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: '12px',
                          lineHeight: '18px',
                          fontFamily: 'Fira Sans',
                          color: colors.zonoWhite.color,
                        }}
                      >
                        10
                      </span>
                    </div>
                    <div
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '40%',
                        height: '100%',
                        display: 'flex',
                      }}
                    >
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: '12px',
                          lineHeight: '18px',
                          fontFamily: 'Fira Sans',
                          color: colors.metallicSilver.color,
                        }}
                      >
                        Closing Stock
                      </span>
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: '12px',
                          lineHeight: '18px',
                          fontFamily: 'Fira Sans',
                          color: colors.zonoWhite.color,
                        }}
                      >
                        50
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Popup>
          </div>
        );
      },
    },
  ];
  return (
    <ReactTable
      data={response?.data?.productVariantsData ?? []}
      columns={columns}
      padding={16}
      isCustomer={false}
      navigation={() => {}}
    />
  );
};

export default ProductsList;
