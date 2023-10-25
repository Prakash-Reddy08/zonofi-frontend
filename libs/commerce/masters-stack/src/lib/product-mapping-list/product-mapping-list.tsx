import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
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
  useDeletePoFileMutation,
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
  const [showProceedToCartWarningModal, setProceedToCartWarningModal] =
    useState(false);
  const [showDuplicateProductsModal, setDuplicateProductsModal] =
    useState(false);
  const [showDeleteConfirmModal, setDeleteConfirmModal] = useState(false);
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

  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');

  const searchTerm = useAppSelector(getSearchKey);
  const [filteredData, setFilteredData] = useState<MappingData[]>([]);
  const [checkedProducts, setCheckedProducts] = useState<MappingData[]>([]);

  const [deleteProducts, deleteProductsResponse] = useDeletePoFileMutation();

  const [selectedIds, setSelectedIds] = useState<UploadOrderFileResponse[]>([]);
  const [selectedRows, setSelectedRows] = useState<UploadOrderFileResponse[]>(
    []
  );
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

  const getSequence = (sequenceNumber: any, array: MappingData[]) => {
    const sequence = Number(sequenceNumber);
    const isZero = array.find((item: any) => item.sequence === 0);
    if (isZero) {
      return sequence + 1;
    }
    return sequence;
  };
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
            packing: x?.packing,
            sequence: x?.sequence,
          };
        })
      );
    }
  }, [data]);

  const getRowCellDataMap = (list: MappingData[]) => {
    return list.map((item: MappingData) => {
      return {
        sequence: {
          title: item?.sequence?.toString()
            ? getSequence(item?.sequence, list)
            : '-',
          image: (
            <TouchableOpacity
              disabled={!item?.unitQuantity}
              onPress={() => {
                if (checkedProducts.includes(item)) {
                  setCheckedProducts(
                    checkedProducts.filter(({ id }) => id !== item.id)
                  );
                } else {
                  setCheckedProducts([...checkedProducts, item]);
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <Image
                source={{
                  uri: checkedProducts.includes(item)
                    ? SVGS.Checked
                    : SVGS.DefaultCheck,
                }}
                style={{
                  height: 15,
                  width: 15,
                }}
              />
            </TouchableOpacity>
          ),
        },
        skuCode: {
          title:
            item?.principalErpSku && item?.isMapped
              ? item?.principalErpSku
              : '',
          isHyperLink: true,
        },
        productTitle:
          item.principalProductName && item.isMapped
            ? item?.principalProductName
            : '-',
        dtProductTitle: item?.distributorProductName
          ? item?.distributorProductName
          : '-',
        pts: item?.isMapped
          ? item?.pts !== 0
            ? `\u20B9 ${item?.pts}`
            : '-'
          : '-',
        currentStock: item?.isMapped
          ? item?.currentStock !== 0
            ? item?.currentStock
            : '-'
          : '-',
        orderedQty: item.unitQuantity ? item.unitQuantity : '-',
        packSize: item?.packing ? item?.packing : '-',
        status: renderCellData(item),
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

  const handleDeleteProducts = () => {
    let poFileLineIds: any = [];
    checkedProducts?.forEach((element: MappingData) => {
      poFileLineIds.push(element?.id);
    });
    setDeleteConfirmModal(true);
    // setModalContent(renderDeleteConfirmModal);
  };

  const deleteSelectedProducts = () => {
    let poFileLineIds: any = [];
    checkedProducts?.forEach((element: MappingData) => {
      poFileLineIds.push(element?.id);
    });
    deleteProducts({
      workspaceId: selectedPrincipal.sellerId,
      customerId: selectedPrincipal?.inviteId || selectedCustomer.id,
      //@ts-ignore
      poFileId: data[0]?.poFileId,
      poFileLineIds: poFileLineIds,
    });
  };

  const addToCartButton = (checkUnmapped: boolean) => {
    if (checkUnmapped && unMappedCount > 0 && !ticketCreated) {
      setProceedToCartWarningModal(true);
      // setModalContent(renderAddToCartModal);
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
      // setModalContent(renderDuplicateProductsModal);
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

  const onMappingSuccess = (
    mappedData: MappingResponseRecord,
    selectedProduct: ProductVariants
  ) => {
    const modifiedResponse = mappedResponse.map((x) => {
      if (x.id === activeMappingRowData?.id) {
        let quantity = Math.max(
          x.unitQuantity || 0,
          selectedProduct?.minOrderQty || 0
        );

        quantity =
          Math.ceil(quantity / (selectedProduct?.packSize || 1)) *
          (selectedProduct?.packSize || 1);

        return {
          ...x,
          isMapped: true,
          productVariantId: mappedData.productVariantId,
          pts: (selectedProduct?.price ?? 0) / 100,
          principalErpSku: selectedProduct?.sku ?? '',
          principalProductName: selectedProduct?.name ?? '',
          minQty: selectedProduct?.minOrderQty ?? 0,
          currentStock: selectedProduct?.stock ?? 'NA',
          unitQuantity: quantity,
          packSize: selectedProduct?.packSize.toString() ?? '',
        };
      } else {
        return x;
      } // Return x instead of e
    });
    setMappedResponse(modifiedResponse);
  };

  const onDeletionSuccess = () => {
    const deletedProducts: MappingData[] = [];
    checkedProducts?.forEach((element: MappingData) => {
      if (element?.unitQuantity !== 0) {
        deletedProducts.push(element);
      }
    });
    dispatch(
      showToast({
        message: 'Product(s) deleted successfully!',
        type: ErrorVariants.SUCCESS,
        canDisplay: true,
        responseStatus: 'success',
      })
    );
    setMappedResponse(
      mappedResponse.filter((item) => !deletedProducts.includes(item))
    );
    setCheckedProducts([]);
    setDeleteConfirmModal(false);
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
              setProceedToCartWarningModal(false);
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
              setDuplicateProductsModal(false);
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
  const renderDeleteConfirmModal = () => {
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
              {`Are you sure you want to delete the selected products?`}
            </Text>
          </View>
        </View>
        <View style={[styles.warningModalButtonContainer]}>
          <TouchableOpacity
            style={[styles.warningModalReturnButton]}
            onPress={() => setDeleteConfirmModal(false)}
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
            variant="plain"
            text={
              deleteProductsResponse?.isLoading ? 'Please Wait...' : 'Confirm'
            }
            outerStyle={[
              styles.warningModalButtonOuterStyle,
              { opacity: !checkedProducts.length ? 0.5 : 1 },
            ]}
            textStyle={[
              {
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                color: colors.white.color,
              },
            ]}
            plainColor={theme.status.danger}
            onPress={deleteSelectedProducts}
            isLoading={false}
            disabled={!checkedProducts.length}
          />
        </View>
      </View>
    );
  };

  const getModalContent = () => {
    if (showProceedToCartWarningModal) {
      return renderAddToCartModal();
    } else if (showDuplicateProductsModal) {
      return renderDuplicateProductsModal();
    } else if (showDeleteConfirmModal) {
      return renderDeleteConfirmModal();
    }
    return <></>;
  };

  const renderCellData = (currentRowData?: MappingData) => {
    const setTextStyle = () => {
      if (currentRowData?.isMapped) {
        return {
          color: theme.status.success,
          fontFamily: theme.fontConfig.medium.fontFamily,
          fontSize: 10,
        };
      } else {
        return {
          color: theme.text.primary,
          fontFamily: theme.fontConfig.regular.fontFamily,
        };
      }
    };

    if (currentRowData?.isMapped) {
      return (
        <View style={{ flexDirection: 'column' }}>
          <FindAndMapProduct
            onSelect={() => setActiveMappingRowData(currentRowData)}
            mappingData={currentRowData}
            isMapped={currentRowData?.isMapped}
            onMappingSuccess={onMappingSuccess}
            mappedResponse={mappedResponse}
          />
          <View
            style={[
              styles.tableCellContainerStatus,
              { flexDirection: 'row', marginTop: -13, marginLeft: 55 },
            ]}
          >
            <Text style={setTextStyle()}>Mapped</Text>
            <Icon
              type="antdesign"
              name="checkcircle"
              size={12}
              style={styles.mappedIcon}
            />
          </View>
        </View>
      );
    } else if (ticketCreated) {
      return (
        <View style={[styles.tableCellContainerStatus, { marginLeft: 55 }]}>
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
        </View>
      );
    } else {
      return (
        <FindAndMapProduct
          onSelect={() => setActiveMappingRowData(currentRowData)}
          mappingData={currentRowData}
          onMappingSuccess={onMappingSuccess}
          mappedResponse={mappedResponse}
        />
      );
    }
  };

  const checkboxData = useMemo(() => {
    return {
      checkboxIcon:
        checkedProducts?.length > 0
          ? checkedProducts?.length === filteredData?.length
            ? SVGS.Checked
            : SVGS.Neutral
          : SVGS.DefaultCheck,
      handleCheckboxClick: () => {
        const temp = filteredData
          ?.filter((x: any) => x?.id)
          ?.map((x: any) => x?.id);
        const tempRow = filteredData?.filter((x: any) => x?.id);
        if (checkedProducts?.length !== 0) {
          setSelectedIds([]);
          setSelectedRows([]);
          setCheckedProducts([]);
        } else {
          setSelectedIds(temp);
          setSelectedRows(tempRow);
          setCheckedProducts(tempRow);
        }
      },
    };
  }, [checkedProducts, selectedTab]);

  const columnConfig = useAppSelector(getConfigByTableKey('productsMapping'));

  const sorter = (
    sortBy: string,
    sortDirection: string,
    filteredData: MappingData[]
  ) => {
    let sortedData = filteredData;
    if (sortBy === 'pts') {
      if (sortDirection === 'ASC') {
        sortedData = filteredData.sort((a, b) => Number(a.pts) - Number(b.pts));
      } else {
        sortedData = filteredData.sort((a, b) => Number(b.pts) - Number(a.pts));
      }
    } else if (sortBy === 'currentStock') {
      if (sortDirection === 'ASC') {
        sortedData = filteredData.sort(
          (a, b) => Number(a.currentStock) - Number(b.currentStock)
        );
      } else {
        sortedData = filteredData.sort(
          (a, b) => Number(b.currentStock) - Number(a.currentStock)
        );
      }
    } else if (sortBy === 'sequence') {
      if (sortDirection === 'ASC') {
        sortedData = filteredData.sort(
          (a, b) => Number(a.sequence) - Number(b.sequence)
        );
      } else {
        sortedData = filteredData.sort(
          (a, b) => Number(b.sequence) - Number(a.sequence)
        );
      }
    }
    return sortedData;
  };

  useEffect(() => {
    setFilteredData(sorter(sortBy, sortDirection, filteredData));
  }, [sortDirection, sortBy]);

  const columnsSet = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    () => ({}),
    checkboxData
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
              item.distributorProductName?.toLowerCase().includes(searchterm)
            );
          })
        );
      } else if (selectedTab === 1) {
        setFilteredData(
          mappedProducts.filter((item) => {
            return (
              item.principalErpSku?.includes(searchterm) ||
              item.principalProductName?.toLowerCase()?.includes(searchterm) ||
              item.distributorProductName?.toLowerCase().includes(searchterm)
            );
          })
        );
      } else {
        setFilteredData(
          unMappedData.filter((item) => {
            return (
              item.principalErpSku?.includes(searchterm) ||
              item.principalProductName?.toLowerCase()?.includes(searchterm) ||
              item.distributorProductName?.toLowerCase().includes(searchterm)
            );
          })
        );
      }
    } else {
      if (selectedTab === 0) {
        setCheckedProducts([]);
        setFilteredData(mappedResponse);
      } else if (selectedTab === 1) {
        setCheckedProducts([]);
        setFilteredData(mappedProducts);
      } else {
        setCheckedProducts([]);
        setFilteredData(unMappedData);
      }
    }
  }, [searchTerm, mappedResponse, unMappedData, selectedTab]);

  const createTicket = () => {
    createTicketAPI({
      sellerWorkspaceId: selectedPrincipal.sellerId,
      body: {
        poFileId: data[0]?.poFileId || '',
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

  useEffect(() => {
    if (deleteProductsResponse?.error) {
      dispatch(
        showToast({
          message: `Something went wrong! Products deletion failed`,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    } else if (
      deleteProductsResponse?.data &&
      deleteProductsResponse?.data?.success
    ) {
      onDeletionSuccess();
    }
  }, [deleteProductsResponse]);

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
        search={{}}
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
        <AllInclusiveTable
          columns={columnsSet}
          data={getRowCellDataMap(sorter(sortBy, sortDirection, filteredData))}
        />
      </View>
      <Modal
        open={
          ticketModal ||
          showDuplicateProductsModal ||
          showProceedToCartWarningModal ||
          showDeleteConfirmModal
        }
        onClickClose={() =>
          ticketModal
            ? setTicketModal(!ticketModal)
            : showDuplicateProductsModal
            ? setDuplicateProductsModal(!showDuplicateProductsModal)
            : showProceedToCartWarningModal
            ? setProceedToCartWarningModal(!showProceedToCartWarningModal)
            : setDeleteConfirmModal(!showDeleteConfirmModal)
        }
        modalContent={getModalContent()}
        customModalStyle={{
          width: '30%',
          padding: '2%',
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
      <View style={[styles.buttons]}>
        {/* <TouchableOpacity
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
        </TouchableOpacity> */}

        <Button
          variant="plain"
          text={
            deleteProductsResponse?.isLoading
              ? 'Please Wait...'
              : 'Delete Selected Products'
          }
          outerStyle={[
            styles.ticketButton,
            { opacity: !checkedProducts.length ? 0.5 : 1 },
          ]}
          textStyle={[
            {
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: colors.white.color,
            },
          ]}
          plainColor={theme.status.danger}
          onPress={handleDeleteProducts}
          isLoading={false}
          disabled={!checkedProducts.length}
        />
        <Button
          variant={'gradient'}
          disabled={!checkedProducts.length}
          text={
            addToCartAPIResponse?.isLoading
              ? 'Please wait...'
              : 'Proceed to Cart'
          }
          onPress={() => addToCartButton(true)}
          gradientColors={Object.values(theme.gradientButton)}
          textStyle={[
            {
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: colors.white.color,
            },
          ]}
          outerStyle={{
            ...styles.addToCartOuterStyle,
            opacity: !checkedProducts.length ? 0.5 : 1,
          }}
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
    // paddingVertical: '1%',
    // border: '1px solid #5281B0',
    // borderRadius: 10,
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
