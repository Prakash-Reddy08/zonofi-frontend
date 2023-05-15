/* eslint-disable-next-line */
import React, { useContext, useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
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
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
import { ActivityIndicator } from 'react-native-paper';
import { SVGS } from '@zonofi/commerce-design-system';

export interface ProductsListProps {
  facets: Facets[];
  data: any;
  setIsOpen: (state: boolean) => void;
  setEditableView: (state: boolean) => void;
  setSelectedId: (id: number) => void;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  setCheckId: (id: number) => void;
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
  setEditableView,
  setSelectedId,
  selectedIds,
  setSelectedIds,
  setCheckId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const editIcon = useAppSelector(getPrincipalWorkspaceDetails)?.type === 'S';
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const orderLines = useAppSelector(getActiveOrderLines);
  const [post, response] = useUpdateActiveOrderItemMutation();
  const [focusedInputId, setFocusedInputId] = useState<string>();
  const [productQnty, setProductQnty] = useState<ProductQnty[]>([]);
  const [editedId, setEditedId] = useState(0);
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

  const changeQuantityToCart = (id: number) => {
    // setUpdateQuantityLoading(id);
    setEditedId(id);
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

  const columns = [
    {
      id: 'check-box',
      Header: () => {
        return (
          <div
            style={{
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              justifyContent: 'flex-end',
              color: '#9295A5',
              fontSize: 16,
              width: 20,
              height: 14,
              marginLeft: 15,
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'end',
              alignItems: 'center',
            }}
          >
            <img src={SVGS.CheckBox} />
          </div>
        );
      },
      accessor: (data: any) => {
        let list: number[] = [];
        return (
          <div
            style={{
              alignItems: 'center',
              width: 20,
              display: 'flex',
              flexDirection: 'row',
              fontSize: 16,
              marginLeft: 15,
              fontFamily: theme.fontConfig.regular.fontFamily,
              height: 44,
              justifyContent: 'flex-end',
              textAlign: 'start',
              color: data.color,
            }}
            onClick={() => {
              selectedIds?.includes(data?.id)
                ? setSelectedIds(selectedIds.filter((x) => x !== data?.id))
                : setCheckId(data?.id);
            }}
          >
            <img
              src={
                selectedIds?.includes(data?.id)
                  ? SVGS.CheckBoxGreen
                  : SVGS.CheckBox
              }
            />
          </div>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'sku-code',
      Header: () => {
        return (
          <div
            style={{
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              justifyContent: 'flex-start',
              color: '#9295A5',
              fontSize: 16,
              width: '40%',
              height: 14,
              // marginLeft: 15,
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'end',
            }}
          >
            SKU Code
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '40%',
              display: 'flex',
              flexDirection: 'row',
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
              height: 44,
              justifyContent: 'flex-start',
              textAlign: 'end',
              color: theme.table.underline,
              textDecoration: 'underline',
              marginLeft: 15,
            }}
            onClick={() => {
              setIsOpen(true);
              setSelectedId(data.id);
            }}
          >
            {data?.sku}
          </div>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'status',
      Header: () => {
        return (
          <div
            style={{
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              justifyContent: 'flex-start',
              color: '#9295A5',
              fontSize: 16,
              width: '40%',
              height: 14,
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'start',
            }}
          >
            Status
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '40%',
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                color: data?.enable ? '#00C17F' : '#E85B49',
                backgroundColor: data?.enable ? '#64E6BA1A' : '#E85B491A',
                fontSize: 10,
                justifyContent: 'center',
                alignItems: 'center',
                padding: 4,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              {data?.enable ? 'ACTIVE' : 'INACTIVE'}
            </div>
          </div>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'product-title',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              textAlign: 'start',
              width: '70%',
              color: '#9295A5',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
            }}
          >
            Product Title
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'flex-start',
              flexDirection: 'row',
              fontSize: 16,
              width: '70%',
              // width: '100%',
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'left',
              color: data.color,
            }}
          >
            {titleTruncate(data?.name ?? '-', 30)}
          </div>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'mrp',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              width: '22%',
              color: '#9295A5',
              textAlign: 'end',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
            }}
          >
            PTS
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <span
            style={{
              alignItems: 'center',
              width: '22%',
              display: 'flex',
              justifyContent: 'flex-end',
              flexDirection: 'row',
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'end',
              color: data.color,
            }}
          >
            <sup style={{ fontSize: 16 }}>₹</sup>
            {(data?.price / 100 ?? 0).toFixed(2)}
          </span>
        );
      },
      alignment: 'flex-end',
    },
    // {
    //   id: 'division',
    //   Header: () => {
    //     return (
    //       <div
    //         style={{
    //           display: 'flex',
    //           flexDirection: 'row',
    //           justifyContent: 'center',
    //           textAlign: 'start',
    //           width: '40%',
    //           color: '#9295A5',
    //           fontFamily: theme.fontConfig.regular.fontFamily,
    //           fontSize: 16,
    //         }}
    //       >
    //         Division
    //       </div>
    //     );
    //   },
    //   accessor: (data: any) => {
    //     return (
    //       <div
    //         style={{
    //           alignItems: 'center',
    //           width: '70%',
    //           display: 'flex',
    //           justifyContent: 'center',
    //           flexDirection: 'row',
    //           fontSize: 8,
    //           fontFamily: theme.fontConfig.regular.fontFamily,
    //           textAlign: 'center',
    //           // marginLeft: '12%',
    //           color: data.color,
    //           // flexWrap: 'wrap',
    //         }}
    //       >
    //         {data?.division?.map((division: any, index: any) => {
    //           const colors = [
    //             { color: '#DBD1F5', bgColor: '#24118A' },
    //             { color: '#EFFBDA', bgColor: '#7AA049' },
    //             { color: '#F6DDD4', bgColor: '#893227' },
    //             { color: '#DEF0FC', bgColor: '#3F6899' },
    //             { color: '#FDF6D6', bgColor: '#957F39' },
    //             { color: '#DFFBEF', bgColor: '#5E9A75' },
    //             { color: '#E3FEFE', bgColor: '#65A49E' },
    //           ];
    //           // const background = ['#24118A', '#7AA049', '#893227'];
    //           return (
    //             <>
    //               {index <= 1 ? (
    //                 <div
    //                   key={index}
    //                   style={{
    //                     height: 20,
    //                     borderRadius: 4,
    //                     // border: `1px solid ${colors[index]}`,
    //                     padding: 4,
    //                     backgroundColor: `${colors[index].color}`,
    //                     paddingTop: 4,
    //                     marginRight: 6,
    //                     marginTop: 4,
    //                     paddingBottom: 4,
    //                     textAlign: 'center',
    //                     justifyContent: 'center',
    //                     alignItems: 'center',
    //                   }}
    //                 >
    //                   <span
    //                     style={{
    //                       color: `${colors[index].bgColor}`,
    //                       fontSize: 10,
    //                       fontFamily: theme.fontConfig.regular.fontFamily,
    //                       textAlign: 'center',
    //                       alignSelf: 'center',
    //                     }}
    //                   >
    //                     {titleTruncate(division?.name ?? '-', 18)}
    //                   </span>
    //                 </div>
    //               ) : (
    //                 <span
    //                   style={{
    //                     color: theme.text.primary,
    //                     fontSize: 16,
    //                     fontFamily: theme.fontConfig.regular.fontFamily,
    //                     textAlign: 'center',
    //                   }}
    //                 >
    //                   {`+${data.division.length - 2}`}{' '}
    //                 </span>
    //               )}
    //             </>
    //           );
    //         })}
    //       </div>
    //     );
    //   },
    //   alignment: 'flex-end',
    // },
    {
      id: 'current-stock',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              textAlign: 'start',
              width: '32%',
              color: '#9295A5',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
            }}
          >
            Current Stock
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '40%',
              display: 'flex',
              justifyContent: 'flex-start',
              flexDirection: 'row',
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'start',
              // marginLeft: '12%',
              color: data.color,
            }}
          >
            {'-'}
          </div>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'hsn-code',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              textAlign: 'start',
              width: '32%',
              color: '#9295A5',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
            }}
          >
            Tax Category
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '40%',
              display: 'flex',
              justifyContent: 'flex-start',
              flexDirection: 'row',
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'start',
              // marginLeft: '12%',
              color: data.color,
            }}
          >
            {data?.taxCategory?.name}
          </div>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'cfa-inventory',
      Header: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              textAlign: 'start',
              // marginLeft: 2,
              width: '40%',
              color: '#9295A5',
              justifyContent: 'flex-end',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
            }}
          >
            CFA Inventory
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '40%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
              // marginLeft: '17%',
              justifyContent: 'flex-end',
              color: data.color,
            }}
          >
            {'-'}
          </div>
        );
      },
    },
    {
      id: 'category',
      Header: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              textAlign: 'start',
              // marginLeft: 2,
              width: '40%',
              color: '#9295A5',
              justifyContent: 'flex-end',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
            }}
          >
            Category
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '40%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
              // marginLeft: '17%',
              justifyContent: 'flex-end',
              color: data.color,
            }}
          >
            {'-'}
          </div>
        );
      },
    },
    {
      id: 'moq',
      Header: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              textAlign: 'end',
              // width: 100,
              width: '55%',
              color: '#9295A5',
              justifyContent: 'flex-end',
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            MOQ
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '55%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
              // marginLeft: '17%',
              justifyContent: 'flex-end',
              color: data.color,
            }}
          >
            {'-'}
          </div>
        );
      },
    },
    // {
    //   id: 'edit',
    //   Header: () => {
    //     return (
    //       // eslint-disable-next-line react/jsx-no-useless-fragment
    //       <>
    //         {editIcon && (
    //           <div
    //             style={{
    //               display: 'flex',
    //               flexDirection: 'row',
    //               // marginLeft: -60,
    //               textAlign: 'start',
    //               width: 60,
    //               // width: '55%',
    //               color: '#9295A5',
    //               justifyContent: 'flex-start',
    //               fontFamily: theme.fontConfig.regular.fontFamily,
    //             }}
    //           ></div>
    //         )}
    //       </>
    //     );
    //   },
    //   accessor: (data: any) => {
    //     return (
    //       <div
    //         style={{
    //           alignItems: 'center',
    //           // width: '5%',
    //           display: 'flex',
    //           textAlign: 'start',
    //           flexDirection: 'row',
    //           fontSize: 16,
    //           fontFamily: theme.fontConfig.regular.fontFamily,
    //           // marginLeft: '17%',
    //           justifyContent: 'center',
    //           color: data.color,
    //         }}
    //       >
    //         {editIcon && (
    //           <div
    //             style={{
    //               marginLeft: '10%',
    //               textAlign: 'start',
    //             }}
    //           >
    //             <Icon
    //               type={'feather'}
    //               name={'edit-2'}
    //               size={20}
    //               color={theme.text.primary}
    //               onPress={() => {
    //                 setIsOpen(true);
    //                 setEditableView(true);
    //                 setSelectedId(data?.id);
    //                 // setEmptyView(false);
    //                 // setSelectedId(data?.id);
    //               }}
    //             />
    //           </div>
    //         )}
    //       </div>
    //     );
    //   },
    // },
    {
      id: 'addToCart',
      Header: () => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '40%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
              marginLeft: '35%',
              justifyContent: 'flex-start',
              color: '#9295A5',
            }}
          >
            Action
          </div>
        );
      },
      accessor: (data: any) => {
        const prductInACart =
          orderLines?.find((x: OrderLine) => x?.productVariantId === data.id)
            ?.quantity || 0;

        const selectedOrder = productQnty?.find(
          (x) => x.id === parseInt(data.id)
        );
        const qnty = selectedOrder?.quantity ?? 0;
        const updateQuantityLoading = response?.isLoading;
        const changeQuantity = selectedOrder?.update ?? false;

        const minOrderQty =
          _.isUndefined(data?.minOrderQty) || data?.minOrderQty === 0
            ? 1
            : data?.minOrderQty ?? 1;

        const maxOrderQty =
          _.isUndefined(data?.maxOrderQty) || data?.maxOrderQty === 0
            ? 1000
            : data?.maxOrderQty ?? 1000;

        const qtyMultiplier =
          _.isUndefined(data?.qtyMultiplier) || data?.qtyMultiplier === 0
            ? 1
            : data?.qtyMultiplier ?? 1;

        const baseUOM = data?.baseUom ?? 'PCS';

        const isAllowedQnty =
          minOrderQty <= qnty &&
          qnty <= maxOrderQty &&
          qnty % qtyMultiplier === 0;

        const isAllowedMultiplier =
          minOrderQty > qnty ||
          qnty > maxOrderQty ||
          qnty % qtyMultiplier !== 0;
        return (
          <div
            style={{
              alignItems: 'center',
              // width: '5%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
              // marginLeft: '17%',
              justifyContent: 'center',
              color: data.color,
            }}
          >
            {prductInACart === 0 ? (
              <div style={{ width: '100%' }}>
                <TouchableOpacity
                  onPress={async () => {
                    await updateQuantity(data?.id, minOrderQty);
                    changeQuantityToCart(data?.id);
                  }}
                >
                  {/* <div
                    style={{
                      backgroundColor: theme.table.tag,
                      borderRadius: 6,
                      paddingLeft: '20%',
                      paddingRight: '20%',
                      paddingTop: 10,
                      paddingBottom: 10,
                      marginTop: 10,
                      marginBottom: 10,
                      alignItems: 'flex-start',
                    }}
                  > */}
                  <div
                    style={{
                      ...fontConfig.default.medium,
                      fontSize: 16,
                      color: theme.table.underline,
                      textAlign: 'center',
                    }}
                  >
                    Add to Cart
                    <Icon
                      type={'font-awesome'}
                      name={'arrow-circle-right'}
                      color={theme.table.underline}
                      size={12}
                      style={{ marginLeft: 8, marginTop: 1 }}
                    />
                  </div>
                  {/* </div> */}
                </TouchableOpacity>
              </div>
            ) : (
              <div
                style={{
                  flexDirection: 'column',
                  justifyContent: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: '15%',
                  paddingRight: '20%',
                  // paddingTop: 10,
                  // paddingBottom: 10,
                  marginTop: 5,
                  marginBottom: 5,
                  width: '5vw',
                }}
              >
                <div
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  {isAllowedMultiplier && (
                    <div style={{ marginLeft: -20 }}>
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
                        contentStyle={{ zIndex: 1500 }}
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
                              fontFamily: theme.fontConfig.regular.fontFamily,
                            }}
                          >
                            INCORRECT Quantity
                          </p>
                          <p
                            style={{
                              margin: 0,
                              color: theme.text.primary,
                              fontSize: '14px',
                              paddingTop: '6px',
                              fontFamily: theme.fontConfig.regular.fontFamily,
                            }}
                          >
                            {prductInACart % qtyMultiplier !== 0
                              ? `Please enter a quantity in multipliers of
                        ${qtyMultiplier}`
                              : `Please enter a quantity between the range ${minOrderQty}
                        - ${maxOrderQty}`}
                          </p>
                        </div>
                      </Popup>
                    </div>
                  )}
                  {changeQuantity &&
                    isAllowedQnty &&
                    (!_.isUndefined(updateQuantityLoading)
                      ? updateQuantityLoading && (
                          <ActivityIndicator
                            color={theme.text.primary}
                            size={20}
                            style={{ marginLeft: -20 }}
                          />
                        )
                      : null)}
                  {!changeQuantity && (
                    <Icon
                      type="material"
                      name="check-circle"
                      color={colors.munsellGreen.color}
                      size={20}
                      style={{ marginLeft: -20 }}
                    />
                  )}
                  <input
                    className={
                      !changeQuantity ? 'editInputBox' : 'editInputBoxFailed'
                    }
                    onChange={(e) => {
                      updateQuantity(data?.id, e.target.value);
                    }}
                    value={qnty}
                    style={{
                      width: 47,
                      height: 30,
                      display: 'inline-block',
                      padding: 3,
                      borderWidth: 2,
                      borderRadius: 8,
                      color: theme.text.primary,
                      // backgroundColor: colors.eerieBlack.primary,
                      backgroundColor: theme.table.tag,
                      borderStyle: 'solid',
                      textAlign: 'center',
                      alignSelf: 'center',
                      marginLeft:
                        isAllowedMultiplier || isAllowedQnty ? 10 : 15,
                    }}
                    onBlur={() =>
                      isAllowedQnty && changeQuantityToCart(data?.id)
                    }
                    onFocus={() => {
                      setFocusedInputId(data?.id);
                    }}
                  />
                  <div
                    style={{
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      fontSize: 16,
                      color: '#9295A5',
                      marginLeft: 5,
                    }}
                  >
                    {baseUOM}
                  </div>
                </div>
                {focusedInputId === data?.id && (
                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: 'bold',
                      color: colors.lightGrey.color,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      marginTop: 6,
                      marginLeft: -20,
                      fontStyle: 'italic',
                    }}
                  >
                    Limit • {minOrderQty} - {maxOrderQty}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      },
    },
    {
      id: 'options',
      Header: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              textAlign: 'end',
              // width: 100,
              width: '85%',
              color: '#9295A5',
              justifyContent: 'flex-end',
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          ></div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '85%',
              display: 'flex',
              textAlign: 'end',
              flexDirection: 'row',
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
              // marginLeft: '17%',
              justifyContent: 'flex-end',
              color: data.color,
              borderWidth: 1,
              borderColor: 'red',
            }}
          >
            <div style={{ marginLeft: -20 }}>
              <Popup
                trigger={
                  // <img
                  //   src={SVGS.infoOutlineIcon}
                  //   style={{
                  //     cursor: 'pointer',
                  //     zIndex: 9999,
                  //   }}
                  // />
                  <View>
                    <Icon
                      type={'feather'}
                      name={'more-vertical'}
                      color={colors.manatee.color}
                      size={25}
                      style={{
                        zIndex: 9999,
                      }}
                    />
                  </View>
                }
                on={['click']}
                position={['bottom right', 'top right']}
                closeOnDocumentClick
                contentStyle={{ zIndex: 1500 }}
                arrowStyle={{ color: theme.tag }}
              >
                <div
                  style={{
                    backgroundColor: theme.tag,
                    padding: '15px',
                    borderRadius: '4px',
                    // borderColor: '#C9CCD6',
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      color: theme.text.primary,
                      fontSize: '10px',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    }}
                  >
                    {data?.enable ? 'Deactivate' : 'Activate'}
                  </p>
                </div>
              </Popup>
            </div>
          </div>
        );
      },
    },
  ];

  const requiredColumns = editIcon
    ? columns.filter((x) =>
        [
          'sku-code',
          'status',
          'product-title',
          'mrp',
          // 'division',
          'hsn-code',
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
          'mrp',
          // 'division',
          'current-stock',
          'cfa-inventory',
          'moq',
          'addToCart',
        ].includes(x.id)
      );

  return (
    <View
      style={{
        height: '100%',
        // marginTop: '1%',
        zIndex: 0,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
      }}
    >
      <ReactTable
        columns={requiredColumns}
        padding={5}
        data={data ?? []}
        isCustomer={false}
        navigation={() => {}}
        excludeColumnIds={['addToCart']}
      />
    </View>
  );
};

export default ProductsList;
