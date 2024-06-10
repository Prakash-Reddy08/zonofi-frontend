import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  Button,
  LoadingSpinner,
  Strings,
  ThemeContext,
  colors,
  highlight,
  Modal as CustomModal,
  SHARED_SVGS,
  HoverToolTip,
  OrderStatusEnum,
} from '@zonofi/shared';
import { Modal } from 'react-bootstrap';
import {
  FlatList,
  Image,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import { StyleSheet } from 'react-native';
import { TextInput } from 'react-native';
import { useLocation, useSearchParams } from 'react-router-dom';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  EditLineData,
  Product,
  ProductVariants,
  SuggestedProducts,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetCfaProductsListMutation,
  useGetLoggedInUserType,
  useManualProductMappingMutation,
  useSuggestedMappingProductsMutation,
} from '@zonofi/seller-rtk-store';
import ProductSearchCardGeneric from '../product-search-card-generic/product-search-card-generic';
import Icon from 'react-native-easy-icon';
import { isEmpty } from 'lodash';
import { AddToCart } from '@zonofi/seller-design-system';
import _ from 'lodash';

interface ReplaceProductProps {
  currentLineData: EditLineData;
  parentListData: EditLineData[];
  isMapped?: boolean;
  poFileId: string;
  updateEditableData: (
    actionType: string,
    productVariantId: number | undefined,
    updatedLineData?: EditLineData,
    poFileLineId?: string
  ) => void;
  isDraft?: boolean;
  fromPODetails?: boolean;
  modeOfOrder?: string;
  openDropdown?: boolean;
  onCloseDropdown?: () => any;
}

const boxHeight = 350;

export const ReplaceProduct: React.FC<ReplaceProductProps> = ({
  currentLineData,
  parentListData,
  poFileId,
  updateEditableData,
  isMapped = true,
  fromPODetails = false,
  isDraft = false,
  modeOfOrder,
  openDropdown,
  onCloseDropdown,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const ref = useRef(undefined) as any;
  const inputRef = useRef(null) as any;
  const location = useLocation();

  const [searchParams] = useSearchParams();
  const customerId = searchParams.get('customerId')
    ? searchParams.get('customerId')
    : location.state?.customerId;

  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [searchedValue, setSearchedValue] = useState('');
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [selectedId, setSelectedId] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<ProductVariants>();
  const [selectedSuggestedProduct, setSelectedSuggestedProduct] =
    useState<SuggestedProducts>();
  const [hoveredItem, setHoveredItem] = useState(-1);
  const [showWarningModal, setShowWarningModal] = useState(false);

  const [fetchSuggestedProducts, suggestedProductsResponse] =
    useSuggestedMappingProductsMutation();
  const [fetchProducts, productsResponse] = useGetCfaProductsListMutation();
  const [manualMapping, manualMappingResponse] =
    useManualProductMappingMutation();
  const [manualMappingSuggested, manualMappingSuggestedResponse] =
    useManualProductMappingMutation();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const loggedInUserType = useGetLoggedInUserType();
  const roundUpToNearestMOQ = (oldQty: number, newMOQ: number) => {
    newMOQ = Math.max(1, Math.floor(newMOQ));
    oldQty = Math.max(0, Math.floor(oldQty));
    const roundedQty = Math.ceil(oldQty / newMOQ) * newMOQ;
    return Math.max(roundedQty, oldQty);
  };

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
          const imageBottom = py + 30;
          const isVisible = imageBottom + boxHeight < window.innerHeight;
          setIsVisible(isVisible);
          setPosition({ top: py, left: px });
        }
      );
    }
    setOpen(true);
  };

  const mapProductManually = (id: number) => {
    setSelectedId(id);
    const currentSelectedProduct = productsResponse.data?.products.find(
      (products) => products.productVariants[0].id === id
    )?.productVariants[0];

    if (currentSelectedProduct && customerId) {
      if (isMapped && !fromPODetails) {
        manualMapping({
          inviteId: customerId,
          body: {
            workspaceId: selectedPrincipal.sellerId,
            POLines: [
              {
                POFileId: poFileId,
                POLineId: currentLineData?.poFileLineId,
                principleProductName: currentSelectedProduct?.name,
                productVariantId: currentSelectedProduct?.productVariantId,
                principalErpSku: currentSelectedProduct?.sku,
                isOrderSubmitted: true,
              },
            ],
          },
        });
      } else {
        let disc = 0;
        if (selectedProduct?.promotions) {
          disc = selectedProduct?.promotions[0]?.discount
            ? Number(selectedProduct?.promotions[0]?.discount)
            : 0;
        }
        const qty = currentLineData?.uploadedQty ?? 0;

        const systemModifiedQty = roundUpToNearestMOQ(
          qty,
          currentSelectedProduct?.minOrderQty
        );

        const updatedLineData: EditLineData = {
          ...currentLineData,
          skuCode: currentSelectedProduct?.sku,
          productTitle: {
            text: currentSelectedProduct?.name,
            promotionId: 0,
          },
          pts: currentSelectedProduct?.price ?? 0 / 100 - disc,
          productVariantId: currentSelectedProduct?.productVariantId,
          newQty: systemModifiedQty,
          orderedAmt: 0,
          isEdited: true,
        };
        updateEditableData(
          'findProduct',
          currentLineData?.productVariantId,
          updatedLineData,
          currentLineData?.poFileLineId ?? ''
        );
      }

      setSelectedProduct(currentSelectedProduct);
    }
  };

  const mapSuggestedProduct = (product: SuggestedProducts) => {
    if (customerId) {
      manualMappingSuggested({
        inviteId: customerId,
        body: {
          workspaceId: selectedPrincipal.sellerId,
          POLines: [
            {
              POFileId: poFileId,
              POLineId: currentLineData?.poFileLineId,
              principleProductName: product?.productName,
              productVariantId: product?.productVariantId,
              principalErpSku: product?.companyProductCode,
              isOrderSubmitted: true,
            },
          ],
        },
      });
      setSelectedSuggestedProduct(product);
    }
  };

  const modelContent = () => {
    return (
      <View>
        <View style={styles.warningModalContentSectionOne}>
          <View style={styles.warningModalIconContainer}>
            <Image
              source={{ uri: SHARED_SVGS.WarningIcon }}
              style={{
                height: 100,
                width: 100,
              }}
            />
          </View>
          <View style={[styles.warningModalTitleContainer]}>
            <Text
              style={[
                styles.warningModalTitle,
                {
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              Warning
            </Text>
          </View>
          <View style={[styles.warningModalDescriptionContainer, {}]}>
            <Text
              style={[
                styles.warningModalDescription,
                {
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              Modifying the product will result in the loss of any applied
              offers, and it will also alter the PTS, thereby affecting the Net
              Order Value.
            </Text>
          </View>
        </View>
        <View style={styles.warningModalButtonContainer}>
          <TouchableOpacity
            style={[styles.warningModalReturnButton]}
            onPress={() => setShowWarningModal(false)}
          >
            <Text
              style={[
                {
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  color: '#5281B0',
                },
              ]}
            >
              Cancel
            </Text>
          </TouchableOpacity>
          <Button
            variant={'gradient'}
            text={'Continue'}
            onPress={() => {
              setShowWarningModal(false);
              openSearch();
            }}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              {
                fontFamily: theme.fontConfig.medium.fontFamily,
                color: colors.white.color,
              },
              { ...styles.warningModalButton },
            ]}
            outerStyle={styles.warningModalButtonOuterStyle}
          />
        </View>
      </View>
    );
  };

  useEffect(() => {
    if (customerId && searchedValue?.length) {
      if (loggedInUserType === 'principal') {
        fetchProducts({
          workspaceId: selectedPrincipal?.sellerId,
          params: {
            customerId: customerId,
            pageNo: 1,
            pageSize: 20,
          },
          body: {
            searchKey: searchedValue,
          },
        });
      } else {
        fetchProducts({
          workspaceId: selectedPrincipal?.sellerId,
          params: {
            customerId: customerId,
            pageNo: 1,
            pageSize: 20,
          },
          body: {
            searchKey: searchedValue,
            includeFacets: true,
            includeDivisions: true,
            includeCollections: true,
            includeCfas: true,
            customerId: customerId,
          },
          dispatchFilter: true,
        });
      }
    }
  }, [searchedValue, customerId]);

  useEffect(() => {
    if (productsResponse?.isSuccess) {
      setProductsList(productsResponse?.data?.products);
    }
  }, [productsResponse]);

  useEffect(() => {
    // Focus on the input field when the component mounts
    if (open && currentLineData?.poFileLineId && customerId) {
      inputRef?.current?.focus();
      fetchSuggestedProducts({
        workspaceId: selectedPrincipal.sellerId,
        poFileLineId: currentLineData?.poFileLineId,
        customerId: customerId,
      });
    }
  }, [open]);

  useEffect(() => {
    if (manualMappingResponse?.isSuccess && selectedProduct) {
      const mappingData = manualMappingResponse.data?.records?.[0];

      let disc = 0;
      if (selectedProduct?.promotions) {
        disc = selectedProduct?.promotions[0]?.discount
          ? Number(selectedProduct?.promotions[0]?.discount)
          : 0;
      }
      const updatedLineData: EditLineData = {
        ...currentLineData,
        skuCode: mappingData?.principalErpSku,
        productTitle: {
          text: selectedProduct?.name,
          promotionId:
            selectedProduct?.promotions && !isEmpty(selectedProduct?.promotions)
              ? Number(selectedProduct?.promotions[0])
              : 0,
        },
        minOrderQty: Number(mappingData?.packing),
        pts: selectedProduct?.price / 100 - disc,
        productVariantId: mappingData?.productVariantId,
        newQty: mappingData?.unitQuantity,
        orderedAmt: 0,
        isEdited: true,
      };
      isMapped &&
        updateEditableData(
          'remapLine',
          currentLineData?.productVariantId,
          { ...updatedLineData, remapped: true },
          currentLineData?.poFileLineId ?? ''
        );

      setOpen(false);
      setSearchedValue('');
      onCloseDropdown && onCloseDropdown();
    }
  }, [manualMappingResponse]);

  useEffect(() => {
    if (manualMappingSuggestedResponse?.isSuccess && selectedSuggestedProduct) {
      const mappingData = manualMappingSuggestedResponse.data?.records?.[0];

      const updatedLineData: EditLineData = {
        ...currentLineData,
        skuCode: mappingData?.principalErpSku,
        productTitle: {
          text: selectedSuggestedProduct?.productName,
          promotionId: 0,
        },
        pts: selectedSuggestedProduct?.pts / 100,
        productVariantId: mappingData?.productVariantId,
        newQty: mappingData?.unitQuantity,
        orderedAmt: 0,
        isEdited: true,
      };

      updateEditableData(
        'updateLine',
        currentLineData?.productVariantId,
        { ...updatedLineData },
        currentLineData?.poFileLineId ?? ''
      );

      setOpen(false);
      setSearchedValue('');
      onCloseDropdown && onCloseDropdown();
    }
  }, [manualMappingSuggestedResponse]);

  const suggestedProducts = useMemo(() => {
    return suggestedProductsResponse?.data?.filter(
      (item) => item?.productVariantId?.toString() !== '' && item?.pts !== null
    );
  }, [suggestedProductsResponse]);

  useEffect(() => {
    if (openDropdown) {
      openSearch();
    }
  }, [openDropdown]);

  return (
    <View
      style={{
        marginHorizontal: 5,
        marginLeft: isMapped ? 12 : 0,
      }}
    >
      {isDraft && fromPODetails ? (
        <AddToCart
          selectedOrder={{
            id: currentLineData?.productVariantId,
            orderLineId: currentLineData?.orderLineId,
            poFileLineId: currentLineData?.poFileLineId,
            poFileId,
            modeOfOrder,
            minOrderQty: currentLineData?.minOrderQty,
            packSize: currentLineData.packSize,
            quantity: currentLineData?.newQty,
            uploadedQty: currentLineData?.uploadedQty,
            orderId: currentLineData?.orderId,
            productVariantId: currentLineData?.productVariantId,
          }}
          fromCart={true}
          minWidth={130}
          updateEditableData={updateEditableData}
          defaultMOQ={currentLineData?.minOrderQty}
          customerId={customerId}
          isMapped={
            (currentLineData.status === OrderStatusEnum.MAPPED ||
              currentLineData.status === OrderStatusEnum.ORDER_CREATED) &&
            !_.isUndefined(currentLineData?.uploadedQty)
          }
        />
      ) : (
        <TouchableOpacity
          onPress={() => {
            isMapped ? setShowWarningModal(true) : openSearch();
          }}
          ref={ref}
          style={[
            open ? { ...styles.highlightButton } : { ...styles.button },
            {
              padding: 4,
              borderStyle: 'solid',
              borderWidth: 1,
            },
          ]}
        >
          {isMapped ? (
            <HoverToolTip
              icon={
                <Image
                  source={{ uri: SVGS.ReplaceIcon, height: 18, width: 18 }}
                />
              }
              color={'#808285'}
              content={'Replace'}
            />
          ) : (
            <View style={{ flexDirection: 'column' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text
                  style={{
                    color: colors.steelBlue.color,
                    ...theme.fontConfig.medium,
                    textAlign: 'right',
                  }}
                  nativeID={'find-product-text'}
                >
                  Find Product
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
              </View>
              <Text
                style={{
                  color: theme.status.danger,
                  ...theme.fontConfig.bold,
                  textAlign: 'right',
                }}
                numberOfLines={2}
                nativeID={'find-product-error-text'}
              >
                {currentLineData?.errorMsg}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      )}

      <Modal
        show={open}
        onHide={() => {
          setOpen(false);
          onCloseDropdown && onCloseDropdown();
        }}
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
            styles.popupContainer,
            // @ts-ignore
            {
              backgroundColor: theme.dropDown.background,
              position: 'absolute',
              height: boxHeight,
              width: wp(35),
              zIndex: 99,
              top: isVisible ? position.top + 30 : 'initial',
              bottom: isVisible
                ? 'initial'
                : window.innerHeight - position.top + 5,
              left: position.left - wp(33),
            },
          ]}
        >
          <View
            style={{
              ...styles.headingContainer,
              ...styles.marginBottom,
            }}
          >
            <Text
              style={[
                {
                  ...styles.heading,
                  ...theme.fontConfig.bold,
                },
              ]}
            >
              {isMapped ? 'Replace Product' : 'Find Product'}
            </Text>
            <Text
              style={{
                ...styles.cancel,
                ...theme.fontConfig.bold,
              }}
              onPress={() => {
                setOpen(false);
                onCloseDropdown && onCloseDropdown();
              }}
            >
              Cancel
            </Text>
          </View>
          <Text
            style={{
              ...styles.description,
              ...styles.marginBottom,
              ...theme.fontConfig.regular,
            }}
          >
            {isMapped
              ? Strings.SUGGESTED_PRODUCTS
              : Strings.SUGGESTED_PRODUCTS?.replace('replace', 'map')}
          </Text>
          <View
            style={{
              ...styles.textInputContainer,
            }}
          >
            <Icon
              type={'feather'}
              name={'search'}
              size={18}
              color={colors.gray.primary}
            />
            <TextInput
              style={{
                ...styles.textInput,
              }}
              ref={inputRef}
              value={searchedValue}
              onChangeText={(val) => setSearchedValue(val)}
            />
            {searchedValue?.length ? (
              <TouchableOpacity onPress={() => setSearchedValue('')}>
                <Icon
                  type={'antdesign'}
                  name={'close'}
                  color={theme.text.primary}
                  size={18}
                />
              </TouchableOpacity>
            ) : null}
          </View>

          {searchedValue?.length ? (
            productsResponse?.isLoading ? (
              <LoadingSpinner size={'small'} />
            ) : productsList?.length ? (
              <FlatList
                data={productsList}
                renderItem={({ item }) => {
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
                      size={13}
                      style={{
                        marginLeft: 6,
                      }}
                      color={colors.steelBlue.color}
                      nativeID="product-search-card-btn-icon"
                    />
                  );
                  parentListData?.forEach((itemInParentList) => {
                    if (
                      itemInParentList?.productVariantId ===
                      item?.productVariants[0]?.productVariantId
                    ) {
                      buttonText = 'Already Added';
                      buttonOnClick = () => {};
                      buttonTextStyle = {
                        color: theme.status.success,
                        fontSize: 13,
                        ...theme.fontConfig.boldItalic,
                      };
                      buttonLogo = <></>;
                    }
                  });
                  return (
                    <ProductSearchCardGeneric
                      id={item?.productVariants[0]?.id}
                      name={highlight(
                        item?.productVariants[0]?.name,
                        searchedValue
                      )}
                      sku={highlight(
                        item?.productVariants[0]?.sku,
                        searchedValue
                      )}
                      pts={(
                        item?.productVariants[0]?.price / 100 ?? 0
                      )?.toFixed(2)}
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
                        alignItems: 'baseline',
                        marginRight: 6,
                      }}
                      buttonLogo={buttonLogo}
                      isLoading={manualMappingResponse?.isLoading}
                      selectedId={selectedId}
                      buttonTextId={'product-search-card-btn-text'}
                    />
                  );
                }}
              />
            ) : (
              <Text
                style={{
                  ...styles.noResult,
                  ...theme.fontConfig.regular,
                }}
              >
                No Results Found
              </Text>
            )
          ) : suggestedProductsResponse?.isLoading ? (
            <LoadingSpinner size={'small'} />
          ) : (
            <>
              <View>
                <Text
                  style={{
                    ...styles.subHeading,
                    ...styles.marginBottom,
                    ...theme.fontConfig.semiBold,
                  }}
                >
                  {suggestedProducts?.length
                    ? `${suggestedProducts?.length} Suggestions`
                    : 'No Suggestions'}
                </Text>
              </View>
              <View style={{ ...styles.suggestionList }}>
                {suggestedProducts?.map((item, index) => {
                  if (
                    manualMappingSuggestedResponse?.isLoading &&
                    selectedSuggestedProduct?.productVariantId ===
                      item?.productVariantId
                  ) {
                    return (
                      <div
                        // @ts-ignore
                        style={{
                          ...styles.mappingSuggested,
                          backgroundColor:
                            hoveredItem === index ? '#53799f21' : 'inherit',
                        }}
                        onMouseEnter={() => setHoveredItem(index)}
                        onMouseLeave={() => setHoveredItem(-1)}
                      >
                        <View
                          style={{
                            flex: 1,
                            marginBottom: 2,
                            ...theme?.fontConfig?.regular,
                          }}
                        >
                          <Text
                            style={{
                              ...styles.suggestionRow1Text,
                              ...theme?.fontConfig?.regular,
                            }}
                          >
                            {item?.mdmProductCode}
                          </Text>
                          <Text
                            style={{
                              ...styles.suggestionRow2Text,
                              ...theme?.fontConfig?.semiBold,
                            }}
                          >
                            {item?.productName}
                          </Text>
                        </View>
                        <View>
                          <LoadingSpinner size={'small'} />
                        </View>
                      </div>
                    );
                  }
                  return (
                    <div
                      // @ts-ignore
                      style={{
                        ...styles.suggestionItem,
                        backgroundColor:
                          hoveredItem === index ? '#53799f21' : 'inherit',
                      }}
                      onMouseEnter={() => setHoveredItem(index)}
                      onMouseLeave={() => setHoveredItem(-1)}
                      onClick={() =>
                        manualMappingSuggestedResponse?.isLoading
                          ? {}
                          : mapSuggestedProduct(item)
                      }
                    >
                      <View
                        style={{
                          ...styles.suggestionRow1,
                          ...theme?.fontConfig?.regular,
                        }}
                      >
                        <Text
                          style={{
                            ...styles.suggestionRow1Text,
                          }}
                        >
                          {item?.mdmProductCode}
                        </Text>
                        <Text
                          style={{
                            ...styles.suggestionRow1Text,
                          }}
                        >
                          PTS
                        </Text>
                      </View>
                      <View
                        style={{
                          ...styles.suggestionRow2,
                          ...theme?.fontConfig?.semiBold,
                        }}
                      >
                        <Text style={{ ...styles.suggestionRow2Text }}>
                          {item?.productName}
                        </Text>
                        <Text style={{ ...styles.suggestionRow2Text }}>
                          {item?.pts}
                        </Text>
                      </View>
                    </div>
                  );
                })}
              </View>
            </>
          )}
        </View>
      </Modal>

      <CustomModal
        open={showWarningModal}
        onClickClose={() => setShowWarningModal(false)}
        modalContent={modelContent()}
        customModalStyle={{
          width: '30%',
          padding: '2%',
          borderRadius: 15,
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    borderColor: 'transparent',
  },
  highlightButton: {
    borderColor: colors.steelBlue.color,
    borderRadius: 4,
    backgroundColor: colors.steelBlue.opacity10,
  },
  popupContainer: {
    borderRadius: 4,
    flexDirection: 'column',
    // @ts-ignore
    padding: '1em',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#C9CCD680',
    boxShadow: 'rgba(0, 0, 0, 0.05) 0px 0px 10px 10px',
  },
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heading: {
    fontSize: 15,
  },
  cancel: {
    fontSize: 13,
    color: colors.steelBlue.color,
  },
  description: {
    color: colors.gray.color,
    fontSize: 13,
  },
  subHeading: {
    fontSize: 13,
  },
  textInputContainer: {
    flexDirection: 'row',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#C9CCD680',
    borderRadius: 4,
    paddingHorizontal: 7,
    paddingVertical: 6,
    marginBottom: 10,
  },
  textInput: {
    fontSize: 15,
    paddingHorizontal: 5,
    flex: 1,
  },
  noResult: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  suggestionBox: {
    flex: 1,
  },
  suggestionItem: {
    marginTop: 5,
    marginBottom: 5,
    paddingTop: 6,
    paddingBottom: 6,
    paddingLeft: 8,
    paddingRight: 8,
    borderRadius: 5,
    // @ts-ignore
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
  },
  suggestionRow1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  suggestionRow1Text: {
    color: colors.gray.color,
    fontSize: 12,
  },
  suggestionRow2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  suggestionRow2Text: {
    fontSize: 13,
  },
  suggestionList: {
    flex: 1,
    overflow: 'scroll',
  },
  mappingSuggested: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 5,
    paddingTop: 6,
    paddingBottom: 6,
    paddingLeft: 8,
    paddingRight: 8,
    borderRadius: 5,
  },
  marginBottom: {
    marginBottom: 8,
  },
  warningModalContentSectionOne: {
    width: '80%',
    marginHorizontal: 'auto',
    alignItems: 'center',
  },
  warningModalIconContainer: {
    marginVertical: '5%',
  },
  warningModalTitleContainer: {
    marginVertical: '3%',
  },
  warningModalTitle: {
    fontSize: 26,
  },
  warningModalDescriptionContainer: {
    marginVertical: '8%',
    textAlign: 'center',
    justifyContent: 'center',
  },
  warningModalDescription: {
    fontSize: 15,
    marginBottom: '2%',
  },
  warningModalButtonContainer: {
    marginVertical: '2%',
    fontSize: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  warningModalReturnButton: {
    width: '48%',
    marginRight: '1%',
    paddingVertical: '1%',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#5281B0',
    borderRadius: 10,
    justifyContent: 'center',
  },
  warningModalButton: {
    fontSize: 15,
  },
  warningModalButtonOuterStyle: {
    width: '48%',
  },
});
