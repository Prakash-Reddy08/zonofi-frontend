/* eslint-disable-next-line */
import React, { useContext, useEffect, useState } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import {
  colors,
  fontConfig,
  ReactTable,
  ThemeContext,
  titleTruncate,
} from '@zonofi/shared';
import {
  Facets,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  getActiveOrder,
  useUpdateActiveOrderItemMutation,
  OrderLine,
  showToast,
  dispatch,
  ErrorVariants,
  getActiveOrderLines,
  useLazyGetAllSchemesQuery,
  Scheme,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
import { ActivityIndicator } from 'react-native-paper';
import { CustomPopUp, SVGS } from '@zonofi/commerce-design-system';
import AddToCart from '../add-to-cart/add-to-cart';
import { widthPercentageToDP } from 'react-native-responsive-screen';

export interface ProductsListProps {
  facets: Facets[];
  data: any;
  setIsOpen: (state: boolean) => void;
  setSelectedId: (id: number) => void;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  // setCheckId: (id: number) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  filterApply:boolean;
}

interface ProductQnty {
  id: number;
  quantity: number;
  update: boolean;
  addLoading?: boolean;
}

export const ProductsList: React.FC<ProductsListProps> = ({
  facets,
  data,
  setIsOpen,
  setSelectedId,
  selectedIds,
  setSelectedIds,
  // setCheckId,
  setSortBy,
  sortDirection,
  setSortDirection,
  filterApply,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  const sellerWorkspaceId = pricipalWorkspaceDetails?.sellerId;
  const editIcon = useAppSelector(getPrincipalWorkspaceDetails)?.type === 'S';
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const orderLines = useAppSelector(getActiveOrderLines);
  const [post, response] = useUpdateActiveOrderItemMutation();
  const [focusedInputId, setFocusedInputId] = useState<string>();
  const [productQnty, setProductQnty] = useState<ProductQnty[]>([]);
  const [getSchemes, SchemesResponse] = useLazyGetAllSchemesQuery();
  const [schemesData, setSchemesData] = useState<Scheme[]>([]);
  const updateQuantity = (productId: string, value: string) => {
    setProductQnty(
      productQnty?.map((x) => {
        return x.id === parseInt(productId)
          ? {
              ...x,
              quantity: parseInt(value.length === 0 ? '0' : value),
              update: x.quantity !== parseInt(value.length === 0 ? '0' : value),
            }
          : x;
      })
    );
  };

  useEffect(() => {
    getSchemes({
      principalWorkspaceId: sellerWorkspaceId,
    });
  }, [sellerWorkspaceId]);

  useEffect(() => {
    if (SchemesResponse?.isSuccess && SchemesResponse?.data) {
      setSchemesData(SchemesResponse?.data?.promotions);
    }
  }, [SchemesResponse]);

  const changeQuantityToCart = (id: number) => {
    // setUpdateQuantityLoading(id);
    // setEditedId(id);
    !response.isLoading &&
      post({
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          sellerWorkspaceId: selectedPrincipal?.sellerId,
          lines: [
            {
              productVariantId: id,
              quantity:
                productQnty?.find((x) => x.id === id)?.quantity === 0
                  ? 1
                  : productQnty?.find((x) => x.id === id)?.quantity ?? 1,
            },
          ],
        },
      });
  };

  useEffect(() => {
    const productQuantity = data?.map((product: any) => {
      const newObject = {
        id: parseInt(product?.id),
        quantity:
          orderLines?.find((x: OrderLine) => x?.productVariantId === product.id)
            ?.quantity || 0,
        update: false,
      };
      return newObject;
    });
    setProductQnty(productQuantity);
  }, [orderLines, data]);

  useEffect(() => {
    //TODO: Error handing and dispatch better do it in API
    if (response?.isSuccess && !_.isEmpty(response?.data?.errors)) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${response?.data?.errors[0]?.msg}${response?.data?.errors[0]?.productVariantId}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    } else if (response?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${(response?.error as any)?.data?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [response]);

  const getTag = (tag: any, icon?: string) => {
    return (
      <div
        style={{
          borderRadius: 4,
          borderColor: '#DFE0E0',
          borderWidth: 1,
          borderStyle: 'solid',
          marginRight: 6,
          flexDirection: 'row',
          display: 'flex',
          maxHeight: 20,
          backgroundColor: 'white',
          padding: '0px 4px',
        }}
      >
        {icon && <img src={icon} style={{ padding: 3 }} />}
        <span
          style={{
            fontSize: 12,
            fontFamily: theme.fontConfig.regular.fontFamily,
            textAlign: 'center',
            alignSelf: 'center',
            padding: 4,
            color: theme.text.primary,
          }}
        >
          {titleTruncate(tag ?? '-', 18)}
        </span>
      </div>
    );
  };

  const getData = (heading: string, value: any) => {
    return (
      <View
        style={{
          paddingHorizontal: 5,
          paddingVertical: 8,
        }}
      >
        <Text
          style={{
            color: theme.text.primary,
            fontSize: 12,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          {heading}
        </Text>
        <Text
          style={{
            color: theme.text.primary,
            fontSize: 14,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {value}
        </Text>
      </View>
    );
  };
  const getContent = (
    type: string,
    heading: string,
    code: any,
    sku: any,
    pts: any,
    discount: any,
    minQty: any,
    maxQty: any
  ) => {
    return (
      <View>
        <Text
          style={{
            paddingVertical: 8,
            paddingHorizontal: 5,
            color: '#808285',
            fontSize: 12,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          {`SCHEME - ${type}`.toUpperCase()}
        </Text>
        <Text
          style={{
            paddingVertical: 15,
            paddingHorizontal: 5,
            color: theme.text.primary,
            fontSize: 14,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          {heading}
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{ flexDirection: 'row', width: '52%', paddingRight: 15 }}
          >
            {getData('Scheme Code', code)}
          </View>
          {getData('SKU Code', sku)}
        </View>
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{ flexDirection: 'row', width: '52%', paddingRight: 15 }}
          >
            {getData('PTS', pts)}
          </View>
          {getData('Discount', discount)}
        </View>
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{ flexDirection: 'row', width: '52%', paddingRight: 15 }}
          >
            {getData('min Qty', minQty)}
          </View>
          {getData('max Qty', maxQty)}
        </View>
      </View>
    );
  };
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'SKU Code':
          return '12vw';
        case 'Status':
          return '10vw';
        case 'Product Title':
          return editIcon ? '21vw' : '18vw';
        case 'PTS':
          return editIcon ? '8vw' : '3.5vw';
        case 'Tax Category':
          return '12vw';
        case 'Category':
          return '12vw';
        case 'MOQ':
          return editIcon ? '10vw' : '5vw';
        case 'Current Stock':
          return '7vw';
        case 'CFA Inventory':
          return '6vw';
        case 'Action':
          return '8vw';
        case '':
          return '3vw';
        default:
          return '6vw';
      }
    };
    const paddingLeft = headerText === 'SKU Code' ? (editIcon ? 30 : 30) : 0;
    const sortByList = ['Tax Category', 'PTS'];
    const selectAll = headerText === 'SKU Code';
    const numberList = ['PTS', 'Current Stock', 'MOQ', 'Tax Category'];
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
              <img
                src={SVGS.SortIcon}
                style={{ marginLeft: 10 }}
                onClick={() => {
                  if (headerText === 'PTS') {
                    setSortBy('price');
                  } else if (headerText === 'Tax Category') {
                    setSortBy('taxCategory');
                  } else {
                    setSortBy('');
                  }
                  if (sortDirection === 'ASC') {
                    setSortDirection('DESC');
                  } else {
                    setSortDirection('ASC');
                  }
                }}
              />
            </>
          ) : (
            <>
              {!selectAll ? (
                <>{headerText}</>
              ) : (
                <>
                  {!editIcon ? (
                    <>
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
                          let temp = data?.map((x: any) => x?.id);
                          if (selectedIds?.length !== 0) {
                            setSelectedIds([]);
                          } else {
                            setSelectedIds(temp);
                          }
                        }}
                      />
                      {headerText}
                    </>
                  ) : (
                    <>{headerText}</>
                  )}
                </>
              )}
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
      accessor: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '12vw',
              paddingLeft: editIcon ? 30 : 30,
            }}
          >
            {!editIcon && (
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
            )}
            <p
              style={{
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.table.underline,
                textDecoration: 'underline',
              }}
              onClick={() => {
                setIsOpen(true);
                setSelectedId(data.id);
              }}
            >
              {data?.sku}
            </p>
          </div>
        );
      },
    },
    {
      id: 'status',
      Header: () => tableHeader('Status'),
      accessor: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '10vw',
            }}
          >
            <p
              style={{
                fontSize: 10,
                color: data?.enabled ? '#00C17F' : '#E85B49',
                backgroundColor: data?.enabled ? '#64E6BA1A' : '#E85B491A',
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                padding: 4,
              }}
            >
              {data?.enabled ? 'ACTIVE' : 'INACTIVE'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'product-title',
      Header: () => tableHeader('Product Title'),
      accessor: (data: any) => {
        let promotionType: any = [];
        let promotionData: any = [];
        let Ids: any = [];
        data?.promotions?.map((x: any) => {
          if (x?.promotionType === 'buy_x_get_y_free') {
            promotionType.push('Free Product');
            promotionData.push({ type: 'Free Product', ...x });
            Ids.push(x?.id);
          } else {
            promotionType.push('Offer');
            promotionData.push({ type: 'Offer', ...x });
            Ids.push(x?.id);
          }
        });
        let result = schemesData?.filter((x) => Ids?.includes(x?.id));
        let finalResult: any = [];
        result?.map((x) => {
          if (x?.promotionType === 'buy_x_get_y_free') {
            finalResult.push({ type: 'Free Product', ...x });
          } else {
            finalResult.push({ type: 'Offer', ...x });
          }
        });
        let finalOffers = [...promotionType, ...data?.collections];
        let additionalOffers: any = [];
        additionalOffers = finalOffers.slice(2);

        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: editIcon ? '21vw' : '18vw',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                justifyContent: 'space-between',
              }}
            >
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
                    {titleTruncate(data?.name ?? '-', 30)}
                  </p>
                }
                arrow={true}
                color={'#9399B0'}
                arrowColor={'#9399B0'}
                event={'hover'}
                content={
                  <span
                    style={{
                      color: colors.white.color,
                      fontSize: 16,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    }}
                  >
                    {data?.name}
                  </span>
                }
                padding={'10px'}
                border={{
                  borderRadius: 3,
                }}
              />
              <div
                style={{
                  flexDirection: 'row',
                  display: 'flex',
                }}
              >
                {data?.isSpecial && getTag('Special Product', SVGS.Special)}

                {finalOffers &&
                  finalOffers?.map((collection: any, index: any) => {
                    return (
                      <div style={{ flexDirection: 'row', display: 'flex' }}>
                        {index <= 1 ? (
                          collection === 'Free Product' ||
                          collection === 'Offer' ? (
                            <CustomPopUp
                              icon={
                                <>
                                  {getTag(
                                    finalResult[index]?.type,
                                    finalResult[index]?.type === 'Free Product'
                                      ? SVGS.Free
                                      : SVGS.offer
                                  )}
                                </>
                              }
                              arrow={true}
                              event={'click'}
                              color={theme.tag}
                              arrowColor={'#00000029'}
                              border={{
                                borderRadius: 4,
                              }}
                              padding={'15px'}
                              content={
                                <>
                                  {getContent(
                                    finalResult[index]?.type ?? '-',
                                    finalResult[index]?.name ?? '-',
                                    finalResult[index]?.promotionCode ?? '-',
                                    finalResult[index]?.skusX[0] ?? '-',
                                    finalResult[index]?.pts ?? '-',
                                    finalResult[index]?.discountPercentage ??
                                      '-',
                                    finalResult[index]?.minimumQty ?? '-',
                                    '-'
                                  )}
                                </>
                              }
                            />
                          ) : (
                            <>
                              {collection === 'New'
                                ? getTag(collection, SVGS.New)
                                : getTag(collection, SVGS.Folder)}
                            </>
                          )
                        ) : (
                          <></>
                        )}
                      </div>
                    );
                  })}
                <CustomPopUp
                  icon={
                    <span
                      style={{
                        color: theme.text.primary,
                        fontSize: 16,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        textAlign: 'center',
                      }}
                    >
                      {additionalOffers.length > 2
                        ? data.isSpecial
                          ? `+${additionalOffers.length + 1}`
                          : `+${additionalOffers.length}`
                        : ''}
                    </span>
                  }
                  border={{
                    borderRadius: 4,
                    borderColor: '#C9CCD6',
                    borderWidth: 1,
                    borderStyle: 'solid',
                  }}
                  event={'click'}
                  arrow={false}
                  color={theme.tag}
                  padding={'15px'}
                  content={
                    <View style={{ flexDirection: 'row' }}>
                      {additionalOffers?.map((collection: any) => {
                        return (
                          <div
                            style={{
                              flexDirection: 'row',
                              display: 'flex',
                              margin: 5,
                            }}
                          >
                            {collection === 'New'
                              ? getTag(collection, SVGS.New)
                              : getTag(collection, SVGS.Folder)}
                          </div>
                        );
                      })}
                    </View>
                  }
                />
              </div>
            </div>
          </div>
        );
      },
    },
    {
      id: 'pts',
      Header: () => tableHeader('PTS'),
      accessor: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: editIcon ? '8vw' : '3.5vw',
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
      id: 'current-stock',
      Header: () => tableHeader('Current Stock'),
      accessor: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: '7vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.stock ?? '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'tax-category',
      Header: () => tableHeader('Tax Category'),
      accessor: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: '12vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {`${data?.taxCategory?.name?.split('_').slice(1)}%`}
            </p>
          </div>
        );
      },
    },
    {
      id: 'cfa-inventory',
      Header: () => tableHeader('CFA Inventory'),
      accessor: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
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
              {'-'}
            </p>
          </div>
        );
      },
    },
    // {
    //   id: 'category',
    //   Header: () => tableHeader('Category'),
    //   accessor: (data: any) => {
    //     return (
    //       <div
    //         style={{
    //           display: 'flex',
    //           flexDirection: 'row',
    //           justifyContent: 'flex-start',
    //           width: '12vw',
    //         }}
    //       >
    //         <p
    //           style={{
    //             fontSize: 16,
    //             color: theme.text.primary,
    //             fontFamily: theme.fontConfig.regular.fontFamily,
    //           }}
    //         >
    //           {'-'}
    //         </p>
    //       </div>
    //     );
    //   },
    // },
    {
      id: 'moq',
      Header: () => tableHeader('MOQ'),
      accessor: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: editIcon ? '10vw' : '5vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.minOrderQty}
            </p>
          </div>
        );
      },
    },
    {
      id: 'addToCart',
      Header: () => tableHeader('Action'),
      accessor: (data: any) => {
        const prductInACart =
          orderLines?.find((x: OrderLine) => x?.productVariantId === data.id)
            ?.quantity || 0;

        const selectedOrder = productQnty?.find(
          (x) => x.id === parseInt(data.id)
        );
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '8vw',
            }}
          >
            <AddToCart selectedOrder={data} />
          </div>
        );
      },
    },

    // {
    //   id: 'options',
    //   Header: () => tableHeader(''),
    //   accessor: (data: any) => {
    //     return (
    //       <div
    //         style={{
    //           display: 'flex',
    //           flexDirection: 'row',
    //           justifyContent: 'flex-end',
    //           width: '3vw',
    //         }}
    //       >
    //         <Popup
    //           trigger={
    //             <View>
    //               <Icon
    //                 type={'feather'}
    //                 name={'more-vertical'}
    //                 color={colors.manatee.color}
    //                 size={25}
    //               />
    //             </View>
    //           }
    //           on={['click']}
    //           position={['bottom right', 'top right']}
    //           closeOnDocumentClick
    //           contentStyle={{ zIndex: 1500 }}
    //           arrowStyle={{ color: theme.tag }}
    //         >
    //           <div
    //             style={{
    //               backgroundColor: theme.tag,
    //               borderRadius: '4px',
    //               borderColor: '#C9CCD6',
    //               padding: '15px',
    //               borderWidth: 1,
    //               justifyContent: 'center',
    //               alignItems: 'center',
    //             }}
    //           >
    //             <p
    //               style={{
    //                 fontSize: 16,
    //                 color: theme.text.primary,
    //                 fontFamily: theme.fontConfig.regular.fontFamily,
    //                 borderColor: '#C9CCD6',
    //                 borderWidth: 1,
    //               }}
    //             >
    //               {data?.enabled ? 'Deactivate' : 'Activate'}
    //             </p>
    //           </div>
    //         </Popup>
    //       </div>
    //     );
    //   },
    // },
  ];

  const requiredColumns = editIcon
    ? columns.filter((x) =>
        [
          'sku-code',
          'status',
          'product-title',
          'pts',
          'tax-category',
          'category',
          'moq',
          'options',
        ].includes(x.id)
      )
    : columns.filter((x) =>
        [
          'check-box',
          'sku-code',
          'product-title',
          'pts',
          'current-stock',
          'cfa-inventory',
          'moq',
          'addToCart',
        ].includes(x.id)
      );

  return (
    <View
      style={{
        height: filterApply ? '74vh': '82vh',
      }}
    >
      <ReactTable
        columns={requiredColumns}
        padding={5}
        data={data ?? []}
        isCustomer={false}
        navigation={() => {}}
        excludeColumnIds={['addToCart']}
        rowBorder={true}
      />
    </View>
  );
};

export default ProductsList;
