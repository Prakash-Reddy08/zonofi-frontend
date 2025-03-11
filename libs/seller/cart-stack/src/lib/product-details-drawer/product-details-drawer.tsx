import { CART_SVGS } from '../assets';
import {
  getActivePOOrderLines,
  getPrincipalWorkspaceDetails,
  POLineData,
  ProductDetailsInputData,
  useAppSelector,
  useGetProductsListMutation,
  useUpdateActiveOrderItemMutation,
  useUpdateProductLockByCfaMutation,
  getWorkspaceId,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  colors,
  LoadingSpinner,
  ThemeContext,
  TabNavigator,
  DrawerTab,
  Environment,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import Drawer from 'react-modern-drawer';
import { View, Text, Modal } from 'react-native';
import ProductCfaList from '../product-cfa-list/product-cfa-list';
import ProductDetails from '../product-details/product-details';
import ProductOtherDetails from '../product-other-details/product-other-details';
import { AddToCart } from '@zonofi/seller-design-system';
import moment from 'moment';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getConfigValue } from '@zonofi/common';

const emptyState = {
  title: '',
  shortTitle: '',
  description: '',
  sku: '',
  upc: '',
  hsn: '',
  price: '',
  msrp: 0,
  sortOrder: 0,
  minOrderQty: 0,
  maxOrderQty: 0,
  qtyMultiplier: 0,
  warranty: '',
  condition: '',
  baseUom: '',
  packSize: 0,
  grossWeight: 0,
  netWeight: 0,
  volume: 0,
  taxCategory: 0,
  facets: [],
  taxCategoryName: '',
  categoryName: '',
  categoryCode: '',
  division: [],
  cfa: [],
  collections: [],
  categories: [],
  MRP: '',
  packingInfo: '',
  isActiveForOrder: true,
};

export interface ProductDetailsDrawerProps {
  open: boolean;
  closeDrawer: () => void;
  selectedId?: number;
  includeSku?: boolean;
  showAddToCart?: boolean;
  selectedSku?: string;
  fetchProducts?: () => void;
}

export const ProductDetailsDrawer: React.FC<ProductDetailsDrawerProps> = ({
  open,
  closeDrawer,
  selectedId,
  includeSku = false,
  showAddToCart = true,
  selectedSku,
  fetchProducts,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [productDetails, setProductDetails] =
    useState<ProductDetailsInputData>(emptyState);
  const [post, submitResponse] = useGetProductsListMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const salesView = selectedPrincipal?.type === 'S';
  const cfaView = selectedPrincipal.isCfa;
  const enableIcon = salesView || cfaView;
  const [isHovered, setIsHovered] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);
  const [addToCart, addToCartResponse] = useUpdateActiveOrderItemMutation();
  const [updateProductLock, productLockResponse] =
    useUpdateProductLockByCfaMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isActiveOrder, setIsActiveOrder] = useState(true);
  const loggedInUserType = useGetLoggedInUserType();

  useEffect(() => {
    if (productLockResponse?.isSuccess) {
      setIsActiveOrder(!isActiveOrder);
      setTimeout(() => {
        fetchProducts && fetchProducts();
      }, 1000);
    }
  }, [productLockResponse]);
  const locationId = productDetails?.cfa ? productDetails?.cfa[0]?.cfaId : '';

  useEffect(() => {
    const isActiveForOrder = productDetails?.isActiveForOrderCfaIds
      ? productDetails.isActiveForOrderCfaIds?.includes(locationId)
      : true;
    setIsActiveOrder(isActiveForOrder);
  }, [productDetails]);

  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const orderLines = useAppSelector(getActivePOOrderLines);

  const productInACart = useMemo(
    () =>
      orderLines?.find(
        (x: POLineData) =>
          submitResponse?.data?.products &&
          x?.productVariantId ===
            submitResponse?.data?.products[0]?.productVariants[0]?.id
      )?.quantity || 0,

    [orderLines, submitResponse]
  );

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  const getData = (id: number | string) => {
    console.log(id, 'order ka id');
    if (id !== 0) {
      if (includeSku) {
        post({
          workspaceId: selectedPrincipal.sellerId,
          body: {
            includeFacets: true,
            includeDivisions: true,
            includeCfas: true,
            skuCode: String(id),
          },
          params: {
            pageNo: 1,
            pageSize: 10,
            customerId: selectedPrincipal?.inviteId,
          },
        });
      } else {
        post({
          workspaceId: selectedPrincipal.sellerId,
          body: {
            includeFacets: true,
            includeDivisions: true,
            includeCfas: true,
            productVariantId: Number(id),
          },
          params: {
            pageNo: 1,
            pageSize: 10,
            customerId: selectedPrincipal?.inviteId,
          },
        });
      }
    } else {
      setProductDetails(emptyState);
    }
  };

  useEffect(() => {
    selectedId && getData(selectedId);
    selectedSku && getData(selectedSku);
  }, [selectedId, selectedSku, selectedPrincipal, open]);
  useEffect(() => {
    if (
      submitResponse?.data?.products &&
      submitResponse?.data?.products[0] &&
      submitResponse?.data?.products[0]?.productVariants &&
      submitResponse?.data?.products[0]?.productVariants[0]
    ) {
      const data = submitResponse?.data?.products[0]?.productVariants[0];
      setProductDetails({
        title: data?.name !== '' ? data?.name : '-',
        shortTitle: data?.shortName !== '' ? data?.shortName : '-',
        description:
          data?.shortDescription !== '' ? data?.shortDescription : '-',
        sku: data?.sku !== '' ? data?.sku : '-',
        hsn: data?.hsnCode !== '' ? data?.hsnCode : '-',
        price: (data?.price / 100).toFixed(2) ?? '-',
        // msrp: 0,
        sortOrder: data?.sortOrder ?? 0,
        minOrderQty: data?.minOrderQty ?? 0,
        maxOrderQty: data?.maxOrderQty ?? 0,
        qtyMultiplier: data?.qtyMultiplier ?? 0,
        categoryName: data?.categoryName ?? '',
        categoryCode: data?.categoryCode ?? '',
        categories: data?.categories ?? [],
        warranty:
          data?.warrentyInformation !== ''
            ? data?.warrentyInformation
            : data?.expiryDate
            ? moment(data.expiryDate).format('DD MMM YYYY')
            : '-',
        condition: data?.condition !== '' ? data?.condition : '-',
        baseUom: data?.baseUom !== '' ? data?.baseUom : '-',
        packSize: data?.packSize ?? 0,
        grossWeight: data?.grossWeight ?? 0,
        netWeight: data?.netWeight ?? 0,
        volume: data?.volume ?? 0,
        taxCategory: data?.taxCategory?.id ?? 0,
        taxCategoryName: data?.taxCategory?.name ?? '-',
        facets: data?.facets ?? [],
        division: data?.division?.length !== 0 ? data?.division : [],
        collections: data?.collections ?? [],
        cfa: data?.cfas ?? [],
        MRP: (data?.MRP / 100).toFixed(2) ?? '-',
        packingInfo: data?.packingInfo ?? '-',
        upc: data?.upcCode !== '' ? data?.upcCode : '-',
        PTR: data?.PTR ?? 0,
        stock: data?.stock,
        ZINS: data?.ZINS,
        minRemShelfLife: data?.minRemShelfLife ?? 0,
        isActiveForOrderCfaIds: data?.isActiveForOrderCfaIds ?? undefined,
      });
    }
  }, [submitResponse?.data?.products]);

  const onSubmit = () => {
    if (submitResponse?.data?.products) {
      addToCart({
        sellerWorkspaceId: selectedPrincipal.sellerId,
        body: {
          sellerWorkspaceId: selectedPrincipal.sellerId,
          customerId: selectedPrincipal.inviteId,
          lines: [
            {
              productVariantId:
                submitResponse.data.products[0].productVariants[0].id,
              quantity:
                submitResponse.data.products[0].productVariants[0].minOrderQty,
            },
          ],
        },
      });
    }
  };

  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          icon={
            focus ? (
              isPharmConnect ? (
                <img src={CART_SVGS.DetailsGreen} />
              ) : (
                <img src={CART_SVGS.DetailsBlue} />
              )
            ) : (
              <img src={CART_SVGS.Details} />
            )
          }
        />
      ),
      tabView: (
        <ProductDetails
          productDetails={productDetails}
          enableIcon={enableIcon}
          isActiveForOrder={isActiveOrder}
          lockProduct={() => {
            selectedId &&
              updateProductLock({
                workspaceId: workspaceId,
                body: {
                  cfaId: productDetails?.cfa
                    ? productDetails?.cfa[0]?.cfaId
                    : '',
                  productVariantId: selectedId?.toString(),
                  isActiveForOrder: !isActiveOrder,
                },
              });
          }}
        />
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Other Info"
          icon={
            focus ? (
              isPharmConnect ? (
                <img src={CART_SVGS.OtherInfoGreen} alt="" />
              ) : (
                <img src={CART_SVGS.OtherInfoBlue} alt="" />
              )
            ) : (
              <img src={CART_SVGS.OtherInfo} alt="" />
            )
          }
        />
      ),
      tabView: (
        <ProductOtherDetails
          productDetails={productDetails}
          enableIcon={enableIcon}
        />
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="CFAs"
          icon={
            focus ? (
              isPharmConnect ? (
                <img src={CART_SVGS.CFAGreen} />
              ) : (
                <img src={CART_SVGS.CFAblue} />
              )
            ) : (
              <img src={CART_SVGS.CFA} />
            )
          }
        />
      ),
      tabView: (
        <ProductCfaList
          data={
            productDetails && productDetails?.cfa ? productDetails?.cfa : []
          }
          division={productDetails?.division ?? []}
          isLoading={false}
          type={'Product'}
        />
      ),
    },
  ];
  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={closeDrawer}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '35%',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        }}
        overlayOpacity={0.2}
      >
        {submitResponse?.isLoading ? (
          <View
            // @ts-ignore
            style={{ height: '100vh' }}
          >
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <>
            <View
              style={[
                {
                  backgroundColor: theme.drawer.header,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  padding: 20,
                },
              ]}
            >
              <Text
                style={[
                  {
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    fontSize: 20,
                  },
                ]}
              >
                {`${productDetails?.sku} - SKU Code`}
              </Text>
              {isHovered ? (
                <img
                  src={CART_SVGS.HoverActive}
                  onMouseLeave={handlePressOut}
                  onClick={() => closeDrawer()}
                  style={{ cursor: 'pointer' }}
                  alt=""
                />
              ) : (
                <img
                  src={CART_SVGS.Default}
                  onMouseEnter={handlePressIn}
                  onClick={() => closeDrawer()}
                  style={{ cursor: 'pointer' }}
                  alt=""
                />
              )}
            </View>
            <TabNavigator
              TabList={salesView ? tabs : tabs.slice(0, 2)}
              setSelectedTab={setSelectedTab}
            />
            {loggedInUserType === 'distributor' &&
              showAddToCart &&
              submitResponse.data &&
              selectedTab !== 2 &&
              (productInACart === 0 ? (
                <View
                  style={{
                    paddingHorizontal: 20,
                    shadowColor: '#000000',
                    shadowOffset: { height: -6, width: 0 },
                    shadowOpacity: 0.1,
                    shadowRadius: 6,
                  }}
                >
                  <Button
                    onPress={onSubmit}
                    variant="gradient"
                    text={'Add to Cart'}
                    gradientColors={Object.values(theme.gradientFilter)}
                    outerStyle={{ marginVertical: 8 }}
                    style={{
                      paddingVertical: 16,
                      paddingHorizontal: 40,
                      borderRadius: 6,
                    }}
                    textStyle={[
                      {
                        fontSize: 16,
                        textAlign: 'center',
                        color: colors.white.color,
                      },
                      theme.fontConfig.bold,
                    ]}
                    isLoading={addToCartResponse.isLoading}
                  />
                </View>
              ) : (
                <View
                  style={{
                    paddingBottom: 10,
                    paddingHorizontal: 20,
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    shadowColor: '#000000',
                    shadowOffset: { height: -6, width: 0 },
                    shadowOpacity: 0.1,
                    shadowRadius: 6,
                    borderTopWidth: 1,
                    borderStyle: 'solid',
                    borderColor: theme.enableEdit
                      ? 'rgb(41, 41, 51)'
                      : '#C9CCD680',
                  }}
                >
                  <Text
                    style={{
                      ...theme.fontConfig.semiBold,
                      fontSize: 16,
                      color: theme.text.primary,
                    }}
                  >
                    Product added to cart
                  </Text>
                  <View style={{ marginRight: 20 }}>
                    <AddToCart
                      selectedOrder={
                        submitResponse?.data?.products?.[0]
                          ?.productVariants?.[0]
                      }
                      defaultMOQ={
                        submitResponse?.data?.products?.[0]
                          ?.productVariants?.[0]?.minOrderQty ??
                        submitResponse?.data?.products?.[0]
                          ?.productVariants?.[0]?.promotions?.[0]?.minQtyASC
                      }
                    />
                  </View>
                </View>
              ))}
          </>
        )}
      </Drawer>
    </Modal>
  );
};

const styles = EStyleSheet.create({
  text: {
    fontSize: 13,
    color: colors.manatee.color,
    lineHeight: 18,
  },
  container: {
    width: '100%',
  },
  drawer: {
    width: '35%',
    zIndex: 999999,
    paddingHorizontal: '3%',
  },
  productName: {
    marginLeft: '6.5%',
    marginRight: '5%',
    marginBottom: '3%',
    marginTop: '1.5%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  regular: {
    fontSize: 20,
  },
  divider: {
    height: 2,
    backgroundColor: colors.manatee.opacity20,
    marginHorizontal: '3.5%',
  },
  rowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '31vw',
  },
  flex: { flex: 2 },
  span2: {
    borderLeftWidth: 1,
    borderColor: colors.white.color,
    color: colors.white.color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
  },
  toggleStyle: {
    borderRadius: 3,
    backgroundColor: '#2D2F39',
    height: 19,
    width: 24,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowStyle2: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 20,
  },
  borderStyle: {
    borderRadius: 8,
    width: '15vw',
    height: 'auto',
    minHeight: 50,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 6,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#34353E',
    paddingLeft: '3%',
  },
  borderStyle2: {
    borderRadius: 8,
    minWidth: '15vw',
    minHeight: 50,
    height: 'auto',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 6,
    flexWrap: 'wrap',
    borderWidth: 1,
    borderColor: '#34353E',
    paddingLeft: '3%',
  },
  text2: {
    color: colors.white.color,
    fontSize: 18,
  },
  facetValue: {
    width: 'auto',
    maxWidth: '100%',
    height: 19,
    borderRadius: 3,
    backgroundColor: colors.tealBlue.color,
    marginRight: 8,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  span1: {
    color: colors.white.color,
    fontSize: 13,
  },
  white: { color: colors.white.color },
  margin: { marginTop: '3%', marginLeft: '1%' },
  dropDown: { marginTop: '1%', width: '15vw' },
  icon: {
    height: 24,
    width: 24,
    borderRadius: 12,
    backgroundColor: '#9295A51A',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  subContainer: { justifyContent: 'space-between', marginLeft: 10 },
});
export default ProductDetailsDrawer;
