/* eslint-disable-next-line */
import { DrawerTab, SVGS, TabNavigator } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  ProductDetailsInputData,
  useAddDivisionsToProductMutation,
  useAppSelector,
  useGetProductsBySKUIdsMutation,
  useLazyGetDivisionsQuery,
  useLazyGetTaxCategoryQuery,
  usePostProductDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { colors, DropDownOptions, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import { StyleSheet, TouchableOpacity, View, Text, Modal } from 'react-native';
import Icon from 'react-native-easy-icon';
import ProductCfaList from '../product-cfa-list/product-cfa-list';
import ProductDetails from '../product-details/product-details';
import ProductOtherDetails from '../product-other-details/product-other-details';

export const emptyState = {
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
  division: [],
  cfa: [],
  collections: [],
};

export interface ProductDetailsDrawerProps {
  open: boolean;
  closeDrawer: () => void;
  editableView: boolean;
  selectedId: number;
  enableIcon: boolean;
  createProduct: boolean;
}

export const ProductDetailsDrawer: React.FC<ProductDetailsDrawerProps> = ({
  open,
  closeDrawer,
  editableView,
  selectedId,
  enableIcon,
  createProduct,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [productDetails, setProductDetails] =
    useState<ProductDetailsInputData>(emptyState);
  const [productData, setProductData] =
    useState<ProductDetailsInputData>(emptyState);
  const [isCreate, setIsCreate] = useState(false);
  const [postProduct, submitPostProduct] = usePostProductDetailsMutation();
  const [taxResponse, setTaxResponse] = useState<DropDownOptions[]>([]);
  const [fetchTaxCategories, tax] = useLazyGetTaxCategoryQuery();
  const [post, submitResponse] = useGetProductsBySKUIdsMutation();
  const [isValid, setIsValid] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [postDivisionsToProduct, addDivisionsToProductResponse] =
    useAddDivisionsToProductMutation();
  const [fetchDivisions] = useLazyGetDivisionsQuery();
  const [selectedDivisions, setSelectedDivisions] = useState<string[]>([]);
  const [initialDivisions, setInitialDivisions] = useState<DropDownOptions[]>(
    []
  );
  const [isHovered, setIsHovered] = useState(false);

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };
  useEffect(() => {
    fetchTaxCategories(selectedPrincipal?.sellerId ?? '');
  }, []);

  const getData = (id: number) => {
    if (id !== 0) {
      post({
        workspaceId: selectedPrincipal.sellerId,
        body: {
          productVariantIds: [id],
          includeDivisions: true,
          includeCollections: true,
          includeCFAs: true,
        },
      });
    } else {
      setProductDetails(emptyState);
    }
  };

  useEffect(() => {
    fetchDivisions({ workspaceId: selectedPrincipal.sellerId });
  }, []);

  useEffect(() => {
    if (submitPostProduct?.isSuccess && submitPostProduct?.data) {
      selectedDivisions?.length > 0 &&
        postDivisionsToProduct({
          body: {
            divisionIds: selectedDivisions,
            productVariantIds:
              submitPostProduct?.data?.product?.variants?.map((x) => x?.id) ??
              [],
          },
          workspaceId: selectedPrincipal.sellerId,
        });
    }
  }, [submitPostProduct?.isSuccess]);

  useEffect(() => {
    setIsValid(
      [productData?.title, productData?.sku]?.filter((x) => _.isEmpty(x))
        .length === 0 && productData?.taxCategory !== 0
    );
  }, [productData?.title, productData?.sku, productData?.taxCategory]);

  useEffect(() => {
    getData(selectedId);
  }, [selectedId, selectedPrincipal]);
  useEffect(() => {
    if (
      submitResponse?.data &&
      submitResponse?.data[0] &&
      submitResponse?.data[0]?.productVariants &&
      submitResponse?.data[0]?.productVariants[0]
    ) {
      const data = submitResponse?.data[0]?.productVariants[0];
      setProductDetails({
        title: data?.name ?? '-',
        shortTitle: data?.shortName ?? '-',
        description: data?.shortDescription ?? '-',
        sku: data?.sku ?? '-',
        upc: data?.ean ?? '-',
        hsn: data?.hsnCode ?? '-',
        price: (data?.price / 100).toFixed(2) ?? '-',
        // msrp: 0,
        sortOrder: data?.sortOrder ?? 0,
        minOrderQty: data?.minOrderQty ?? 0,
        maxOrderQty: data?.maxOrderQty ?? 0,
        qtyMultiplier: data?.qtyMultiplier ?? 0,
        warranty: data?.warrentyInformation ?? '-',
        condition: data?.condition ?? '-',
        baseUom: data?.baseUom ?? '-',
        packSize: data?.packSize ?? 0,
        grossWeight: data?.grossWeight ?? 0,
        netWeight: data?.netWeight ?? 0,
        volume: data?.volume ?? 0,
        taxCategory: data?.taxCategory?.id ?? 0,
        taxCategoryName: data?.taxCategory?.name ?? '-',
        facets: data?.facets ?? [],
        division: data?.division ?? [],
        collections: data?.collections ?? [],
        cfa: data?.cfa ?? [],
      });
      setProductData({
        title: data?.name ?? '-',
        shortTitle: data?.shortName ?? '-',
        description: data?.shortDescription ?? '-',
        sku: data?.sku ?? '-',
        upc: data?.ean ?? '-',
        hsn: data?.hsnCode ?? '-',
        price: (data?.price / 100).toFixed(2) ?? '-',
        // msrp: 0,
        sortOrder: data?.sortOrder ?? 0,
        minOrderQty: data?.minOrderQty ?? 0,
        maxOrderQty: data?.maxOrderQty ?? 0,
        qtyMultiplier: data?.qtyMultiplier ?? 0,
        warranty: data?.warrentyInformation ?? '-',
        condition: data?.condition ?? '-',
        baseUom: data?.baseUom ?? '-',
        packSize: data?.packSize ?? 0,
        grossWeight: data?.grossWeight ?? 0,
        netWeight: data?.netWeight ?? 0,
        volume: data?.volume ?? 0,
        taxCategoryName: data?.taxCategory?.name ?? '-',
        taxCategory: data?.taxCategory?.id ?? 0,
        facets: data?.facets ?? [],
      });
      if (data?.division) {
        const division = data?.division ?? [];
        const ids = division?.map((x) => x.id);
        setSelectedDivisions(ids);
        setInitialDivisions(
          division?.map((x) => {
            return { mainText: x.name, id: x.id };
          })
        );
      }
      setIsCreate(false);
    } else {
      setProductData(emptyState);
      setIsCreate(true);
    }
  }, [submitResponse?.data]);
  const taxCategory = () => {
    if (tax && tax?.data) {
      setTaxResponse(
        tax?.data?.taxCategory?.map((item) => {
          return {
            mainText: item?.name ?? '',
            id: item?.id.toString() ?? '',
          };
        })
      );
    }
  };
  useEffect(() => {
    if (tax.isSuccess && tax.data) taxCategory();
  }, [tax]);

  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          icon={
            focus ? <img src={SVGS.DetailsGreen} /> : <img src={SVGS.Details} />
          }
        />
      ),
      tabView: (
        <View style={{ marginTop: '2%' }}>
          <ProductDetails
            productDetails={productDetails}
            enableIcon={enableIcon}
          />
        </View>
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Other Info"
          icon={
            focus ? (
              <img src={SVGS.OtherInfoGreen} />
            ) : (
              <img src={SVGS.OtherInfo} />
            )
          }
        />
      ),
      tabView: (
        <View style={{ marginTop: '2%' }}>
          <ProductOtherDetails
            productDetails={productDetails}
            enableIcon={enableIcon}
          />
        </View>
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="CFAs"
          icon={
            focus ? (
              <Icon
                name="inbox"
                type="antdesign"
                color={colors.mediumAquamarine.color}
                size={24}
              />
            ) : (
              <Icon
                name="inbox"
                type="antdesign"
                color={theme.text.primary}
                size={24}
              />
            )
          }
        />
      ),
      tabView: (
        <View style={{ marginHorizontal: '3%' }}>
          <ProductCfaList
            data={
              productDetails && productDetails?.cfa ? productDetails?.cfa : []
            }
            isLoading={false}
          />
        </View>
      ),
    },
  ];
  console.log(open, selectedId, 'open');
  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={() => {
          closeDrawer();
          setProductData(emptyState);
        }}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '35%',
          zIndex: 999999,
        }}
        overlayOpacity={0.9}
      >
        <View style={[styles.flex, { backgroundColor: theme.drawer.header }]}>
          {/* {editableView ? (
            <CreateProductHeader
              enable={enableIcon}
              create={isCreate}
              createProduct={productCreation}
              setProductData={setProductData}
              setFacetEdit={setFacetEdit}
              isValid={isValid}
            />
          ) : (
            <ProductDetailsHeader
              closeDrawer={closeDrawer}
              setFacetEdit={setFacetEdit}
              setSelectedFacetName={setSelectedFacetName}
            />
          )}
          <Divider style={styles.divider} /> */}
          {!enableIcon ? (
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: '3%',
              }}
            >
              {/* <View style={styles.productName}> */}
              <Text
                style={[
                  // styles.regular,
                  {
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.bold.fontFamily,
                    fontSize: 22,
                  },
                ]}
              >
                {`${productDetails?.sku} - SKU Code`}
              </Text>
              {/* <Icon
                type={'antdesign'}
                name={'closecircle'}
                color={'#D5DBE8'}
                size={32}
              /> */}
              {isHovered ? (
                <img src={SVGS.Default} onMouseLeave={handlePressOut} />
              ) : (
                <img src={SVGS.Default} onMouseEnter={handlePressIn} />
              )}
              {/* </View> */}
            </View>
          ) : (
            <>
              {!editableView ? (
                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    padding: '3%',
                  }}
                >
                  {/* <View style={styles.productName}> */}
                  <Text
                    style={[
                      // styles.regular,
                      {
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.bold.fontFamily,
                        fontSize: 22,
                      },
                    ]}
                  >
                    {`${productDetails?.sku} - SKU Code`}
                  </Text>
                  {isHovered ? (
                    <img src={SVGS.Default} onMouseLeave={handlePressOut} />
                  ) : (
                    <img src={SVGS.Default} onMouseEnter={handlePressIn} />
                  )}
                  {/* <Icon
                    type={'antdesign'}
                    name={'closecircle'}
                    color={'#D5DBE8'}
                    size={32}
                  /> */}
                  {/* </View> */}
                </View>
              ) : (
                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    padding: '3%',
                  }}
                >
                  {/* <View style={styles.productName}> */}
                  <Text
                    style={[
                      // styles.regular,
                      {
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.bold.fontFamily,
                        fontSize: 22,
                      },
                    ]}
                  >
                    {`${productDetails?.sku} - SKU Code`}
                  </Text>
                  {isHovered ? (
                    <img src={SVGS.Default} onMouseLeave={handlePressOut} />
                  ) : (
                    <img src={SVGS.Default} onMouseEnter={handlePressIn} />
                  )}
                  {/* <Icon
                    type={'antdesign'}
                    name={'closecircle'}
                    color={'#D5DBE8'}
                    size={32}
                  /> */}
                  {/* </View> */}
                </View>
              )}
            </>
          )}
        </View>
        <View
          style={[
            styles.container,
            { backgroundColor: theme.drawer.background },
          ]}
        >
          <TabNavigator TabList={enableIcon ? tabs : tabs.slice(0, 2)} />
        </View>
      </Drawer>
    </Modal>
  );
};

const styles = StyleSheet.create({
  text: {
    // ...fontConfig.default.regular,
    fontSize: 13,
    color: colors.manatee.color,
    lineHeight: 18,
  },
  container: {
    height: '78%',
    width: '100%',
    // marginLeft: '2.5%',
    // marginTop: '2%',
  },
  drawer: {
    width: '35%',
    // backgroundColor: colors.darkGunmetal.color,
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
    // ...fontConfig.default.regular,
    // color: colors.white.color,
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
    // borderType: 'solid',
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
    // color: colors.white.color,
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
    // ...fontConfig.default.regular,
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
