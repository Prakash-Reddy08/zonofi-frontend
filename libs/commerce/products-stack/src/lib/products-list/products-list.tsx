import React, { useEffect, useState } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import Popup from 'reactjs-popup';
import {
  ProductVariantsData,
  useAppSelector,
  getActiveOrder,
  addProductsToOrderData,
} from '@zonofi/seller-rtk-store';
import { colors, fontConfig, ReactTable } from '@zonofi/shared';
import _ from 'lodash';

interface ProductQnty {
  id: number;
  quantity: number;
}

interface ProductsListProps {
  response: any;
  setAddItems: (item: addProductsToOrderData[]) => void;
}

const ProductsList = (props: ProductsListProps) => {
  const { response, setAddItems } = props;
  const [productIds, setProductIds] = useState<number[]>([]);
  const [productQnty, setProductQnty] = useState<ProductQnty[]>([]);
  const order = useAppSelector(getActiveOrder);
  const orderLine = order?.orderLine ?? [];

  useEffect(() => {
    response?.data?.productVariantsData?.length > 0 &&
      setProductQnty(
        response?.data?.productVariantsData?.map(
          (product: ProductVariantsData) => {
            return {
              id: product?.id,
              quantity: !_.isUndefined(
                orderLine?.find(
                  (x) => parseInt(x.productVariantId) === product?.id
                )?.quantity
              )
                ? orderLine?.find(
                    (x) => parseInt(x.productVariantId) === product?.id
                  )?.quantity
                : _.isUndefined(
                    product?.productVariantAttribute?.minOrderQty
                  ) || product?.productVariantAttribute?.minOrderQty === 0
                ? 1
                : product?.productVariantAttribute?.minOrderQty,
            };
          }
        )
      );
    orderLine?.length > 0 &&
      setProductIds(orderLine?.map((x) => parseInt(x.productVariantId)));
  }, [response]);

  const updateQuantity = (
    productId: number,
    value: string,
    minQty: number,
    maxQty: number
  ) => {
    setProductQnty(
      productQnty.map((x) => {
        return x.id === productId
          ? { ...x, quantity: value.length === 0 ? 0 : parseInt(value) }
          : x;
      })
    );
    if (
      value.length !== 0 &&
      parseInt(value) >= minQty &&
      maxQty >= parseInt(value)
    ) {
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
                productVariantId: String(selected?.id),
                quantity: selected?.quantity,
              };
            })
        : []
    );
  }, [productIds, productQnty]);

  const updateSelection = (id: number, minQty: number, maxQty: number) => {
    let selectedQnty = productQnty.find((x) => x.id === id)?.quantity ?? 1;
    setProductIds(
      productIds.includes(id)
        ? productIds.filter((productId) => productId !== id)
        : selectedQnty >= minQty && maxQty >= selectedQnty
        ? [...productIds, id]
        : productIds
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
            ...fontConfig.default.regular,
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
                updateSelection(
                  data?.id,
                  _.isUndefined(data?.productVariantAttribute?.minOrderQty) ||
                    data?.productVariantAttribute?.minOrderQty === 0
                    ? 1
                    : data?.productVariantAttribute?.minOrderQty,
                  _.isUndefined(data?.productVariantAttribute?.maxOrderQty) ||
                    data?.productVariantAttribute?.maxOrderQty === 0
                    ? 1000
                    : data?.productVariantAttribute?.maxOrderQty
                );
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
                ...fontConfig.default.regular,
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
              ...fontConfig.default.regular,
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
              ...fontConfig.default.regular,
              marginLeft: '4%',
            }}
          >
            <sup>₹</sup>
            {(price / 100).toFixed(2)}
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
        const qnty = productQnty?.find((x) => x.id === data?.id)?.quantity ?? 1;
        const minOrderQty =
          _.isUndefined(data?.productVariantAttribute?.minOrderQty) ||
          data?.productVariantAttribute?.minOrderQty === 0
            ? 1
            : data?.productVariantAttribute?.minOrderQty ?? 1;
        const maxOrderQty =
          _.isUndefined(data?.productVariantAttribute?.maxOrderQty) ||
          data?.productVariantAttribute?.maxOrderQty === 0
            ? 1000
            : data?.productVariantAttribute?.maxOrderQty ?? 1000;
        const qtyMultiplier =
          _.isUndefined(data?.productVariantAttribute?.qtyMultiplier) ||
          data?.productVariantAttribute?.qtyMultiplier === 0
            ? 1
            : data?.productVariantAttribute?.qtyMultiplier ?? 1;

        const isAllowedMultiplier =
          minOrderQty > qnty ||
          qnty > maxOrderQty ||
          qnty % qtyMultiplier !== 0;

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
              {isAllowedMultiplier && (
                <div style={{ marginLeft: -30 }}>
                  <Popup
                    trigger={
                      <img
                        src={SVGS.infoOutlineIcon}
                        style={{
                          cursor: 'pointer',
                          zIndex: 9999,
                        }}
                      />
                    }
                    on={['click']}
                    position={['bottom center', 'top center']}
                    closeOnDocumentClick
                    contentStyle={{ zIndex: 99999 }}
                    arrowStyle={{ color: '#34353e' }}
                  >
                    <div
                      style={{
                        backgroundColor: '#34353e',
                        padding: '15px',
                        borderRadius: '4px',
                      }}
                    >
                      <p
                        style={{
                          margin: 0,
                          color: '#9295a5',
                          fontSize: '10px',
                          textTransform: 'uppercase',
                          letterSpacing: '1px',
                          fontFamily: 'Fira Sans',
                        }}
                      >
                        INCORRECT Quantity
                      </p>
                      <p
                        style={{
                          margin: 0,
                          color: '#fff',
                          fontSize: '14px',
                          paddingTop: '6px',
                          fontFamily: 'Fira Sans',
                        }}
                      >
                        {qnty % qtyMultiplier !== 0
                          ? `Please enter a quantity in multipliers of 
                        ${qtyMultiplier}`
                          : `Please enter a quantity between the range ${minOrderQty}
                        - ${maxOrderQty}`}
                      </p>
                    </div>
                  </Popup>
                </div>
              )}
              <div className="editInputBox">
                <input
                  style={{
                    borderWidth: 2,
                    borderStyle: 'solid',
                    borderColor: productIds?.includes(data?.id)
                      ? colors.munsellGreen.color
                      : isAllowedMultiplier
                      ? colors.venetianRed.color
                      : colors.manatee.opacity50,
                    borderRadius: 8,
                    width: 47,
                    height: 30,
                    fontSize: 14,
                    padding: 3,
                    color: colors.zonoWhite.color,
                    marginRight: 4,
                    textAlign: 'center',
                    backgroundColor: colors.eerieBlack.primary,
                    alignSelf: 'center',
                    ...fontConfig.default.regular,
                    outline: 'none',
                    marginLeft: isAllowedMultiplier ? 10 : 0,
                  }}
                  value={qnty}
                  onChange={(e) =>
                    updateQuantity(
                      data?.id,
                      e.target.value,
                      minOrderQty,
                      maxOrderQty
                    )
                  }
                />
                {(minOrderQty > qnty || qnty > maxOrderQty) && (
                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: 'bold',
                      color: colors.lightGrey.color,
                      fontFamily: 'Fira Sans',
                      marginTop: 6,
                      paddingLeft: 5,
                      marginLeft: 5,
                      fontStyle: 'italic',
                    }}
                  >
                    Limit • {minOrderQty} - {maxOrderQty}
                  </div>
                )}
              </div>
              <div
                style={{
                  textAlign: 'center',
                  fontSize: '14px',
                  color: colors.lightGrey.color,
                  ...fontConfig.default.regular,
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
              ...fontConfig.default.regular,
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
        let value = (
          (productQnty?.find((x) => x.id === data?.id)?.quantity ?? 0) *
          (data?.productVariantPrices[0]?.price / 100 ?? 0)
        ).toFixed(2);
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
                ...fontConfig.default.regular,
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
                  backgroundColor: colors.darkGunmetal.color,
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
                      ...fontConfig.default.bold,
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
                          ...fontConfig.default.regular,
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
                          ...fontConfig.default.regular,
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
                          ...fontConfig.default.regular,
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
                          ...fontConfig.default.regular,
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
