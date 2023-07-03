import React, { useContext, useEffect, useState } from 'react';
import {
  ReactTable,
  Button,
  colors,
  Modal,
  ThemeContext,
  ErrorVariants,
  LoadingSpinner,
} from '@zonofi/shared';
import { TouchableOpacity } from 'react-native';
import { Image, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  CustomHeader,
  SVGS,
  SearchBarPopUp,
} from '@zonofi/commerce-design-system';
import {
  ProductVariants,
  UploadOrderFileResponse,
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  openCartModal,
  showToast,
  updateHeaderVisible,
  useAppSelector,
  useGetProductsListMutation,
  useManualProductMappingMutation,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import ProductSearchCardGeneric from '../product-search-card-generic/product-search-card-generic';

const statusValues = {
  MAPPED: true,
  FIND_PRODUCT: false,
  PRODUCT_NOT_FOUND: 'Product not found',
  CFA_NOT_FOUND: 'CFA not found',
  PRODUCT_LOCKED: 'Product locked',
  DIVISION_NOT_LINKED: 'Division is not linked',
};

interface Data {
  principalErpSku: any;
  principalProductName: any;
  distributorProductName: string;
  pts: any;
  currentStock: any;
  unitQuantity: number;
  moq: string;
  isMapped: boolean;
}

interface MappingData {
  id: string;
  distributorErpSku: string;
  principalErpSku: string;
  principalProductName: string;
  distributorProductName: string;
  isMapped: boolean;
  poFileId: string;
  productVariantId: number;
  unitQuantity: number;
  freeQty: number;
  pts: number;
  currentStock: number | null | string;
  moq: number;
}

/* eslint-disable-next-line */
export interface ProductMappingListProps {
  data: UploadOrderFileResponse[];
  goBack: () => void;
  setUnMappedCount: (number: number) => void;
  unMappedCount: number;
}

export const ProductMappingList: React.FC<ProductMappingListProps> = ({
  data,
  goBack,
  setUnMappedCount,
  unMappedCount,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [fetchProductList, productListResponse] = useGetProductsListMutation();
  const [ticketModal, setTicketModal] = useState(false);
  const [proceedToCartWarningModal, setProceedToCartWarningModal] =
    useState(false);
  const [activeRowId, setActiveRowId] = useState(-1);
  const [activeMappingRowData, setActiveMappingRowData] =
    useState<MappingData>();
  const [selectedTab, setSelectedTab] = useState(0);
  const [addToCartAPI, addToCartAPIResponse] =
    useUpdateActiveOrderItemMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [manualMapping, manualMappingResponse] =
    useManualProductMappingMutation();
  const [mappedResponse, setMappedResponse] = useState<MappingData[]>([]);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [unMappedData, setUnMappedData] = useState<MappingData[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<ProductVariants>();
  const [sortDirection, setSortDirection] = useState(true);

  useEffect(() => {
    if (data) {
      setMappedResponse(
        data?.map((x) => {
          return {
            id: x.id,
            distributorErpSku: x.distributorErpSku,
            principalErpSku: x.principalErpSku ?? '-',
            principalProductName: x.distributorProductName,
            distributorProductName: x.distributorProductName,
            isMapped: x.isMapped,
            poFileId: x.poFileId,
            productVariantId: x.productVariantId ?? 0,
            unitQuantity: x.unitQuantity ?? 0,
            freeQty: x.freeQty,
            pts: x.pts ?? 0,
            currentStock: x.currentStock,
            moq: 0,
          };
        })
      );
    }
  }, [data]);

  useEffect(() => {
    if (mappedResponse) {
      const unmapped = mappedResponse?.filter((x) => !x.isMapped);
      setUnMappedCount(unmapped?.length);
      setUnMappedData(unmapped);
    }
  }, [mappedResponse]);

  const tabs = [
    `All (${mappedResponse?.length ?? 0})`,
    `Unmapped (${unMappedCount})`,
  ];

  useEffect(() => {
    if (
      !addToCartAPIResponse?.isUninitialized &&
      addToCartAPIResponse?.isSuccess
    ) {
      dispatch(openCartModal());
      dispatch(updateHeaderVisible(true));
      goBack();
    }
  }, [addToCartAPIResponse]);

  useEffect(() => {
    if (manualMappingResponse?.data?.statusCode === 200) {
      manualMappingResponse?.data?.records.forEach((e) => {
        if (e.status === 'MAPPED') {
          const modifiedResponse = mappedResponse.map((x) => {
            if (x.id === activeMappingRowData?.id) {
              return {
                ...x,
                isMapped: true,
                productVariantId: e.productVariantId,
                pts: (selectedProduct?.price ?? 0) / 100,
                principalErpSku: selectedProduct?.sku ?? '',
                principalProductName: selectedProduct?.name ?? '',
                moq: selectedProduct?.minOrderQty ?? 0,
                currentStock: selectedProduct?.stock ?? 'NA',
              };
            } else {
              return x;
            } // Return x instead of e
          });
          setMappedResponse(modifiedResponse);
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
      });
    } else if (
      !manualMappingResponse?.isUninitialized &&
      manualMappingResponse?.isError
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${(manualMappingResponse as any)?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [manualMappingResponse]);

  const mapProductManually = (id: number) => {
    const currentSelectedProduct = productListResponse.data?.products.find(
      (products) => products.productVariants[0].id === id
    )?.productVariants[0];
    manualMapping({
      inviteId: selectedPrincipal.inviteId || selectedCustomer?.id,
      body: {
        workspaceId: selectedPrincipal.sellerId,
        POLines: [
          {
            POFileId: activeMappingRowData?.poFileId,
            POLineId: activeMappingRowData?.id,
            distributorErpSku: activeMappingRowData?.distributorErpSku,
            distributorProductName:
              activeMappingRowData?.distributorProductName,
            principleProductName: currentSelectedProduct?.name,
            productVariantId: currentSelectedProduct?.productVariantId,
          },
        ],
      },
    });
    setSelectedProduct(currentSelectedProduct);
    setActiveRowId(-1);
  };

  const addToCartButton = () => {
    if (unMappedCount > 0) {
      setProceedToCartWarningModal(!proceedToCartWarningModal);
      return;
    } else {
      addItemsToCart();
    }
  };

  const addItemsToCart = () => {
    const lines: any = [];
    mappedResponse?.forEach((element: any) => {
      if (element?.isMapped && element?.unitQuantity !== 0) {
        lines.push({
          productVariantId: element?.productVariantId,
          quantity: element?.unitQuantity,
          poFileLineId: element?.id,
        });
      }
    });
    addToCartAPI({
      body: {
        customerId: selectedPrincipal?.inviteId || selectedCustomer?.id,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        source: 'upload',
        poFileId: data[0]?.poFileId,
        lines: lines,
      },
      sellerWorkspaceId: selectedPrincipal?.sellerId,
    });
  };

  const renderTicketModal = () => {
    return (
      <View>
        <View style={styles.ticketModalContentSectionOne}>
          <View style={styles.ticketModalIconContainer}>
            <Image
              source={{ uri: SVGS.Ticket }}
              style={{
                height: 100,
                width: 100,
              }}
            />
          </View>
          <View style={[styles.ticketModalTitleContainer]}>
            <Text
              style={[
                styles.ticketModalTitle,
                {
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              Ticket Created!
            </Text>
          </View>
          <View style={[styles.ticketModalDescriptionContainer, {}]}>
            <Text
              style={[
                styles.ticketModalDescription,
                {
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              We have created a ticket for{' '}
              <Text
                style={[
                  styles.ticketUnmappedNumber,
                  {
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    color: theme.text.primary,
                  },
                ]}
              >
                {`${unMappedCount} Unmapped Products`}
              </Text>{' '}
              for Ojaswini Kurubar. We will be in touch within 48 hours to
              resolve this.
            </Text>
            <Text
              style={[
                styles.ticketModalDescription,
                {
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              Ticket Id:{' '}
              <Text
                style={[
                  styles.ticketId,
                  {
                    color: theme.table.underline,
                  },
                ]}
              >
                #34859762
              </Text>
            </Text>
          </View>
        </View>
        <View style={styles.ticketModalButtonContainer}>
          <Button
            variant={'gradient'}
            text={'Proceed to Cart with Mapped Products'}
            onPress={() => {}}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              {
                fontFamily: theme.fontConfig.medium.fontFamily,
                color: colors.white.color,
              },
              { ...styles.ticketModalButton },
            ]}
          />
        </View>
      </View>
    );
  };
  const renderAddToCartModal = () => {
    return (
      <View>
        <View style={styles.warningModalContentSectionOne}>
          <View style={styles.warningModalIconContainer}>
            <Image
              source={{ uri: SVGS.WarningSymbol }}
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
              Warning!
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
              {`${unMappedCount} products are unmapped. Do you still want to proceed to cart?`}
            </Text>
          </View>
        </View>
        <View style={styles.warningModalButtonContainer}>
          <TouchableOpacity
            style={[styles.warningModalReturnButton]}
            onPress={() => {
              setProceedToCartWarningModal(!proceedToCartWarningModal);
            }}
          >
            <Text
              style={[
                styles.ticketButtonText,
                {
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              Map Products
            </Text>
          </TouchableOpacity>
          <Button
            variant={'gradient'}
            text={
              addToCartAPIResponse?.isLoading
                ? 'Please wait...'
                : 'Proceed to Cart'
            }
            onPress={addItemsToCart}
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
  const submitSearch = (searchedText: string) => {
    fetchProductList({
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        customerWorkspaceId: selectedPrincipal.customerId,
        pageNo: 1,
        pageSize: 20,
      },
      body: {
        searchKey: searchedText,
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCfas: true,
      },
      dispatchFilter: true,
    });
  };

  const tableHeader = (headerText: string) => {
    const paddingLeft = headerText === 'PTS' ? 58 : 0;
    return (
      <div style={styles.tableHeaderContainer}>
        <Text
          style={[
            styles.tableHeader,
            {
              color: colors.manatee.color,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              paddingLeft,
            },
          ]}
        >
          {headerText}
          {headerText === 'PTS' && (
            <img
              src={SVGS.SortIcon}
              style={styles.sortIcon}
              onClick={() => {
                setMappedResponse(
                  mappedResponse.sort((a, b) =>
                    sortDirection ? a.pts - b.pts : b.pts - a.pts
                  )
                );
                setSortDirection(!sortDirection);
              }}
            />
          )}
          {headerText === 'Current Stock' && (
            <img
              src={SVGS.SortIcon}
              style={styles.sortIcon}
              onClick={() => {
                setMappedResponse(
                  mappedResponse.sort((a, b) =>
                  //@ts-ignore
                    sortDirection ? a.currentStock - b.currentStock : b.currentStock - a.currentStock
                  )
                );
                setSortDirection(!sortDirection);
              }}
            />
          )}
        </Text>
      </div>
    );
  };

  const renderCellData = (
    value: any,
    type: string,
    index = 0,
    currentRowData?: any
  ) => {
    if (value == null) {
      value = '-';
    }
    const setTextStyle = () => {
      if (type === 'skuCode') {
        if (value == '-') {
          return null;
        }
        return {
          fontFamily: theme.fontConfig.regular.fontFamily,
          color: theme.table.underline,
          textDecoration: 'underline',
        };
      } else if (type === 'status') {
        if (value === statusValues.MAPPED) {
          return {
            color: theme.status.success,
            fontFamily: theme.fontConfig.medium.fontFamily,
            fontSize: 13,
          };
        } else if (value === statusValues.FIND_PRODUCT) {
          return {
            color: colors.steelBlue.color,
            cursor: 'pointer',
            fontFamily: theme.fontConfig.medium.fontFamily,
            fontSize: 13,
          };
        } else if (
          value == statusValues.PRODUCT_NOT_FOUND ||
          value == statusValues.PRODUCT_LOCKED ||
          value == statusValues.DIVISION_NOT_LINKED ||
          value == statusValues.CFA_NOT_FOUND
        ) {
          return {
            color: 'red',
            fontFamily: theme.fontConfig.medium.fontFamily,
            fontSize: 13,
          };
        } else {
          return {};
        }
      } else {
        return {
          color: theme.text.primary,
          fontFamily: theme.fontConfig.regular.fontFamily,
        };
      }
    };
    if (type === 'status') {
      if (value === statusValues.FIND_PRODUCT) {
        return (
          <div style={styles.tableCellContainerStatus}>
            <Text
              onPress={() => {
                setActiveRowId(index);
                setActiveMappingRowData(currentRowData);
              }}
              style={[setTextStyle()]}
            >
              Find Product
            </Text>
            <Icon
              type="font-awesome5"
              name="arrow-circle-right"
              size={14}
              style={[
                styles.findProductIcon,
                { color: colors.steelBlue.color },
              ]}
              onPress={() => {
                setActiveRowId(index);
                setActiveMappingRowData(currentRowData);
              }}
            />
            {activeRowId == index && (
              <View
                style={[
                  styles.searchProductCard,
                  { backgroundColor: theme.dropDown.background },
                ]}
              >
                <View style={styles.searchProductCardHeader}>
                  <SearchBarPopUp
                    data={productListResponse?.data?.products}
                    onSearchSubmit={(value) => submitSearch(value)}
                    handleKeyEnter={(value) => submitSearch(value)}
                    onClickCancel={() => setActiveRowId(-1)}
                    renderSearchCard={(item, search) => {
                      if (productListResponse?.isLoading) {
                        return (
                          <View>
                            <LoadingSpinner />
                          </View>
                        );
                      }
                      return (
                        <ProductSearchCardGeneric
                          id={item?.productVariants[0]?.id}
                          name={item?.productVariants[0]?.name}
                          sku={item?.productVariants[0]?.sku}
                          pts={(
                            item?.productVariants[0]?.price / 100 ?? 0
                          )?.toFixed(2)}
                          currentStock={item?.productVariants[0]?.stock}
                          moq={item?.productVariants[0]?.minOrderQty}
                          collections={[
                            ...(item?.productVariants[0]?.promotions ?? []),
                            ...(item?.productVariants[0]?.collections ?? []),
                          ]}
                          buttonOnClick={mapProductManually}
                          buttonText="Map Product"
                          buttonTextStyle={{
                            color: colors.steelBlue.color,
                            cursor: 'pointer',
                            fontFamily: theme.fontConfig.medium.fontFamily,
                            fontSize: 13,
                          }}
                          buttonStyle={[
                            styles.findProductIcon,
                            {
                              color: colors.steelBlue.color,
                              flexDirection: 'row',
                              alignItems: 'center',
                            },
                          ]}
                          buttonLogo={
                            <Icon
                              type="font-awesome5"
                              name="arrow-circle-right"
                              size={14}
                              style={[
                                styles.findProductIcon,
                                { color: colors.steelBlue.color },
                              ]}
                            />
                          }
                        />
                      );
                    }}
                  />
                </View>
              </View>
            )}
          </div>
        );
      }
      if (value == statusValues.MAPPED) {
        return (
          <div style={styles.tableCellContainerStatus}>
            <Text style={[{}, setTextStyle()]}>Mapped</Text>
            <Icon
              type="antdesign"
              name="checkcircle"
              size={14}
              style={styles.mappedIcon}
            />
          </div>
        );
      }
      if (value == statusValues.CFA_NOT_FOUND) {
        return (
          <div style={styles.tableCellContainerStatus}>
            <Text style={[{}, setTextStyle()]}>{value}</Text>
            <Icon
              type="feather"
              name="user-x"
              size={15}
              style={styles.cfaIcon}
            />
          </div>
        );
      }
      if (value == statusValues.PRODUCT_NOT_FOUND) {
        return (
          <div style={styles.tableCellContainerStatus}>
            <Text style={[{}, setTextStyle()]}>{value}</Text>
            <Icon
              type="material-community"
              name="file-cancel-outline"
              size={15}
              style={styles.cfaIcon}
            />
          </div>
        );
      }
      if (value == statusValues.PRODUCT_LOCKED) {
        return (
          <div style={styles.tableCellContainerStatus}>
            <Text style={[{}, setTextStyle()]}>{value}</Text>
            <Icon
              type="material-community"
              name="file-lock-outline"
              size={15}
              style={styles.cfaIcon}
            />
          </div>
        );
      }
      if (value == statusValues.DIVISION_NOT_LINKED) {
        return (
          <div style={styles.tableCellContainerStatus}>
            <Text style={[{}, setTextStyle()]}>{value}</Text>
            <Icon
              type="font-awesome"
              name="unlink"
              size={15}
              style={styles.cfaIcon}
            />
          </div>
        );
      }
      return (
        <div style={styles.tableCellContainerStatus}>
          <Text style={[{}, setTextStyle()]}>{value}</Text>
        </div>
      );
    }
    if (type == 'pts') {
      return (
        <div style={styles.tableCellContainer}>
          <Text style={[{}, setTextStyle()]}>
            {value !== '-' ? `\u20B9 ${value}` : value}
          </Text>
        </div>
      );
    }
    if (type == 'offer_free') {
      return (
        <div style={styles.tableCellContainerOffer}>
          <Text style={[{}, setTextStyle()]}>{value}</Text>
        </div>
      );
    } else {
      return (
        <div style={styles.tableCellContainer}>
          <Text style={[{}, setTextStyle()]}>{value}</Text>
        </div>
      );
    }
  };

  const columns = [
    {
      id: 'skuCode',
      Header: () => tableHeader('SKU Code'),
      accessor: (data: Data) => {
        return renderCellData(data.principalErpSku, 'skuCode');
      },
      maxWidth: '100%',
    },
    {
      id: 'productTitle',
      Header: () => tableHeader('Product Title'),
      accessor: (data: Data) => {
        return renderCellData(data.principalProductName, 'productTitle');
      },
      maxWidth: '100%',
    },
    {
      id: 'dtProductTitle',
      Header: () => tableHeader('DT Product Title'),
      accessor: (data: Data) => {
        return renderCellData(data.distributorProductName, 'dtProductTitle');
      },
      maxWidth: '100%',
    },
    {
      id: 'pts',
      Header: () => tableHeader('PTS'),
      accessor: (data: Data) => {
        return renderCellData(data.pts, 'pts');
      },
      maxWidth: '100%',
    },
    {
      id: 'currentStock',
      Header: () => tableHeader('Current Stock'),
      accessor: (data: Data) => {
        return renderCellData(data.currentStock, 'currentStock');
      },
      maxWidth: '9%',
    },
    {
      id: 'orderedQty',
      Header: () => tableHeader('Ordered Qty'),
      accessor: (data: Data) => {
        return renderCellData(data.unitQuantity, 'orderedQty');
      },
      maxWidth: '8%',
    },
    {
      id: 'moq',
      Header: () => tableHeader('MOQ'),
      accessor: (data: Data) => {
        return renderCellData(data.moq, 'moq');
      },
      maxWidth: '4%',
    },
    {
      id: 'offer_free',
      Header: () => tableHeader('Offer / Free'),
      accessor: (data: Data) => {
        return renderCellData('-', 'offer_free');
      },
      maxWidth: '7%',
    },
    {
      id: 'status',
      Header: () => tableHeader(''),
      accessor: (data: Data, index: number) => {
        return renderCellData(data.isMapped, 'status', index, data);
      },
      maxWidth: '100%',
    },
  ];

  return (
    <>
      <CustomHeader
        left={['tabs', 'other']}
        right={[]}
        tabs={{
          setSelectedTab: setSelectedTab,
          selectedTab: selectedTab,
          tabContent: tabs,
        }}
        extraJSXElements={[
          unMappedCount > 0 ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginLeft: 10,
              }}
            >
              <Icon
                type="ionicon"
                name="sync-circle-outline"
                size={16}
                color={'#BFC0C2'}
              />
              <Text
                style={{
                  fontSize: 14,
                  ...theme.fontConfig.italic,
                  color: theme.text.primary,
                }}
              >
                Mapping Incomplete
              </Text>
            </View>
          ) : (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginLeft: 10,
              }}
            >
              <Icon
                type="antdesign"
                name="checkcircle"
                size={16}
                color={'#6BBE4D'}
              />
              <Text
                style={{
                  fontSize: 14,
                  ...theme.fontConfig.italic,
                  color: theme.text.primary,
                }}
              >
                Mapping Completed
              </Text>
            </View>
          ),
        ]}
      />
      <View style={[styles.table]}>
        <ReactTable
          data={
            selectedTab === 0
              ? mappedResponse ?? []
              : selectedTab === 1
              ? unMappedData ?? []
              : []
          }
          columns={columns}
          bordered={true}
          tableStyle={{ width: '100%' }}
          headerStyle={{
            padding: 0,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          headerRowStyle={{
            justifyContent: 'center',
            alignItems: 'center',
          }}
          bodyStyle={{ padding: 0, margin: 0 }}
          padding={0}
          isCustomer={false}
          navigation={() => {}}
          rowBorder={true}
        />
      </View>
      <Modal
        open={ticketModal || proceedToCartWarningModal}
        onClickClose={() =>
          ticketModal
            ? setTicketModal(!ticketModal)
            : setProceedToCartWarningModal(!proceedToCartWarningModal)
        }
        modalContent={
          ticketModal ? renderTicketModal() : renderAddToCartModal()
        }
        customModalStyle={{
          width: '30%',
          padding: '2%',
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
      <View style={[styles.buttons]}>
        <TouchableOpacity
          style={[
            styles.ticketButton,
            { borderColor: unMappedData?.length > 0 ? '#5281B0' : '#808285' },
          ]}
          onPress={() => setTicketModal(!ticketModal)}
          disabled={unMappedData?.length > 0 ? false : true}
        >
          <Text
            style={[
              styles.ticketButtonText,
              {
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                color: unMappedData?.length > 0 ? '#5281B0' : '#808285',
              },
            ]}
          >
            Create Ticket for Unmapped Products
          </Text>
        </TouchableOpacity>
        <Button
          variant={'gradient'}
          text={
            addToCartAPIResponse?.isLoading ? 'Please wait...' : 'Add to Cart'
          }
          onPress={addToCartButton}
          gradientColors={Object.values(theme.gradientButton)}
          textStyle={[
            {
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: colors.white.color,
            },
          ]}
          outerStyle={styles.addToCartOuterStyle}
        />
      </View>
    </>
  );
};

export default ProductMappingList;

const styles = StyleSheet.create({
  filters: {
    marginBottom: '1%',
    height: '8%',
    alignItems: 'center',
  },
  table: {
    flex: 1,
    marginBottom: '1%',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  ticketButton: {
    width: '25%',
    marginRight: '1%',
    paddingVertical: '1%',
    border: '1px solid #5281B0',
    borderRadius: 10,
  },
  ticketButtonText: {
    color: '#5281B0',
  },
  addToCartOuterStyle: {
    width: '25%',
    marginLeft: '1%',
  },
  tableHeaderContainer: {
    padding: '5%',
    textAlign: 'left',
  },
  tableHeader: {
    fontSize: 14,
    display: 'flex',
    flexWrap: 'nowrap',
  },
  tableCellContainer: {
    paddingLeft: '5%',
    paddingRight: '5%',
    paddingTop: '7%',
    paddingBottom: '7%',
    textAlign: 'left',
    position: 'relative',
  },
  searchProductCard: {
    zIndex: 999,
    position: 'absolute',
    // top: '100%',
    right: 2,
    width: '40%',
    border: '1px solid #C9CCD680',
    borderRadius: 4,
    flexDirection: 'row',
    // paddingHorizontal: '6%',
    // paddingVertical: '5%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchProductCardHeader: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  searchCardContent: {},
  uploadOrderText: {
    color: '#6BBE4D',
    fontWeight: '600',
  },
  uploadOrderIcon: {
    color: '#6BBE4D',
    marginRight: '5px',
  },
  mappingIcon: {
    color: '#BFC0C2',
  },
  errorMsgWarningIcon: {
    marginRight: 5,
  },
  tableCellContainerStatus: {
    paddingLeft: '5%',
    paddingRight: '5%',
    paddingTop: '7%',
    paddingBottom: '7%',
    textAlign: 'right',
  },
  tableCellContainerOffer: {
    paddingLeft: '5%',
    paddingRight: '5%',
    paddingTop: '7%',
    paddingBottom: '7%',
    textAlign: 'center',
  },
  findProductIcon: {
    marginLeft: 6,
  },
  mappedIcon: {
    color: '#6BBE4D',
    marginLeft: 6,
  },
  cfaIcon: {
    color: 'red',
    marginLeft: 6,
  },
  sortIcon: {
    marginLeft: 10,
    cursor: 'pointer',
  },
  ticketModalContentSectionOne: {
    width: '80%',
    marginHorizontal: 'auto',
    alignItems: 'center',
  },
  ticketModalIconContainer: {
    marginVertical: '5%',
  },
  ticketModalTitleContainer: {
    marginVertical: '3%',
  },
  ticketModalTitle: {
    fontSize: 26,
  },
  ticketModalDescriptionContainer: {
    marginVertical: '8%',
    textAlign: 'center',
    justifyContent: 'center',
  },
  ticketModalDescription: {
    fontSize: 15,
    marginVertical: '3%',
  },
  ticketModalButtonContainer: {
    marginVertical: '2%',
    fontSize: 15,
    padding: '2%',
  },
  ticketModalButton: {
    fontSize: 15,
  },
  ticketUnmappedNumber: {},
  ticketId: {
    textDecorationLine: 'underline',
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
    width: '45%',
    marginRight: '1%',
    paddingVertical: '1%',
    border: '1px solid #5281B0',
    borderRadius: 10,
    justifyContent: 'center',
  },
  warningModalButton: {
    fontSize: 15,
  },
  warningModalButtonOuterStyle: {
    width: '45%',
  },
});
