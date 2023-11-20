import React, { useCallback, useContext, useEffect, useState } from 'react';
import MiniCart from '../mini-cart/mini-cart';
import ExtendedOrdersCart from '../extended-orders-cart/extended-orders-cart';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  showToast,
  updateDeletePOFile,
  useAppSelector,
  useDeletePoFileMutation,
  useLazyListCartQuery,
  POLineData,
  CartPOFileDisplayData,
  PoFile,
  getActivePOOrder,
  getCartSummary,
  getDeletePOFile,
} from '@zonofi/seller-rtk-store';
import {
  CustomPopUp,
  ErrorVariants,
  OrderStatusEnum,
  Tag,
  ThemeContext,
  colors,
  getFormattedAmount,
  hash,
  titleTruncate,
} from '@zonofi/shared';
import _, { isEmpty } from 'lodash';
import { AddToCart, OfferTooltip } from '@zonofi/seller-design-system';
import FindAndMapProduct from '../find-and-map-product/find-and-map-product';
import ProductDetailsDrawer from '../product-details-drawer/product-details-drawer';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';

export const OrdersCart: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetch, cartResponse] = useLazyListCartQuery();
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [fetchDeletePO, responseDeletePO] = useDeletePoFileMutation();
  const deletePOFile = useAppSelector(getDeletePOFile);
  const activePOOrder = useAppSelector(getActivePOOrder);
  const cartSummary = useAppSelector(getCartSummary);

  const [productDetailsModalOpen, setProductDetailsModalOpen] = useState(false);
  const [activeProductDetailsId, setActiveProductDetailsId] = useState(0);
  // const [filteredCartData, setFilteredCartData] = useState<PoFile[]>([]);
  const getCustomerId = () => {
    let customerId = null;
    if (selectedPrincipal.isCfa && selectedCustomer?.id) {
      customerId = selectedCustomer.id;
    } else if (!selectedPrincipal.isCfa) {
      customerId = selectedPrincipal.inviteId;
    }

    return customerId;
  };

  // const filteredCartData = React.useMemo(() => {
  //   return (
  //     activePOOrder?.filter((file) =>
  //       !['TEMPLATE_NOT_AVAILABLE', 'PARSING_FAILED', 'MAPPING'].includes(
  //         file.status
  //       )
  //         ? (file?.lines?.length || 0) > 0
  //         : true
  //     ) ?? []
  //   );
  // }, [activePOOrder]);

  const createFetchBody = (customerId: string) => ({
    customerId,
    includeActiveOrders: true,
    includeSummary: true,
  });

  const getCartList = () => {
    const customerId = getCustomerId();
    if (!_.isNull(customerId) && !_.isEmpty(customerId)) {
      fetch({
        workspaceId: selectedPrincipal.sellerId,
        body: createFetchBody(customerId),
      });
    }
  };

  useEffect(() => {
    getCartList();
  }, [selectedPrincipal, selectedCustomer]);

  useEffect(() => {
    const customerId = getCustomerId();
    if (deletePOFile && !_.isNull(customerId)) {
      fetchDeletePO({
        workspaceId: selectedPrincipal.sellerId,
        poFileId: deletePOFile.id,
        customerId: customerId,
        poFileImportSource: deletePOFile.importSource,
      });
    }
  }, [deletePOFile?.id]);

  useEffect(() => {
    if (responseDeletePO.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${(responseDeletePO?.error as any)?.data?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }

    if (responseDeletePO.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: responseDeletePO.data.message,
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      getCartList();
    }

    dispatch(updateDeletePOFile(null));
  }, [responseDeletePO]);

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
      const discount =
        Number(line?.linePrice) - Number(line.discountedLinePrice);
      // const POlines: POLineData[] =
      //   cartResponse?.data?.files.find((obj) => obj.id === poFileId)?.lines ||
      //   [];
      // const POFile = cartResponse?.data?.files.find(
      //   (obj) => obj.id === poFileId
      // );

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
        productId: line.productVariantId || line.product.productVariantId || 0,
        orderId: line.orderId,
        orderLineId: line.orderLineId,
        skuCode: {
          title: line.product.sku,
          image: null,
          isHyperLink: true,
          navigate: () =>
            handleNavigate(
              line.productVariantId || line.product.productVariantId || 0
            ),
        },
        productTitle: [
          line?.product?.description &&
          !_.isEmpty(line?.product?.description) ? (
            cartType === 'mini' ? (
              <Text
                style={{
                  color: theme.text.primary,
                  ...theme.fontConfig.bold,
                  marginBottom: 3,
                }}
              >
                {line?.product?.description}
              </Text>
            ) : line?.product?.description?.length < 20 ? (
              line?.product?.description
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
                    {titleTruncate(line?.product?.description ?? '-', 20)}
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
                    {line?.product?.description}
                  </span>
                }
                padding={'10px'}
                border={{
                  borderRadius: 3,
                }}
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
        division: !_.isEmpty(line.divisionName)
          ? getTag(line.divisionName)
          : '-',
        pts: line?.unitPrice
          ? `${getFormattedAmount(Number(line?.unitPrice) / 100)}`
          : '-',
        discountedUnitPrice:
          Number(line?.discountedUnitPrice) !== 0 &&
          line?.discountedUnitPrice < line?.unitPrice
            ? `${getFormattedAmount(Number(line?.discountedUnitPrice) / 100)}`
            : '-',
        tax: `${getFormattedAmount(
          (Number(line.linePriceWithTax) - Number(line.linePrice)) / 100
        )} ${
          line?.taxCategory?.includes('-')
            ? `(${line.taxCategory.split('-')[1]}%)`
            : ''
        }`,
        savings:
          Number(line?.linePrice) - Number(line.discountedLinePrice) > 0
            ? `${getFormattedAmount(
                (Number(line?.linePrice) - Number(line.discountedLinePrice)) /
                  100
              )}`
            : '-',
        total: line?.proratedLinePriceWithTax
          ? `${getFormattedAmount(
              Number(line?.proratedLinePriceWithTax) / 100
            )}`
          : '-',
        packSize: line?.product?.packSize ?? '-',
        moq:
          line.status === OrderStatusEnum.MAPPED ||
          line.status === OrderStatusEnum.ORDER_CREATED
            ? line?.product?.MOQ
            : '-',
        quantity: line.quantity,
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
                  <AddToCart
                    selectedOrder={{
                      id: line?.product?.productVariantId,
                      orderLineId: line?.orderLineId,
                      poFileLineId: line?.id,
                      poFileId: line?.poFileId ?? poFileId,
                      minOrderQty: line?.product?.MOQ,
                      packSize: line?.product?.packSize,
                      modeOfOrder: line?.modeOfOrder,
                      quantity:
                        line?.status === OrderStatusEnum.MAPPED
                          ? 0
                          : line?.quantity,
                      orderId: line?.orderId,
                    }}
                    fromCart={true}
                    minWidth={150}
                    defaultMOQ={line?.product?.MOQ}
                  />
                ) : (
                  <FindAndMapProduct
                    mappingData={{
                      id: line.id,
                      poFileId: line?.poFileId ?? poFileId,
                      distributorErpSku: line.product.sku.toString(),
                      distributorProductName: line.product.description,
                      pts: Number(line.unitPrice),
                      source: line.modeOfOrder,
                      currentStock: line.quantity,
                      mappingErrorMessage: line.errorMessage,
                    }}
                    fromCart={true}
                    lines={pofileLines}
                  />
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
              <AddToCart
                selectedOrder={{
                  id: line?.product?.productVariantId,
                  orderLineId: line.orderLineId,
                  poFileLineId: line.id,
                  poFileId: line?.poFileId ?? poFileId,
                  minOrderQty: line?.product?.MOQ,
                  packSize: line?.product?.packSize,
                  modeOfOrder: line?.modeOfOrder,
                  quantity:
                    line?.status === OrderStatusEnum.MAPPED
                      ? 0
                      : line?.quantity,
                  orderId: line?.orderId,
                }}
                fromCart={true}
                minWidth={150}
                defaultMOQ={line?.product?.MOQ}
              />
            ) : (
              <FindAndMapProduct
                mappingData={{
                  id: line.id,
                  poFileId: poFileId,
                  distributorErpSku: line.product.sku.toString(),
                  distributorProductName: line.product.description,
                  pts: Number(line.unitPrice),
                  source: line.modeOfOrder,
                  currentStock: line.quantity,
                  mappingErrorMessage: line.errorMessage,
                }}
                fromCart={true}
                lines={pofileLines}
              />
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

  return (
    <>
      <MiniCart
        cartData={activePOOrder}
        cartsummary={cartSummary}
        getGroupedLineData={getGroupedData}
      />
      <ExtendedOrdersCart
        cartData={activePOOrder}
        cartsummary={cartSummary}
        getGroupedLineData={getGroupedData}
      />
      <ProductDetailsDrawer
        open={productDetailsModalOpen}
        closeDrawer={() => {
          setProductDetailsModalOpen(false);
          setActiveProductDetailsId(0);
        }}
        selectedId={activeProductDetailsId}
        showAddToCart={false}
      />
    </>
  );
};

export default OrdersCart;
