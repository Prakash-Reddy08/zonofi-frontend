import React, { useCallback, useContext, useEffect, useState } from 'react';
import MiniCart from '../mini-cart/mini-cart';
import ExtendedOrdersCart from '../extended-orders-cart/extended-orders-cart';
import {
  dispatch,
  getSelectedCustomerDetails,
  useAppSelector,
  useLazyListCartQuery,
  POLineData,
  CartPOFileDisplayData,
  PoFile,
  getActivePoOrderFiles,
  getCartSummary,
  getCartModalState,
  getExtendedCartState,
  closeCartModal,
  closeExtendedCartModal,
  MappingEventResponse,
  getToken,
  store,
  updatePOFileLineByEvent,
  getUserId,
  getSelectedPrincipalAccount,
  updatePrincipalWorkspaceDetails,
  getLinkedWorkspaces,
  getWorkspaceId,
  getPrincipalWorkspaceDetails,
  useGetLoggedInUserType,
  OrderStatusEnum,
} from '@zonofi/seller-rtk-store';
import { CustomPopUp, Tag, ThemeContext, colors } from '@zonofi/shared';
import { useLocation } from 'react-router-dom';
import _, { isArray, isEmpty, isNull } from 'lodash';
import { AddToCart, OfferTooltip } from '@zonofi/seller-design-system';
// import { FindAndMapProduct } from '@zonofi/commerce-orders-stack';
// import { ProductDetailsDrawer } from '@zonofi/commerce-products-stack';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { fetchEventSource } from '@microsoft/fetch-event-source';
import {
  getConfigValue,
  getFormattedAmount,
  hash,
  titleTruncate,
} from '@zonofi/common';
import { useGetCurrentChannelData } from '@zonofi/chats-common';
import { NewOrderCart } from '../new-order-cart/new-order-cart';

export const OrdersCart: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const showModal = useAppSelector(getCartModalState);
  const location = useLocation();
  const accessToken = useAppSelector(getToken);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const loggedInUserType = useGetLoggedInUserType();

  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const selectedChannel = useGetCurrentChannelData();
  const [fetch] = useLazyListCartQuery();
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const activePOOrder = useAppSelector(getActivePoOrderFiles);
  const cartSummary = useAppSelector(getCartSummary);

  const miniCartState = useAppSelector(getCartModalState);
  const extendedCartState = useAppSelector(getExtendedCartState);
  const userId = useAppSelector(getUserId);

  const [productDetailsModalOpen, setProductDetailsModalOpen] = useState(false);
  const [activeProductDetailsId, setActiveProductDetailsId] = useState(0);
  const [cfaUpdatedPoFileId, setCfaUpdatedPoFileId] = useState('');

  React.useEffect(() => {
    if (selectedPrincipal) {
      const { id, inviteId } = selectedPrincipal || {};
      const { spaceName, clientWorkspaceId, principalWorkspaceId } =
        linkedWorkspace || {};
      dispatch(
        updatePrincipalWorkspaceDetails({
          sellerId: ['principal', 'cfa', 'sales'].includes(loggedInUserType)
            ? workspaceId
            : principalWorkspaceId || '',
          customerId: clientWorkspaceId || '',
          inviteId: inviteId || '',
          type: loggedInUserType === 'principal' ? 'S' : 'P',
          id: id,
          spaceName: spaceName || '',
          isCfa: loggedInUserType === 'cfa',
        })
      );
    }
  }, [linkedWorkspace, loggedInUserType, selectedPrincipal, workspaceId]);

  const getCustomerId = () => {
    let customerId = null;
    if (
      (loggedInUserType === 'cfa' || loggedInUserType === 'sales') &&
      selectedCustomer?.id
    ) {
      customerId = selectedCustomer?.id;
    } else if (loggedInUserType !== 'cfa' && selectedPrincipal.inviteId) {
      customerId = selectedPrincipal?.inviteId;
    }
    return customerId;
  };

  const customerId = location.pathname?.includes('thread')
    ? selectedChannel?.customerId
    : getCustomerId();

  const createFetchBody = (customerId: string) => ({
    customerId,
    includeActiveOrders: true,
    includeSummary: true,
  });

  const getCartList = () => {
    if (!isNull(customerId)) {
      fetch({
        workspaceId:
          principalWorkspaceDetails?.sellerId ||
          selectedPrincipal.principalWorkspaceId ||
          '',
        body: createFetchBody(customerId),
      });
    }
  };

  useEffect(() => {
    getCartList();
  }, [selectedPrincipal, selectedCustomer]);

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

  const handleNavigate = (id: number) => {
    setProductDetailsModalOpen(true);
    setActiveProductDetailsId(id);
  };

  const getRowCellDataMap = useCallback(
    (
      line: POLineData,
      cartType: 'unified' | 'mini',
      poFileId: string,
      poFile: PoFile,
      pofileLines: POLineData[]
    ) => {
      console.log('line47', line);
    //   const renderFindProduct = () => (
    //     <FindAndMapProduct
    //       mappingData={{
    //         id: line.id,
    //         poFileId: line?.poFileId ?? poFileId,
    //         distributorErpSku: line.product?.sku.toString(),
    //         distributorProductName: line.product?.description,
    //         pts: Number(line.unitPrice),
    //         source: line.modeOfOrder,
    //         currentStock: line.quantity,
    //         mappingErrorMessage: line.errorMessage,
    //         orderId: line?.orderId,
    //         quantity: line?.quantity,
    //         uploadedQty: line?.uploadedQty,
    //       }}
    //       fromCart={true}
    //       lines={pofileLines}
    //       isMapped={
    //         line.status === OrderStatusEnum.MAPPED ||
    //         line.status === OrderStatusEnum.ORDER_CREATED
    //       }
    //     />
    //   );
      const discount =
        Number(line?.linePrice) - Number(line.discountedLinePrice);

      const productName = line?.product?.name || line?.product?.description;

      const isTicketResolved = (item: POLineData) =>
        item?.status !== OrderStatusEnum.MAPPING_FAILED &&
        item?.status !== OrderStatusEnum.PARSING_FAILED &&
        item?.status !== OrderStatusEnum.TEMPLATE_NOT_AVAILABLE &&
        poFile?.freshdeskTicketId !== '' &&
        poFile?.freshdeskTicketId !== null;

      const ticketPresent = () =>
        !isEmpty(poFile?.freshdeskTicketId) && line.modeOfOrder !== 'manual';

      return {
        poFileLineId: line.id,
        importSource: line.modeOfOrder,
        productId: line.productVariantId || line.product?.productVariantId || 0,
        orderId: line.orderId,
        orderLineId: line.orderLineId,
        skuCode: {
          title: line.product?.sku,
          image: null,
          isHyperLink: true,
          navigate: () =>
            handleNavigate(
              line.productVariantId || line.product?.productVariantId || 0
            ),
        },
        productTitle: [
          productName && !_.isEmpty(productName) ? (
            cartType === 'mini' ? (
              <Text
                style={{
                  color: theme.text.primary,
                  ...theme.fontConfig.bold,
                  marginBottom: 3,
                }}
              >
                {productName}
              </Text>
            ) : productName?.length < 20 ? (
              productName
            ) : (
              <CustomPopUp
                icon={
                  <p
                    style={{
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      padding: 0,
                      margin: 0,
                      marginBottom: 3,
                    }}
                  >
                    {titleTruncate(productName ?? '-', 20)}
                  </p>
                }
                arrow={true}
                color={'#9399B0'}
                event={'hover'}
                content={
                  <span
                    style={{
                      color: colors.white.color,
                      ...theme.fontConfig.regular,
                    }}
                  >
                    {productName}
                  </span>
                }
                padding={'10px'}
                border={{ borderRadius: 3 }}
              />
            )
          ) : (
            '-'
          ),
          <div
            style={{
              flexDirection: 'row',
              display: 'flex',
            }}
          >
            {discount !== 0 ? (
              <OfferTooltip
                promotionId={line.promotionId}
                variant={'Offer Applied'}
              />
            ) : null}
          </div>,
        ],
        dtProductTitle: line?.product?.dtProductName,
        division: !_.isEmpty(line.divisionName)
          ? getTag(line.divisionName)
          : '-',
        pts: line?.unitPrice
          ? `${getFormattedAmount(Number(line?.unitPrice))}`
          : '-',
        discountedUnitPrice:
          Number(line?.discountedUnitPrice) !== 0 &&
          line?.discountedUnitPrice < line?.unitPrice
            ? `${getFormattedAmount(Number(line?.discountedUnitPrice))}`
            : '-',
        tax: `${getFormattedAmount(
          Number(line.linePriceWithTax) - Number(line.linePrice)
        )} ${
          line?.taxCategory?.includes('-')
            ? `(${line.taxCategory.split('-')[1]}%)`
            : ''
        }`,
        savings:
          Number(line?.linePrice) - Number(line.discountedLinePrice) > 0
            ? `${getFormattedAmount(
                Number(line?.linePrice) - Number(line.discountedLinePrice)
              )}`
            : '-',
        total: line?.proratedLinePriceWithTax
          ? `${getFormattedAmount(Number(line?.proratedLinePriceWithTax))}`
          : '-',
        packSize: line?.product?.packSize ?? '-',
        moq:
          line.status === OrderStatusEnum.MAPPED ||
          line.status === OrderStatusEnum.ORDER_CREATED
            ? line?.product?.MOQ
            : '-',
        quantity: line.quantity,
        uploadedQty: line.uploadedQty
          ? line.uploadedQty > 0
            ? line.uploadedQty
            : '-'
          : '-',
        action: (
          <View
            style={{
              paddingRight: 3,
              paddingVertical: 2,
            }}
          >
            {ticketPresent() ? (
              isTicketResolved(line) ? (
                line.status === OrderStatusEnum.MAPPED ||
                line.status === OrderStatusEnum.ORDER_CREATED ? (
                  <View
                    style={{
                      flexDirection: 'column',
                      alignContent: 'flex-end',
                      marginLeft: -12,
                    }}
                  >
                    <AddToCart
                      selectedOrder={{
                        id: line?.product?.productVariantId,
                        orderLineId: line?.orderLineId,
                        poFileLineId: line?.id,
                        poFileId: line?.poFileId ?? poFileId,
                        minOrderQty: line?.product?.MOQ,
                        packSize: line?.product?.packSize,
                        modeOfOrder: line?.modeOfOrder,
                        quantity: line?.quantity,
                        uploadedQty: line.uploadedQty,
                        orderId: line?.orderId,
                      }}
                      fromCart={true}
                      minWidth={150}
                      defaultMOQ={line?.product?.MOQ}
                      remappedContent={<></>}
                      isMapped={
                        (line.status === OrderStatusEnum.MAPPED ||
                          line.status === OrderStatusEnum.ORDER_CREATED) &&
                        !_.isUndefined(line?.uploadedQty)
                      }
                      isQtyInfo={true}
                    />
                  </View>
                ) : (
                //   <FindAndMapProduct
                //     mappingData={{
                //       id: line.id,
                //       poFileId: line?.poFileId ?? poFileId,
                //       distributorErpSku: line.product?.sku.toString(),
                //       distributorProductName: line.product?.description,
                //       pts: Number(line.unitPrice),
                //       source: line.modeOfOrder,
                //       currentStock: line.quantity,
                //       mappingErrorMessage: line.errorMessage,
                //       uploadedQty: line?.uploadedQty,
                //     }}
                //     fromCart={true}
                //     lines={pofileLines}
                //   />
                )
              ) : (
                <>
                  <Text
                    style={{
                      color: theme.status.success,
                      fontFamily: theme.fontConfig.boldItalic.fontFamily,
                      fontSize: 12,
                    }}
                  >
                    Ticket Created
                    <Icon
                      type="antdesign"
                      name="checkcircle"
                      size={14}
                      style={{
                        color: '#6BBE4D',
                        marginLeft: 6,
                      }}
                    />
                  </Text>
                  {!_.isEmpty(line?.errorMessage) && (
                    <Text
                      style={{
                        color: theme.status.danger,
                        fontSize: 10,
                        ...theme.fontConfig.bold,
                        textAlign: 'right',
                      }}
                      numberOfLines={2}
                    >
                      {line?.errorMessage}
                    </Text>
                  )}
                </>
              )
            ) : line.status === OrderStatusEnum.MAPPED ||
              line.status === OrderStatusEnum.ORDER_CREATED ? (
              <View style={{ marginRight: -12 }}>
                <AddToCart
                  selectedOrder={{
                    id: line?.product?.productVariantId,
                    orderLineId: line.orderLineId,
                    poFileLineId: line.id,
                    poFileId: line?.poFileId ?? poFileId,
                    minOrderQty: line?.product?.MOQ,
                    packSize: line?.product?.packSize,
                    modeOfOrder: line?.modeOfOrder,
                    uploadedQty: line?.uploadedQty,
                    quantity: line?.quantity,
                    orderId: line?.orderId,
                  }}
                  fromCart={true}
                  minWidth={150}
                  defaultMOQ={line?.product?.MOQ}
                  isQtyInfo={true}
                  remappedContent={<></>}
                  isMapped={
                    (line.status === OrderStatusEnum.MAPPED ||
                      line.status === OrderStatusEnum.ORDER_CREATED) &&
                    !_.isUndefined(line?.uploadedQty)
                  }
                />
              </View>
            ) : (
            //   <FindAndMapProduct
            //     mappingData={{
            //       id: line.id,
            //       poFileId: poFileId,
            //       distributorErpSku: line.product?.sku.toString(),
            //       distributorProductName: line.product?.description,
            //       pts: Number(line.unitPrice),
            //       source: line.modeOfOrder,
            //       currentStock: line.quantity,
            //       mappingErrorMessage: line.errorMessage,
            //     }}
            //     fromCart={true}
            //     lines={pofileLines}
            //   />
            )}
          </View>
        ),
      };
    },
    [theme]
  );

  const getGroupedData = useCallback(
    (
      lines: any[],
      seg: string,
      cartType: 'unified' | 'mini',
      poFileId: string,
      poFile: PoFile
    ) => {
      let key: string, id: string | number, name: string;
      switch (seg) {
        case 'CFA':
          key = 'CFA';
          id = 'CFAId';
          name = 'CFA';
          break;
        case 'DIV':
          key = 'divisionName';
          id = 'divisionId';
          name = 'divisionName';
          break;
        case 'TBD':
          key = 'TBD';
          id = 'divisionId';
          name = 'To Be Added';
          break;
        default:
          return [];
      }

      const temp = lines.reduce<{
        [key: string]: {
          id: string;
          name: string;
          subRows: CartPOFileDisplayData[];
        };
      }>((acc: any, x: any, currentIndex: any) => {
        if (!acc[x[key]]) {
          acc[x[key]] = {
            id: seg === 'TBD' ? currentIndex.toString() : x[id],
            name: x[name] ?? 'To Be Added',
            subRows: [],
          };
        }
        acc[x[key]].subRows.push(
          getRowCellDataMap(x, cartType, poFileId, poFile, poFile.lines || [])
        );
        return acc;
      }, {});

      return Object.values(temp);
    },
    [getRowCellDataMap]
  );

  const keyboardHandler = (event: KeyboardEvent) => {
    if (event.code === 'Escape') {
      dispatch(closeCartModal());
      dispatch(closeExtendedCartModal());
    }
  };

  useEffect(() => {
    if (miniCartState || extendedCartState) {
      document.addEventListener('keydown', keyboardHandler);
    }
    return () => {
      document.removeEventListener('keydown', keyboardHandler);
    };
  }, [miniCartState, extendedCartState]);

  useEffect(() => {
    console.log('useEffect running');
    let ctrl = new AbortController();
    const fetchData = async () => {
      try {
        await fetchEventSource(
          getConfigValue('API_ENDPOINT') +
            'communication-v2/api/sse/listen?userId=' +
            userId +
            '&sellerWorkspaceId=' +
            workspaceId,
          {
            headers: {
              Accept: 'text/event-stream',
              Authorization: 'Bearer ' + accessToken,
            },
            signal: ctrl.signal,
            onopen: async (res) => {
              console.log('connection established');
              console.log('res: ', res);
              const contentType = res.headers.get('content-type');
              console.log('contentType: ', contentType);
              if (!contentType && !contentType?.includes('text/event-stream')) {
                console.log('Content type is not event stream');
                console.log('aborting connection');
                ctrl.abort();
              }
            },
            onmessage(event) {
              console.log('received event');
              console.log('event: ', event);
              const activePOOrderList = getActivePoOrderFiles(store.getState());
              if (!event?.data?.length) {
                return;
              }
              const eventResponse: MappingEventResponse = JSON.parse(
                event?.data
              );
              const eventData = eventResponse?.data;
              if (isArray(eventData)) {
                // Kafka Response
                console.log('eventData: ', eventData);
                if (eventData && eventData?.length) {
                  eventData?.forEach((obj) => {
                    console.log('obj: ', obj);
                    const poFileIndex = activePOOrderList?.findIndex(
                      (poFile) => poFile?.id === obj?.poFileId
                    );
                    if (
                      poFileIndex !== -1 &&
                      activePOOrderList &&
                      activePOOrderList[poFileIndex] &&
                      activePOOrderList[poFileIndex]?.lines
                    ) {
                      const poFileLineIndex = activePOOrderList[
                        poFileIndex
                      ]?.lines?.findIndex((line) => line?.id === obj?.id);

                      if (
                        poFileLineIndex !== undefined &&
                        poFileLineIndex >= 0
                      ) {
                        dispatch(
                          updatePOFileLineByEvent({
                            mappingEventData: obj,
                            poFileIndex: poFileIndex,
                            poFileLineIndex: poFileLineIndex,
                          })
                        );
                      }
                    }
                  });
                }
              } else if (typeof eventData === 'object') {
                // CFA Updated the PO
                console.log('eventData: ', eventData);
                if (eventData?.refreshCart) {
                  setCfaUpdatedPoFileId(eventData?.poFileId);
                }
              }
            },
            onclose() {
              console.log('Connection closed by the server');
              console.log('aborting connection');
              ctrl.abort();
              // New instance of ctrl will discard the earlier connection completely
              ctrl = new AbortController();
            },
            onerror(err) {
              console.log('onerror triggered');
              console.log('err', err);
              throw new Error(err);
            },
          }
        );
      } catch (error) {
        console.log('error: ', error);
        console.log('aborting connection');
        ctrl.abort();
        // New instance of ctrl will discard the earlier connection completely
        ctrl = new AbortController();
        fetchData();
      }
    };
    if (showModal) {
      fetchData();
    }
    return () => {
      console.log('aborting connection');
      ctrl.abort();
    };
  }, [showModal]);

  return (
    <>
      {/* <MiniCart
        cartData={activePOOrder}
        cartsummary={cartSummary}
        getGroupedLineData={getGroupedData}
        cfaUpdatedPoFileId={cfaUpdatedPoFileId}
        setCfaUpdatedPoFileId={setCfaUpdatedPoFileId}
      /> */}
      <NewOrderCart />
      <ExtendedOrdersCart
        cartData={activePOOrder}
        cartsummary={cartSummary}
        getGroupedLineData={getGroupedData}
        cfaUpdatedPoFileId={cfaUpdatedPoFileId}
        setCfaUpdatedPoFileId={setCfaUpdatedPoFileId}
      />
      {/* <ProductDetailsDrawer
        open={productDetailsModalOpen}
        closeDrawer={() => {
          setProductDetailsModalOpen(false);
          setActiveProductDetailsId(0);
        }}
        selectedId={activeProductDetailsId}
        showAddToCart={false}
      /> */}
    </>
  );
};

export default OrdersCart;
