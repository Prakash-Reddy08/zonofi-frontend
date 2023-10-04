import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  ReactTable,
  Button,
  colors,
  Modal,
  ThemeContext,
  OrderImportSourceEnum,
  AllInclusiveTable,
  getFormattedAmount,
} from '@zonofi/shared';
import { TouchableOpacity } from 'react-native';
import { Image, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SVGS } from '@zonofi/commerce-design-system';
import { data  as dummyData} from './dummyData';
import {
  ErrorVariants,
  MappingData,
  MappingResponseRecord,
  ProductVariants,
  UploadOrderFileResponse,
  dispatch,
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getSelectedCustomerDetails,
  openCartModal,
  showToast,
  updateCartTab,
  updateHeaderVisible,
  useAppSelector,
  useCreateTicketForUnmappedMutation,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import FindAndMapProduct from '../find-and-map-product/find-and-map-product';
import { CustomHeader } from '@zonofi/seller-design-system';
import _ from 'lodash';
import {
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';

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
  const [ticketModal, setTicketModal] = useState(false);
  const [proceedToCartWarningModal, setProceedToCartWarningModal] =
    useState(false);
  const [duplicateProductsModal, setDuplicateProductsModal] = useState(false);
  const [activeMappingRowData, setActiveMappingRowData] =
    useState<MappingData>();
  const [selectedTab, setSelectedTab] = useState(0);
  const [addToCartAPI, addToCartAPIResponse] =
    useUpdateActiveOrderItemMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [mappedResponse, setMappedResponse] = useState<MappingData[]>([]);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [unMappedData, setUnMappedData] = useState<MappingData[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<ProductVariants>();
  const [sortDirection, setSortDirection] = useState(true);
  const searchTerm = useAppSelector(getSearchKey);
  const [filteredData, setFilteredData] = useState<MappingData[]>([]);
  const [checkedProducts, setCheckedProducts] = useState<MappingData[]>([]);

  const [selectedIds, setSelectedIds] = useState<UploadOrderFileResponse[]>([]);
  const [selectedRows, setSelectedRows] = useState<UploadOrderFileResponse[]>([]);
  const [createTicketAPI, createTicketAPIResponse] =
    useCreateTicketForUnmappedMutation();
  const [ticketCreated, setTicketCreated] = useState(false);
  const cfaView = useGetLoggedInUserType() === 'cfa';

  const mappedProducts = useMemo(
    () =>
      mappedResponse?.filter(
        (product) => product.isMapped && product.unitQuantity
      ),
    [mappedResponse]
  );

  useEffect(() => {
    if (data) {
      setMappedResponse(
        data?.map((x) => {
          return {
            id: x.id,
            distributorErpSku: x.distributorErpSku,
            principalErpSku: x.principalErpSku ?? '-',
            principalProductName: x.principalProductName ?? '-',
            distributorProductName: x.distributorProductName,
            isMapped: x.isMapped,
            poFileId: x.poFileId,
            productVariantId: x.productVariantId ?? 0,
            unitQuantity: x.unitQuantity ?? 0,
            freeQty: x.freeQty,
            pts: x.pts ?? 0,
            currentStock: x.currentStock ?? 0,
            minQty: x.minQty ?? 0,
            mappingErrorMessage: x?.errorMessage,
          };
        })
      );
    }
  }, [data]);

  const getRowCellDataMap = (customersList: MappingData[]) => {
    return customersList.map((item: MappingData) => {
      return {
        skuCode: {
          title: item?.principalErpSku ?? '-',
          image: (
            renderCellData('-', 'checkbox', item)
          ),
          isHyperLink: true,
          // navigate: () => {
            // setIsOpen(true);
            // setSelectedId(Number(item?.productVariant?.id));
          // },
        },
        productTitle: item?.principalProductName,
        dtProductTitle: item?.distributorProductName,
        pts: item.pts ? getFormattedAmount(item.pts) : '-',
        currentStock: item.currentStock,
        orderedQty: item.orderedQty,
        status: renderCellData(item.isMapped ?? false, 'status', item),
      };
    });
  };

  useEffect(() => {
    if (mappedResponse) {
      const unmapped = mappedResponse?.filter((x) => !x.isMapped);
      setUnMappedCount(unmapped?.length);
      setUnMappedData(unmapped);
    }
  }, [mappedResponse]);

  const tabs = [
    `All (${mappedResponse?.length ?? 0})`,
    `Mapped (${mappedProducts.length})`,
    `Unmapped (${unMappedCount})`,
  ];

  useEffect(() => {
    if (
      !addToCartAPIResponse?.isUninitialized &&
      addToCartAPIResponse?.isSuccess
    ) {
      dispatch(updateCartTab(OrderImportSourceEnum.UPLOAD));
      dispatch(openCartModal());
      dispatch(updateHeaderVisible(true));
      goBack();
    } else if (addToCartAPIResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message:
            mappedResponse?.length === unMappedCount
              ? 'There are no mapped products'
              : !_.isEmpty((addToCartAPIResponse?.error as any)?.data?.message)
              ? (addToCartAPIResponse?.error as any)?.data?.message
              : 'Unable to add to cart at the moment',
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [addToCartAPIResponse]);

  const addToCartButton = (checkUnmapped: boolean) => {
    if (checkUnmapped && unMappedCount > 0 && !ticketCreated) {
      setProceedToCartWarningModal(!proceedToCartWarningModal);
      return;
    }
    const PVIds: any = [];
    checkedProducts?.forEach((element: any) => {
      if (element?.isMapped && element?.unitQuantity !== 0) {
        PVIds.push(element?.productVariantId);
      }
    });
    if (new Set(PVIds).size !== PVIds.length) {
      setDuplicateProductsModal(true);
      return;
    }
    addItemsToCart();
  };

  const addItemsToCart = () => {
    const lines: any = [];
    checkedProducts?.forEach((element: any) => {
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

  const onMappingSuccess = (mappedData: MappingResponseRecord) => {
    const modifiedResponse = mappedResponse.map((x) => {
      if (x.id === activeMappingRowData?.id) {
        return {
          ...x,
          isMapped: true,
          productVariantId: mappedData.productVariantId,
          pts: (selectedProduct?.price ?? 0) / 100,
          principalErpSku: selectedProduct?.sku ?? '',
          principalProductName: selectedProduct?.name ?? '',
          minQty: selectedProduct?.minOrderQty ?? 0,
          currentStock: selectedProduct?.stock ?? 'NA',
          unitQuantity:
            x.unitQuantity === 0
              ? selectedProduct?.minOrderQty
              : Math.ceil(
                  (x.unitQuantity ?? 0) / (selectedProduct?.packSize ?? 1)
                ) * (selectedProduct?.packSize ?? 1),
        };
      } else {
        return x;
      } // Return x instead of e
    });
    setMappedResponse(modifiedResponse);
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
                {`${unMappedCount} Unmapped Products.`}
              </Text>{' '}
              We will get in touch within 48 hours to resolve this.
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
                {`#${createTicketAPIResponse?.data?.id}`}
              </Text>
            </Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.ticketModalButtonContainer}
          onPress={() => setTicketModal(!ticketModal)}
        >
          <Text
            style={[
              // styles.button,
              {
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                color: theme.text.primary,
              },
            ]}
          >
            Close
          </Text>
        </TouchableOpacity>
        {/* <Button
            variant={'gradient'}
            text={'Proceed to Cart with Mapped Products'}
            onPress={addItemsToCart}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              {
                fontFamily: theme.fontConfig.medium.fontFamily,
                color: colors.white.color,
              },
              { ...styles.ticketModalButton },
            ]}
          /> */}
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
            onPress={() => addToCartButton(false)}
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
  const renderDuplicateProductsModal = () => {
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
              {`Duplicate SKU's found. We will be deleting them.`}
            </Text>
          </View>
        </View>
        <View style={styles.warningModalButtonContainer}>
          <TouchableOpacity
            style={[styles.warningModalReturnButton]}
            onPress={() => {
              setDuplicateProductsModal(!duplicateProductsModal);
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
              Cancel
            </Text>
          </TouchableOpacity>
          <Button
            variant={'gradient'}
            text={
              addToCartAPIResponse?.isLoading ? 'Please wait...' : 'Proceed'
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
          {headerText !== 'Checkbox' && headerText}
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
              alt=""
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
                    sortDirection
                      ? Number(a.currentStock) - Number(b.currentStock)
                      : Number(b.currentStock) - Number(a.currentStock)
                  )
                );
                setSortDirection(!sortDirection);
              }}
              alt=""
            />
          )}

          {headerText === 'Checkbox' && (
            <TouchableOpacity
              onPress={() => {
                if (checkedProducts.length > 0) {
                  setCheckedProducts([]);
                } else {
                  setCheckedProducts(mappedProducts);
                }
              }}
            >
              <Image
                source={{
                  uri:
                    checkedProducts?.length > 0
                      ? checkedProducts?.length === mappedProducts?.length
                        ? SVGS.Checked
                        : SVGS.Neutral
                      : SVGS.DefaultCheck,
                }}
                style={{
                  height: 15,
                  width: 15,
                }}
              />
            </TouchableOpacity>
          )}
        </Text>
      </div>
    );
  };

  const renderCellData = (
    value: boolean | string | number,
    type: string,
    currentRowData?: MappingData
  ) => {
    if (value === null) {
      value = '-';
    }
    const setTextStyle = () => {
      if (type === 'skuCode') {
        if (value === '-') {
          return null;
        }
        return {
          fontFamily: theme.fontConfig.regular.fontFamily,
          color: theme.table.underline,
          textDecoration: 'underline',
        };
      } else if (type === 'status') {
        if (currentRowData?.isMapped) {
          return {
            color: theme.status.success,
            fontFamily: theme.fontConfig.medium.fontFamily,
            fontSize: 13,
          };
        } else {
          return {
            color: theme.status.danger,
            cursor: 'pointer',
            fontFamily: theme.fontConfig.medium.fontFamily,
            fontSize: 13,
          };
        }
      } else {
        return {
          color: theme.text.primary,
          fontFamily: theme.fontConfig.regular.fontFamily,
        };
      }
    };
    if (type === 'status') {
      if (currentRowData?.isMapped) {
        return (
          <div style={styles.tableCellContainerStatus}>
            <Text style={setTextStyle()}>Mapped</Text>
            <Icon
              type="antdesign"
              name="checkcircle"
              size={14}
              style={styles.mappedIcon}
            />
          </div>
        );
      } else if (ticketCreated) {
        return (
          <div style={styles.tableCellContainerStatus}>
            <Text
              style={{
                color: theme.status.success,
                fontFamily: theme.fontConfig.boldItalic.fontFamily,
                fontSize: 13,
              }}
            >
              Ticket Created
              <Icon
                type="antdesign"
                name="checkcircle"
                size={14}
                style={styles.mappedIcon}
              />
            </Text>
            {currentRowData?.mappingErrorMessage &&
            !_.isEmpty(currentRowData?.mappingErrorMessage) ? (
              <Text
                style={{
                  color: theme.status.danger,
                  fontSize: 10,
                  ...theme.fontConfig.bold,
                  textAlign: 'right',
                }}
                numberOfLines={2}
              >
                {currentRowData?.mappingErrorMessage}
              </Text>
            ) : null}
          </div>
        );
      } else {
        return (
          <FindAndMapProduct
            onSelect={() => setActiveMappingRowData(currentRowData)}
            mappingData={currentRowData}
            setSelectedProduct={setSelectedProduct}
            onMappingSuccess={onMappingSuccess}
            mappedResponse={mappedResponse}
          />
        );
      }
    }
    if (type === 'pts') {
      return (
        <div style={{ ...styles.tableCellContainer, textAlign: 'center' }}>
          <Text style={setTextStyle()}>
            {currentRowData?.isMapped
              ? value !== 0
                ? `\u20B9 ${value}`
                : '-'
              : '-'}
          </Text>
        </div>
      );
    }
    if (type === 'currentStock') {
      return (
        <div
          style={{
            ...styles.tableCellContainer,
            textAlign: 'center',
            marginLeft: 45,
          }}
        >
          <Text style={setTextStyle()}>
            {currentRowData?.isMapped ? (value !== 0 ? value : '-') : '-'}
          </Text>
        </div>
      );
    }
    if (type === 'orderedQty' || type === 'packSize') {
      return (
        <div
          style={{
            ...styles.tableCellContainer,
            textAlign: 'center',
            marginLeft: 45,
          }}
        >
          <Text style={setTextStyle()}>{value}</Text>
        </div>
      );
    }
    if (type === 'moq') {
      return (
        <div
          style={{
            ...styles.tableCellContainer,
            textAlign: 'center',
            marginLeft: 45,
          }}
        >
          <Text style={setTextStyle()}>{value}</Text>
        </div>
      );
    }
    if (type === 'offer_free') {
      return (
        <div style={{ ...styles.tableCellContainerOffer, textAlign: 'center' }}>
          <Text style={setTextStyle()}>{value}</Text>
        </div>
      );
    }
    if (type === 'checkbox' && currentRowData) {
      return (
        <TouchableOpacity
          disabled={!currentRowData?.isMapped || !currentRowData?.unitQuantity}
          onPress={() => {
            if (checkedProducts.includes(currentRowData)) {
              setCheckedProducts(
                checkedProducts.filter(({ id }) => id !== currentRowData.id)
              );
            } else {
              setCheckedProducts([...checkedProducts, currentRowData]);
            }
          }}
          style={{
            paddingRight: 20,
            paddingLeft: 5,
          }}
        >
          <Image
            source={{
              uri:
                currentRowData?.isMapped &&
                checkedProducts.includes(currentRowData)
                  ? SVGS.Checked
                  : SVGS.DefaultCheck,
            }}
            style={{
              height: 15,
              width: 15,
            }}
          />
        </TouchableOpacity>
      );
    }
    if (type === 'skuCode' && !currentRowData?.isMapped) {
      return (
        <div style={styles.tableCellContainer}>
          <Text>-</Text>
        </div>
      );
    }
    return (
      <div style={styles.tableCellContainer}>
        <Text style={setTextStyle()}>{value}</Text>
      </div>
    );
  };

  const checkboxData = {
    checkboxIcon:
      checkedProducts?.length > 0
        ? checkedProducts?.length === dummyData?.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      const temp = dummyData
        ?.filter((x: any) => x?.id)
        ?.map((x: any) => x?.id);
      const tempRow = dummyData?.filter((x: any) => x?.id);
      if (checkedProducts?.length !== 0) {
        setSelectedIds([]);
        setSelectedRows([]);
        setCheckedProducts([])
      } else {
        setSelectedIds(temp);
        setSelectedRows(tempRow);
        setCheckedProducts(tempRow)
      }
    },
  };

  const columns = [
    {
      id: 'checkbox',
      Header: () => tableHeader('Checkbox'),
      accessor: (data: MappingData) => {
        return renderCellData('-', 'checkbox', data);
      },
      maxWidth: '3%',
    },
    {
      id: 'skuCode',
      Header: () => tableHeader('SKU Code'),
      accessor: (data: MappingData) => {
        return renderCellData(data.principalErpSku ?? '-', 'skuCode', data);
      },
      maxWidth: '100%',
    },
    {
      id: 'productTitle',
      Header: () => tableHeader('Product Title'),
      accessor: (data: MappingData) => {
        return renderCellData(
          data.principalProductName && data.isMapped
            ? data.principalProductName
            : '-',
          'productTitle'
        );
      },
      maxWidth: '100%',
    },
    {
      id: 'dtProductTitle',
      Header: () => tableHeader('DT Product Title'),
      accessor: (data: MappingData) => {
        return renderCellData(data.distributorProductName, 'dtProductTitle');
      },
      maxWidth: '100%',
    },
    {
      id: 'pts',
      Header: () => tableHeader('PTS'),
      accessor: (data: MappingData) => {
        return renderCellData(data.pts, 'pts', data);
      },
      maxWidth: '22%',
    },
    {
      id: 'currentStock',
      Header: () => tableHeader('Current Stock'),
      accessor: (data: MappingData) => {
        return renderCellData(data.currentStock, 'currentStock', data);
      },
      maxWidth: '12%',
    },
    {
      id: 'orderedQty',
      Header: () => tableHeader('Ordered Qty'),
      accessor: (data: MappingData) => {
        return renderCellData(data.unitQuantity ?? 0, 'orderedQty');
      },
      maxWidth: '8%',
    },
    // {
    //   id: 'moq',
    //   Header: () => tableHeader('MOQ'),
    //   accessor: (data: MappingData) => {
    //     return renderCellData(data.minQty, 'moq');
    //   },
    //   maxWidth: '5%',
    // },
    // {
    //   id: 'offer_free',
    //   Header: () => tableHeader('Offer / Free'),
    //   accessor: (data: MappingData) => {
    //     return renderCellData('-', 'offer_free');
    //   },
    //   maxWidth: '7%',
    // },
    // {
    //   id: 'packSize',
    //   Header: () => tableHeader('Pack Size'),
    //   accessor: (data: MappingData) => {
    //     return renderCellData(
    //       data.isMapped && data.packSize ? data.packSize : '-',
    //       'packSize',
    //       data
    //     );
    //   },
    //   maxWidth: '5%',
    // },
    {
      id: 'status',
      Header: () => tableHeader(''),
      accessor: (data: MappingData) => {
        return renderCellData(data.isMapped ?? false, 'status', data);
      },
      maxWidth: '100%',
    },
  ];

  const columnConfig = useAppSelector(getConfigByTableKey('productsMapping'));

  const columnsSet = useReactTableCell(
    columnConfig,
    () => ({}),
    '',
    () => ({}),
    SVGS.SortIcon,
    () => ({}),
    checkboxData,
  );

  useEffect(() => {
    const searchterm: string = searchTerm?.toLowerCase() ?? '';
    if (searchterm !== '') {
      if (selectedTab === 0) {
        setFilteredData(
          mappedResponse.filter((item) => {
            return (
              item.principalErpSku?.includes(searchterm) ||
              item.principalProductName?.toLowerCase()?.includes(searchterm) ||
              item.distributorProductName.toLowerCase().includes(searchterm)
            );
          })
        );
      } else if (selectedTab === 1) {
        setFilteredData(
          mappedProducts.filter((item) => {
            return (
              item.principalErpSku?.includes(searchterm) ||
              item.principalProductName?.toLowerCase()?.includes(searchterm) ||
              item.distributorProductName.toLowerCase().includes(searchterm)
            );
          })
        );
      } else {
        setFilteredData(
          unMappedData.filter((item) => {
            return (
              item.principalErpSku?.includes(searchterm) ||
              item.principalProductName?.toLowerCase()?.includes(searchterm) ||
              item.distributorProductName.toLowerCase().includes(searchterm)
            );
          })
        );
      }
    } else {
      if (selectedTab === 0) {
        setFilteredData(mappedResponse);
      } else if (selectedTab === 1) {
        setFilteredData(mappedProducts);
      } else {
        setFilteredData(unMappedData);
      }
    }
  }, [searchTerm, mappedResponse, unMappedData, selectedTab]);

  const createTicket = () => {
    createTicketAPI({
      sellerWorkspaceId: selectedPrincipal.sellerId,
      body: {
        poFileId: data[0]?.poFileId,
        poNumber: '',
        importSource: 'upload',
        parserType: 'C2D_ORDER',
        description: JSON.stringify(unMappedData),
        customerId: cfaView ? selectedCustomer?.id : '',
      },
    });
  };

  useEffect(() => {
    if (createTicketAPIResponse?.data) {
      if (createTicketAPIResponse?.data?.id) {
        setTicketModal(!ticketModal);
        setTicketCreated(true);
      }
    }
  }, [createTicketAPIResponse]);

  return (
    <>
      <CustomHeader
        left={['tabs', 'other']}
        right={['search']}
        tabs={{
          setSelectedTab: setSelectedTab,
          selectedTab: selectedTab,
          tabContent: tabs,
        }}
        search={{
          searchData: [],
          handleKeyEnter: () => {},
          showSearchCard: false,
          onCancelSearch: () => {},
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
          data={dummyData ?? []}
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
      <View style={[styles.table]}>
        <AllInclusiveTable
          columns={columnsSet}
          data={getRowCellDataMap(dummyData)}
        />
      </View>
      <Modal
        open={
          ticketModal || proceedToCartWarningModal || duplicateProductsModal
        }
        onClickClose={() =>
          ticketModal
            ? setTicketModal(!ticketModal)
            : duplicateProductsModal
            ? setDuplicateProductsModal(!duplicateProductsModal)
            : setProceedToCartWarningModal(!proceedToCartWarningModal)
        }
        modalContent={
          ticketModal
            ? renderTicketModal()
            : duplicateProductsModal
            ? renderDuplicateProductsModal()
            : renderAddToCartModal()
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
            {
              borderColor:
                !ticketCreated && unMappedData?.length > 0
                  ? '#5281B0'
                  : '#808285',
            },
          ]}
          onPress={createTicketAPIResponse?.isLoading ? () => {} : createTicket}
          disabled={!ticketCreated && unMappedData?.length > 0 ? false : true}
        >
          <Text
            style={[
              styles.ticketButtonText,
              {
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                color:
                  !ticketCreated && unMappedData?.length > 0
                    ? '#5281B0'
                    : '#808285',
              },
            ]}
          >
            {createTicketAPIResponse?.isLoading
              ? 'Please wait...'
              : 'Create Ticket for Unmapped Products'}
          </Text>
        </TouchableOpacity>
        <Button
          variant={'gradient'}
          disabled={!checkedProducts.length}
          text={
            addToCartAPIResponse?.isLoading ? 'Please wait...' : 'Add to Cart'
          }
          onPress={() => addToCartButton(true)}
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
    paddingRight: 10,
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
    padding: '3%',
    border: '1px solid #5281B0',
    borderRadius: 10,
    justifyContent: 'center',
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
    width: '48%',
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
    width: '48%',
  },
});
