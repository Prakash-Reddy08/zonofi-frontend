import {
  ErrorVariants,
  LoadingSpinner,
  ThemeContext,
  colors,
  highlight,
} from '@zonofi/shared';
import React, { useContext, useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import ProductSearchCardGeneric from '../product-search-card-generic/product-search-card-generic';
import { SearchBarPopUp } from '@zonofi/commerce-design-system';
import {
  MappingData,
  MappingResponseRecord,
  POLineData,
  Product,
  ProductVariants,
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  showToast,
  useAppSelector,
  useGetCfaProductsListMutation,
  useGetProductsListMutation,
  useManualProductMappingMutation,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { Modal } from 'react-bootstrap';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import _ from 'lodash';
import './find-and-map-product.css';

/* eslint-disable-next-line */
export interface FindAndMapProductProps {
  onCancel?: () => void;
  mappingData: MappingData;
  onMappingSuccess?: (
    val: MappingResponseRecord,
    product: ProductVariants,
    activeMappingRowData: MappingData
  ) => void;
  fromCart?: boolean;
  mappedResponse?: MappingData[];
  lines?: POLineData[];
  isMapped?: boolean;
}

export const FindAndMapProduct: React.FC<FindAndMapProductProps> = ({
  onCancel,
  mappingData,
  onMappingSuccess,
  fromCart = false,
  mappedResponse,
  lines,
  isMapped,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [fetchProducts, productsResponse] = useGetProductsListMutation();
  const [fetchCfaProducts, cfaProductsResponse] =
    useGetCfaProductsListMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const cfaView = selectedPrincipal?.isCfa;
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [manualMapping, manualMappingResponse] =
    useManualProductMappingMutation();
  const [addToCart, addToCartResponse] = useUpdateActiveOrderItemMutation();
  const [selectedId, setSelectedId] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<ProductVariants>();

  const [open, setOpen] = useState(false);
  const ref = useRef(undefined) as any;
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });

  const openSearch = () => {
    if (ref && ref.current) {
      ref?.current?.measure(
        (
          _fx: number,
          _fy: number,
          w: number,
          h: number,
          px: number,
          py: number
        ) => {
          setPosition({ top: py + h - 40, left: px, width: w });
        }
      );
    }
    setOpen(true);
  };

  const onSubmitSearch = (searchedText: string) => {
    const fetchProductsFunc = cfaView ? fetchCfaProducts : fetchProducts;

    fetchProductsFunc({
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        customerId: selectedCustomer?.id || selectedPrincipal.inviteId,
        pageNo: 1,
        pageSize: 20,
      },
      body: {
        searchKey: searchedText,
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCfas: true,
        ...(cfaView ? { customerId: selectedCustomer?.id } : {}),
      },
      dispatchFilter: true,
    });
  };

  const mapProductManually = async (id: number) => {
    setSelectedId(id);
    const response = cfaView ? cfaProductsResponse : productsResponse;
    const currentSelectedProduct = response.data?.products.find(
      (products) => products.productVariants[0].id === id
    )?.productVariants[0];

    if (currentSelectedProduct) {
      await manualMapping({
        inviteId: selectedPrincipal.inviteId || selectedCustomer?.id,
        body: {
          workspaceId: selectedPrincipal.sellerId,
          POLines: [
            {
              POFileId: mappingData?.poFileId,
              POLineId: mappingData?.id,
              distributorErpSku: mappingData?.distributorErpSku,
              distributorProductName: mappingData?.distributorProductName,
              principleProductName: currentSelectedProduct?.name,
              productVariantId: currentSelectedProduct?.productVariantId,
              principalErpSku: currentSelectedProduct?.sku,
            },
          ],
        },
      });

      setSelectedProduct(currentSelectedProduct);
    }
    onCancel && onCancel();
  };

  useEffect(() => {
    if (fromCart && manualMappingResponse.isSuccess && selectedProduct) {
      let quantity = Math.max(
        manualMappingResponse.data?.records?.[0]?.unitQuantity || 0,
        selectedProduct?.minOrderQty || 0
      );

      quantity =
        Math.ceil(quantity / (selectedProduct?.packSize || 1)) *
        (selectedProduct?.packSize || 1);

      addToCart({
        sellerWorkspaceId: selectedPrincipal.sellerId,
        isDispatchPOFile: true,
        body: {
          customerId: selectedPrincipal?.inviteId || selectedCustomer?.id,
          sellerWorkspaceId: selectedPrincipal?.sellerId,
          source: mappingData?.source,
          poFileId: mappingData?.poFileId,
          lines: [
            {
              productVariantId: selectedProduct?.productVariantId,
              quantity,
              poFileLineId: mappingData?.id,
            },
          ],
        },
      });
    }
  }, [
    fromCart,
    mappingData,
    selectedPrincipal,
    selectedCustomer,
    selectedProduct,
    manualMappingResponse,
  ]);

  useEffect(() => {
    if (manualMappingResponse.isSuccess && !fromCart) {
      if (manualMappingResponse?.data?.statusCode === 200) {
        manualMappingResponse?.data?.records.forEach(
          (e: MappingResponseRecord) => {
            if (e.status === 'MAPPED') {
              setOpen(false);
              if (onMappingSuccess && selectedProduct) {
                onMappingSuccess(e, selectedProduct, mappingData);
              }
            } else {
              dispatch(
                showToast({
                  canDisplay: true,
                  message: `Not Mapped`,
                  responseStatus: 'WARNING',
                  type: ErrorVariants.WARNING,
                })
              );
            }
          }
        );
      }
    } else if (
      manualMappingResponse?.isError &&
      (manualMappingResponse?.error as any)?.status
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `Not Mapped: Status Code: ${
            (manualMappingResponse?.error as any)?.status
          }`,
          responseStatus: 'FAILED',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [manualMappingResponse, addToCartResponse, selectedProduct]);

  return (
    <>
      <View ref={ref} style={styles.container}>
        {manualMappingResponse.isLoading && addToCartResponse.isLoading ? (
          <LoadingSpinner size={'small'} />
        ) : (
          <>
            <TouchableOpacity
              onPress={() => {
                openSearch();
              }}
              style={styles.flexRow}
            >
              <Text
                style={{
                  color: colors.steelBlue.color,
                  ...theme.fontConfig.medium,
                  textAlign: 'right',
                }}
                nativeID={'find-product-text'}
              >
                {isMapped ? 'Re-Map' : 'Find Product'}
              </Text>
              <Icon
                type="font-awesome5"
                name="arrow-circle-right"
                size={12}
                style={{
                  marginLeft: 6,
                }}
                color={colors.steelBlue.color}
              />
            </TouchableOpacity>
            {mappingData?.mappingErrorMessage &&
            !_.isEmpty(mappingData?.mappingErrorMessage) &&
            !isMapped ? (
              <Text
                style={{
                  color: theme.status.danger,
                  ...theme.fontConfig.bold,
                  textAlign: 'right',
                }}
                numberOfLines={2}
                nativeID={'find-product-error-text'}
              >
                {mappingData?.mappingErrorMessage}
              </Text>
            ) : null}
          </>
        )}
      </View>
      <Modal
        show={open}
        onHide={() => setOpen(false)}
        fullscreen
        centered
        style={{
          position: 'fixed',
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 99,
        }}
      >
        <View
          style={[
            styles.searchProductCard,
            {
              backgroundColor: theme.dropDown.background,
              position: 'absolute',
              top: position.top + 30,
              left: position.left + position.width - wp(35),
              zIndex: 99,
            },
          ]}
        >
          <View style={styles.searchProductCardHeader}>
            <SearchBarPopUp
              data={
                cfaView
                  ? cfaProductsResponse?.data?.products
                  : productsResponse?.data?.products
              }
              onSearchSubmit={(value) => onSubmitSearch(value)}
              handleKeyEnter={(value) => onSubmitSearch(value)}
              onClickCancel={() => {
                onCancel && onCancel();
                setOpen(false);
              }}
              renderSearchCard={(item: Product, search) => {
                let buttonText = 'Map Product';
                let buttonOnClick = mapProductManually;
                let buttonTextStyle = {
                  color: colors.steelBlue.color,
                  fontSize: 13,
                  ...theme.fontConfig.medium,
                };
                let buttonLogo = (
                  <Icon
                    type="font-awesome5"
                    name="arrow-circle-right"
                    size={14}
                    style={{
                      marginLeft: 6,
                    }}
                    color={colors.steelBlue.color}
                    nativeID="product-search-card-btn-icon"
                  />
                );
                if (fromCart) {
                  lines?.forEach((line) => {
                    if (item?.productVariants[0]?.sku === line?.product?.sku) {
                      buttonText = 'Product already added';
                      buttonOnClick = async () => {};
                      buttonTextStyle = {
                        color: theme.status.success,
                        fontSize: 13,
                        ...theme.fontConfig.boldItalic,
                      };
                      buttonLogo = <></>;
                      return;
                    }
                  });
                } else {
                  mappedResponse?.forEach((mappedItem) => {
                    if (
                      item?.productVariants[0]?.sku ===
                        mappedItem?.principalErpSku &&
                      mappedItem?.isMapped
                    ) {
                      buttonText = 'Already Mapped';
                      buttonOnClick = async () => {};
                      buttonTextStyle = {
                        color: theme.status.success,
                        fontSize: 13,
                        ...theme.fontConfig.boldItalic,
                      };
                      buttonLogo = (
                        <Icon
                          type="antdesign"
                          name="checkcircle"
                          size={14}
                          style={styles.mappedIcon}
                          nativeID="product-search-card-btn-icon"
                        />
                      );
                      return;
                    }
                  });
                }
                return (
                  <ProductSearchCardGeneric
                    id={item?.productVariants[0]?.id}
                    name={highlight(item?.productVariants[0]?.name, search)}
                    sku={highlight(item?.productVariants[0]?.sku, search)}
                    pts={(item?.productVariants[0]?.price / 100 ?? 0)?.toFixed(
                      2
                    )}
                    currentStock={item?.productVariants[0]?.stock}
                    moq={item?.productVariants[0]?.minOrderQty}
                    collections={[
                      ...(item?.productVariants[0]?.promotions ?? []),
                      ...(item?.productVariants[0]?.collections ?? []),
                    ]}
                    buttonOnClick={buttonOnClick}
                    buttonText={buttonText}
                    buttonTextStyle={buttonTextStyle}
                    buttonStyle={{
                      // @ts-ignore
                      cursor: 'pointer',
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginRight: 6,
                    }}
                    buttonLogo={buttonLogo}
                    isLoading={manualMappingResponse.isLoading}
                    selectedId={selectedId}
                    buttonTextId={'product-search-card-btn-text'}
                  />
                );
              }}
            />
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-end',
  },
  searchProductCard: {
    position: 'absolute',
    top: 20,
    right: 2,
    width: wp(35),
    border: '1px solid #C9CCD680',
    borderRadius: 4,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    // zIndex: 99999,
  },
  searchProductCardHeader: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  mappedIcon: {
    color: '#6BBE4D',
    marginLeft: 6,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default FindAndMapProduct;
