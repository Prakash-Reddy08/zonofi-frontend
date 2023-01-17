import React, { useEffect, useState } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import Popup from 'reactjs-popup';
import {
  useAppSelector,
  getActiveOrder,
  addProductsToOrderData,
  getSelectedScheme,
  getSelectedTab,
  updateBuyXGetYInputs,
  getBuyXGetYInputs,
  Products,
  Product,
  dispatch,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  fontConfig,
  ReactTable,
  SchemeActionButtons,
  SchemeTypes,
} from '@zonofi/shared';
import _ from 'lodash';

interface ProductQnty {
  id: number;
  quantity: number;
}

interface ProductsListProps {
  response?: Products;
  setAddItems: (item: addProductsToOrderData[]) => void;
  fromSchemes?: boolean;
}

export const ProductsList: React.FC<ProductsListProps> = ({
  response,
  setAddItems,
  fromSchemes,
}) => {
  const [productIds, setProductIds] = useState<number[]>([]);
  const [productQnty, setProductQnty] = useState<ProductQnty[]>([]);
  const order = useAppSelector(getActiveOrder);
  const orderLine = order?.orderLine ?? [];
  const selectedScheme = useAppSelector(getSelectedScheme);
  const selection = useAppSelector(getSelectedTab);
  useEffect(() => {
    response?.products &&
      response?.products?.length > 0 &&
      setProductQnty(
        response?.products?.map((product: Product) => {
          return {
            id: product?.id,
            quantity: !_.isUndefined(
              orderLine?.find(
                (x) => parseInt(x.productVariantId) === product?.id
              )?.quantity
            )
              ? orderLine?.find(
                  (x) => parseInt(x.productVariantId) === product?.id
                )?.quantity ?? 1
              : !_.isUndefined(product?.productVariants[0]?.minOrderQty) &&
                product?.productVariants[0]?.minOrderQty !== 0
              ? product?.productVariants[0]?.minOrderQty
              : 1,
          };
        })
      );
    orderLine?.length > 0 &&
      setProductIds(orderLine?.map((x) => parseInt(x.productVariantId)));
  }, [response]);

  const updateQuantity = (
    productId: number,
    value: string,
    minQty: number,
    maxQty: number,
    qntyMultiplier: number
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
      maxQty >= parseInt(value) &&
      parseInt(value) % qntyMultiplier === 0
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

  const updateSelection = (
    id: number,
    minQty: number,
    maxQty: number,
    qntyMultiplier: number
  ) => {
    if (fromSchemes) {
      setProductIds(
        productIds.includes(id)
          ? productIds.filter((productId) => productId !== id)
          : [...productIds, id]
      );
    } else {
      let selectedQnty = productQnty.find((x) => x.id === id)?.quantity ?? 1;
      setProductIds(
        productIds.includes(id)
          ? productIds.filter((productId) => productId !== id)
          : selectedQnty >= minQty &&
            maxQty >= selectedQnty &&
            selectedQnty % qntyMultiplier === 0
          ? [...productIds, id]
          : productIds
      );
    }
  };

  const inputs = useAppSelector(getBuyXGetYInputs);
  useEffect(() => {
    if (fromSchemes) {
      if (selectedScheme === SchemeTypes.BUYXGETY) {
        if (selection === SchemeActionButtons.CONDITIONS) {
          dispatch(
            updateBuyXGetYInputs({
              ...inputs,
              SkusX: productIds.map(
                (item) =>
                  response?.products.find((x) => x.id == item)?.parentSku
              ),
            })
          );
        } else if (selection === SchemeActionButtons.ACTIONS) {
          dispatch(
            updateBuyXGetYInputs({
              ...inputs,
              SkusY:
                productIds.map(
                  (item) =>
                    response?.products.find((x) => x.id == item)?.parentSku
                ) ?? [],
            })
          );
        }
      } else if (selectedScheme === SchemeTypes.PRODUCTDISCOUNT) {
      }
    }
  }, [fromSchemes, productIds]);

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
      accessor: (data: Product) => {
        let minOrderQty =
          _.isUndefined(data?.productVariants[0]?.minOrderQty) ||
          data?.productVariants[0]?.minOrderQty === 0
            ? 1
            : data?.productVariants[0]?.minOrderQty;
        let maxOrderQty =
          _.isUndefined(data?.productVariants[0]?.maxOrderQty) ||
          data?.productVariants[0]?.maxOrderQty === 0
            ? 1000
            : data?.productVariants[0]?.maxOrderQty;
        let qtyMultiplier =
          _.isUndefined(data?.productVariants[0]?.qtyMultiplier) ||
          data?.productVariants[0]?.qtyMultiplier === 0
            ? 1
            : data?.productVariants[0]?.qtyMultiplier ?? 1;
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
                  minOrderQty,
                  maxOrderQty,
                  qtyMultiplier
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
              {data?.productVariants[0]?.sku ?? '-'}
            </div>
          </div>
        );
      },
    },
    {
      id: 'title',
      Header: () => {
        return tableHeader('Title');
      },
      accessor: (data: Product) => {
        const skuName = data?.productVariants[0]?.name ?? '-';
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
      id: 'price',
      Header: () => {
        return tableHeader('Price');
      },
      accessor: (data: Product) => {
        const price = data?.productVariants[0]?.price ?? 0;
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
      id: 'quantity',
      Header: () => {
        return tableHeader('Quantity');
      },
      accessor: (data: Product) => {
        let qnty = productQnty?.find((x) => x.id === data?.id)?.quantity ?? 1;
        let minOrderQty =
          _.isUndefined(data?.productVariants[0]?.minOrderQty) ||
          data?.productVariants[0]?.minOrderQty === 0
            ? 1
            : data?.productVariants[0]?.minOrderQty;
        let maxOrderQty =
          _.isUndefined(data?.productVariants[0]?.maxOrderQty) ||
          data?.productVariants[0]?.maxOrderQty === 0
            ? 1000
            : data?.productVariants[0]?.maxOrderQty;
        let qtyMultiplier =
          _.isUndefined(data?.productVariants[0]?.qtyMultiplier) ||
          data?.productVariants[0]?.qtyMultiplier === 0
            ? 1
            : data?.productVariants[0]?.qtyMultiplier ?? 1;
        let isAllowedMultiplier =
          minOrderQty > qnty ||
          qnty > maxOrderQty ||
          qnty % qtyMultiplier !== 0;
        return (
          <div
            style={{
              flexDirection: 'column',
              justifyContent: 'center',
              display: 'flex',
              alignItems: 'flex-start',
              marginLeft: '6%',
            }}
          >
            <div
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                display: 'flex',
                alignItems: 'center',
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
              <input
                className={
                  productIds?.includes(data?.id)
                    ? 'editInputBoxSuccess'
                    : isAllowedMultiplier
                    ? 'editInputBoxFailed'
                    : 'editInputBox'
                }
                style={{
                  borderWidth: 2,
                  borderStyle: 'solid',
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
                  marginLeft: isAllowedMultiplier ? 10 : 0,
                }}
                value={qnty}
                onChange={(e) =>
                  updateQuantity(
                    data?.id,
                    e.target.value,
                    minOrderQty,
                    maxOrderQty,
                    qtyMultiplier
                  )
                }
              />
              <div
                style={{
                  textAlign: 'center',
                  fontSize: '14px',
                  color: colors.lightGrey.color,
                  ...fontConfig.default.regular,
                }}
              >
                {data?.productVariants[0]?.baseUom ?? 'PCS'}
              </div>
            </div>
            {(minOrderQty > qnty || qnty > maxOrderQty) && (
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 'bold',
                  color: colors.lightGrey.color,
                  fontFamily: 'Fira Sans',
                  marginTop: 6,
                  fontStyle: 'italic',
                }}
              >
                Limit • {minOrderQty} - {maxOrderQty}
              </div>
            )}
          </div>
        );
      },
    },
    {
      id: 'uom',
      Header: () => {
        return tableHeader('UOM Conversion');
      },
      accessor: (data: Product) => {
        return (
          <div
            style={{
              textAlign: 'left',
              fontSize: '14px',
              ...fontConfig.default.regular,
              marginLeft: '8%',
            }}
          >
            {data?.productVariants[0]?.packSize ?? '-'}
          </div>
        );
      },
    },
    {
      id: 'value',
      Header: () => {
        return tableHeader('Value');
      },
      accessor: (data: Product) => {
        let value = (
          (productQnty?.find((x) => x.id === data?.id)?.quantity ?? 0) *
          (data?.productVariants[0]?.price / 100 ?? 0)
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
    {
      id: 'hsn',
      Header: () => {
        return tableHeader('HSN Code');
      },
      accessor: (data: Product) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                textAlign: 'left',
                fontSize: '14px',
                ...fontConfig.default.regular,
                marginLeft: '12%',
              }}
            >
              {data?.productVariants[0].hsnCode ?? '-'}
            </div>
          </div>
        );
      },
    },
  ];

  const requiredColumns = fromSchemes
    ? columns.filter((x) =>
        ['sku', 'title', 'price', 'uom', 'hsn'].includes(x.id)
      )
    : columns.filter((x) =>
        ['sku', 'title', 'price', 'quantity', 'uom', 'value'].includes(x.id)
      );

  return (
    <ReactTable
      data={response?.products ?? []}
      columns={requiredColumns}
      padding={16}
      isCustomer={false}
      navigation={() => {}}
    />
  );
};

export default ProductsList;
