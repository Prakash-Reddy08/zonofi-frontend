import React, { useContext, useEffect, useState } from 'react';
import MiniCart from '../mini-cart/mini-cart';
import ExtendedOrdersCart from '../extended-orders-cart/extended-orders-cart';
import {
  dispatch,
  getDeletePOFileId,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  showToast,
  updateDeletePOFileId,
  useAppSelector,
  useDeletePoFileMutation,
  useLazyListCartQuery,
  POLineData,
  useLazyGetSchemeQuery,
  CartPOFileDisplayData,
} from '@zonofi/seller-rtk-store';
import {
  CustomPopUp,
  ErrorVariants,
  OfferTooltip,
  Tag,
  ThemeContext,
  colors,
  getFormattedAmount,
  hash,
  titleTruncate,
} from '@zonofi/shared';
import _ from 'lodash';
import { AddToCart } from '@zonofi/seller-design-system';
import FindAndMapProduct from '../find-and-map-product/find-and-map-product';
import ProductDetailsDrawer from '../product-details-drawer/product-details-drawer';
import { SVGS } from '@zonofi/commerce-design-system';
import { Image } from 'react-native';

/* eslint-disable-next-line */
export interface OrdersCartProps {}

export const OrdersCart: React.FC<OrdersCartProps> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetch, response] = useLazyListCartQuery();
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [fetchDeletePO, responseDeletePO] = useDeletePoFileMutation();
  const deletePOFileId = useAppSelector(getDeletePOFileId);
  const [getScheme, schemeResponse] = useLazyGetSchemeQuery();

  const [selectedTab, setSelectedTab] = useState(0);
  const [productDetailsModalOpen, setProductDetailsModalOpen] = useState(false);
  const [activeProductDetailsId, setActiveProductDetailsId] = useState(0);

  const getCustomerId = () => {
    let customerId = null;
    if (selectedPrincipal.isCfa && selectedCustomer?.id) {
      customerId = selectedCustomer.id;
    } else if (!selectedPrincipal.isCfa) {
      customerId = selectedPrincipal.inviteId;
    }

    return customerId;
  };

  const createFetchBody = (customerId: string) => ({
    customerId,
    includeActiveOrders: true,
    includeSummary: true,
  });

  const getCartList = () => {
    const customerId = getCustomerId();
    if (customerId !== null) {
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
    if (deletePOFileId && !_.isNull(customerId)) {
      fetchDeletePO({
        workspaceId: selectedPrincipal.sellerId,
        poFileId: deletePOFileId,
        customerId: customerId,
      });
    }
  }, [deletePOFileId]);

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

    dispatch(updateDeletePOFileId(null));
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

  const fetchScheme = (id: number) => {
    if (id !== 0) {
      getScheme({
        principalWorkspaceId: selectedPrincipal.sellerId,
        id: id,
      });
    }
  };

  const getRowCellDataMap = (
    line: POLineData,
    cartType: 'unified' | 'mini',
    poFileId: string
  ) => {
    return {
      poFileLineId: line.id,
      importSource: line.modeOfOrder,
      productId: line.productVariantId || Number(line.product.sku),
      orderLineId: line.orderLineId,
      skuCode: {
        title: line.product.sku,
        image: null,
        isHyperLink: true,
        navigate: () =>
          handleNavigate(line.productVariantId || Number(line.product.sku)),
      },
      productTitle:
        cartType === 'mini' ? (
          <p
            style={{
              fontSize: 16,
              color: theme.text.primary,
              ...theme.fontConfig.bold,
              padding: 0,
              margin: 0,
              marginBottom: 3,
            }}
          >
            {_.isEmpty(line?.product?.description)
              ? '-'
              : line.product.description ?? '-'}
          </p>
        ) : (
          <div
            style={{
              justifyContent: 'space-between',
            }}
          >
            {line?.product?.description?.length < 20 ? (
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
                {_.isEmpty(line?.product?.description)
                  ? '-'
                  : line.product.description ?? '-'}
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
                      fontSize: 16,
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
            )}
            <div
              style={{
                flexDirection: 'row',
                display: 'flex',
              }}
            >
              {line.promotionId !== 0 && (
                <OfferTooltip
                  offerApplied={true}
                  promotionId={line.promotionId}
                  fetchScheme={fetchScheme}
                  offerAppliedImage={
                    <Image
                      source={{
                        uri: SVGS.DoubleTick,
                      }}
                    />
                  }
                  offerMissedImage={
                    <Image
                      source={{
                        uri: SVGS.Danger,
                      }}
                    />
                  }
                  offer={schemeResponse.data}
                  isLoading={schemeResponse.isFetching}
                />
              )}
            </div>
          </div>
        ),
      division: !_.isEmpty(line.divisionName) ? getTag(line.divisionName) : '-',
      pts: line?.unitPrice
        ? `${getFormattedAmount(Number(line?.unitPrice) / 100)}`
        : '-',
      tax: `${getFormattedAmount(
        (Number(line.linePriceWithTax) - Number(line.linePrice)) / 100
      )}`,
      savings:
        Number(line?.linePrice) - Number(line.discountedLinePrice) > 0
          ? `${getFormattedAmount(
              (Number(line?.linePrice) - Number(line.discountedLinePrice)) / 100
            )}`
          : '-',
      total: line?.proratedLinePriceWithTax
        ? `${getFormattedAmount(Number(line?.proratedLinePriceWithTax) / 100)}`
        : '-',
      moq: line?.product?.MOQ ?? 0,
      quantity: line.quantity,
      action:
        line.status === 'MAPPED' || line.status === 'ORDER_CREATED' ? (
          <AddToCart
            selectedOrder={{
              id: line.productVariantId || line.product.sku,
              orderLineId: line.orderLineId,
              poFileLineId: line.id,
              poFileId: poFileId,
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
            }}
            fromCart={true}
          />
        ),
    };
  };

  const getGroupedData = (
    lines: POLineData[],
    seg: string,
    cartType: 'unified' | 'mini',
    poFileId: string
  ) => {
    if (seg === 'CFA') {
      const temp = lines.reduce<{
        [key: string]: {
          id: string;
          name: string;
          subRows: CartPOFileDisplayData[];
        };
      }>((acc, x) => {
        const cfa = x.CFA;
        if (!acc[cfa]) {
          acc[cfa] = { id: x.CFAId, name: x.CFA, subRows: [] };
        }
        acc[cfa].subRows.push(getRowCellDataMap(x, cartType, poFileId));
        return acc;
      }, {});
      return Object.values(temp);
    }
    if (seg === 'DIV') {
      const temp = lines.reduce<{
        [key: string]: {
          id: string;
          name: string;
          subRows: CartPOFileDisplayData[];
        };
      }>((acc, x) => {
        const div = x.divisionName;
        if (!acc[div]) {
          acc[div] = { id: x.divisionId, name: x.divisionName, subRows: [] };
        }
        acc[div].subRows.push(getRowCellDataMap(x, cartType, poFileId));
        return acc;
      }, {});
      return Object.values(temp);
    }
    return [];
  };

  return (
    <>
      <MiniCart
        cartData={response.data?.files ?? []}
        cartsummary={response.data?.summary}
        getGroupedLineData={getGroupedData}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
      />
      <ExtendedOrdersCart
        cartData={response.data?.files ?? []}
        cartsummary={response.data?.summary}
        getGroupedLineData={getGroupedData}
        poFileId={response.data?.files.flatMap((x) => x.id)[0] ?? ''}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
      />
      <ProductDetailsDrawer
        open={productDetailsModalOpen}
        closeDrawer={() => {
          setProductDetailsModalOpen(false);
          setActiveProductDetailsId(0);
        }}
        selectedId={activeProductDetailsId}
      />
    </>
  );
};

export default OrdersCart;
