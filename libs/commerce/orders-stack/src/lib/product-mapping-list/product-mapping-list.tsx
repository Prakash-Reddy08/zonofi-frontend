import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  Button,
  colors,
  Modal,
  ThemeContext,
  AllInclusiveTable,
  SHARED_SVGS,
  TogglePopUp,
  Strings,
} from '@zonofi/shared';
import { TouchableOpacity } from 'react-native';
import { Image, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  OrderImportSourceEnum,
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
  getToken,
  MappingEventResponse,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import FindAndMapProduct from '../find-and-map-product/find-and-map-product';
import { CustomHeader } from '@zonofi/seller-design-system';
import _, { isArray } from 'lodash';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { fetchEventSource } from '@microsoft/fetch-event-source';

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
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [unmappedWarning, setUnmappedWarning] = useState(false);
  const [duplicateWarning, setDuplicateWarning] = useState(false);
  const [deleteWarning, setDeleteWarning] = useState(false);
  const [duplicateCount, setDuplicateCount] = useState(0);

  const [ticketModal, setTicketModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);
  const [addToCartAPI, addToCartAPIResponse] =
    useUpdateActiveOrderItemMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [mappedResponse, setMappedResponse] = useState<MappingData[]>([]);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [unMappedData, setUnMappedData] = useState<MappingData[]>([]);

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
  const accessToken = useAppSelector(getToken);

  const mappedProducts = useMemo(
    () => mappedResponse?.filter((product) => product.isMapped),
    [mappedResponse]
  );

  // const getSequence = (sequenceNumber: any, array: MappingData[]) => {
  //   const sequence = Number(sequenceNumber);
  //   const isZero = array.find((item: any) => item.sequence === 0);
  //   if (isZero) {
  //     return sequence + 1;
  //   }
  //   return sequence;
  // };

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
            quantity: x?.quantity,
          };
        })
      );
    }
  }, [data]);

  const getRowCellDataMap = (list: MappingData[]) => {
    return list.map((item: MappingData, index: number) => {
      return {
        sequence: {
          title: item?.sequence?.toString()
            ? (item?.sequence + 1).toString()
            : '-',
          image: (
            <TouchableOpacity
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
              : '-',
          isHyperLink: true,
        },
        productTitle:
          item?.principalProductName && item?.isMapped
            ? item?.principalProductName
            : '-',
        dtProductTitle: item?.distributorProductName
          ? item?.distributorProductName
          : '-',
        pts: item?.isMapped
          ? item?.pts !== 0
            ? `${Number(item?.pts).toFixed(2)}`
            : '-'
          : '-',
        currentStock: item?.isMapped
          ? item?.currentStock !== 0
            ? item?.currentStock
            : '-'
          : '-',
        uploadedQty: item?.quantity || '-',
        orderedQty: item?.isMapped ? (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginRight: item?.quantity !== item?.unitQuantity ? -15 : 0,
            }}
          >
            <Text>{item?.unitQuantity || '-'}</Text>
            {item?.quantity !== item?.unitQuantity && (
              <TogglePopUp
                heading={Strings.ORDER_QUANTITY_MODIFIED}
                value={`System automatically adjusted the quantity from ${
                  item?.quantity
                    ? item?.quantity > 0
                      ? item?.quantity
                      : '-'
                    : '-'
                } to ${
                  item?.unitQuantity
                } as the product failed to meet the minimum order quantity.`}
                color={'#ca3530'}
                headingStyles={{ color: '#808285', fontSize: 10, marginTop: 6 }}
                contentStyles={{
                  fontSize: 15,
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  width: 240,
                  marginTop: 8,
                }}
              />
            )}
          </View>
        ) : (
          '-'
        ),
        packSize: item?.packing ? item?.packing : '-',
        status: renderCellData(item, index),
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
          message: 'Something went wrong',
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
      setShowWarningModal(false);
    }
  }, [addToCartAPIResponse]);

  const handleDeleteProducts = () => {
    let poFileLineIds: any = [];
    checkedProducts?.forEach((element: MappingData) => {
      poFileLineIds.push(element?.id);
    });
    setDeleteWarning(true);
    setShowWarningModal(true);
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

  const addToCartButton = () => {
    const PVIds: any = [];
    checkedProducts?.forEach((element: MappingData) =>
      element?.productVariantId !== null && element?.productVariantId !== 0
        ? PVIds.push(element?.productVariantId)
        : null
    );
    if (new Set(PVIds).size !== PVIds.length) {
      setDuplicateCount(PVIds.length - new Set(PVIds).size);
    }
    if (unMappedCount > 0 && new Set(PVIds).size !== PVIds.length) {
      setUnmappedWarning(true);
      setDuplicateWarning(true);
      setShowWarningModal(true);
    } else if (unMappedCount > 0) {
      setUnmappedWarning(true);
      setShowWarningModal(true);
    } else if (new Set(PVIds).size !== PVIds.length) {
      setDuplicateWarning(true);
      setShowWarningModal(true);
    } else {
      addItemsToCart();
    }
  };

  const addItemsToCart = () => {
    const lines: any = [];
    checkedProducts?.forEach((element: MappingData) => {
      if (element?.isMapped && element?.unitQuantity !== 0) {
        lines.push({
          productVariantId: element?.productVariantId,
          quantity: element?.unitQuantity,
          poFileLineId: element?.id,
        });
      }
    });
    if (lines?.length > 0) {
      addToCartAPI({
        body: {
          customerId: selectedPrincipal?.inviteId || selectedCustomer?.id,
          sellerWorkspaceId: selectedPrincipal?.sellerId,
          source: 'upload',
          poFileId: data[0]?.poFileId,
          lines: lines,
        },
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        isDispatchPOFile: true,
      });
    } else {
      dispatch(updateCartTab(OrderImportSourceEnum.UPLOAD));
      dispatch(openCartModal());
      dispatch(updateHeaderVisible(true));
      goBack();
    }
  };

  const onMappingSuccess = (
    manualMappingResponse: MappingResponseRecord,
    selectedProduct: ProductVariants,
    activeMappingRowData: MappingData
  ) => {
    const modifiedResponse = mappedResponse.map((x) => {
      if (x.id === activeMappingRowData?.id) {
        return {
          ...x,
          isMapped: true,
          productVariantId: manualMappingResponse.productVariantId,
          pts: (selectedProduct?.price ?? 0) / 100,
          principalErpSku: selectedProduct?.sku ?? '',
          principalProductName: selectedProduct?.name ?? '',
          minQty: selectedProduct?.minOrderQty ?? 0,
          currentStock: selectedProduct?.stock ?? 'NA',
          unitQuantity: manualMappingResponse?.unitQuantity,
          packSize: selectedProduct?.packSize.toString() ?? '',
          packing: manualMappingResponse?.packing ?? '0',
          //@ts-ignore
          quantity: activeMappingRowData?.quantity,
        };
      } else {
        return x;
      } // Return x instead of e
    });
    setMappedResponse(modifiedResponse);
  };

  const onDeletionSuccess = () => {
    setMappedResponse(
      mappedResponse.filter((item) => !checkedProducts.includes(item))
    );
    dispatch(
      showToast({
        message: 'Product(s) deleted successfully!',
        type: ErrorVariants.SUCCESS,
        canDisplay: true,
        responseStatus: 'success',
      })
    );
    setCheckedProducts([]);
    closeWarningModal();
  };

  const closeWarningModal = () => {
    setUnmappedWarning(false);
    setDuplicateWarning(false);
    setDeleteWarning(false);
    setShowWarningModal(false);
  };

  const renderWarningModal = (content: {
    description: string;
    btnLeftText: string;
    btnLeftOnClick: any;
    btnRightText: string;
    btnRightOnClick: any;
  }) => {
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
              {content.description}
            </Text>
          </View>
        </View>
        <View style={styles.warningModalButtonContainer}>
          <TouchableOpacity
            style={[styles.warningModalReturnButton]}
            onPress={content.btnLeftOnClick}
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
              {content.btnLeftText}
            </Text>
          </TouchableOpacity>
          <Button
            variant={'gradient'}
            text={content.btnRightText}
            onPress={content.btnRightOnClick}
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

  const getModalContent = () => {
    if (unmappedWarning && duplicateWarning) {
      return renderWarningModal({
        description: `Duplicate SKUs & ${unMappedCount} unmapped products are found. Do you still want to proceed?`,
        btnLeftText: 'Cancel',
        btnLeftOnClick: closeWarningModal,
        btnRightText: addToCartAPIResponse?.isLoading
          ? 'Please wait...'
          : 'Proceed to Cart',
        btnRightOnClick: addItemsToCart,
      });
    }
    if (unmappedWarning) {
      return renderWarningModal({
        description: `${unMappedCount} products are unmapped. Do you still want to proceed to cart?`,
        btnLeftText: 'Map Products',
        btnLeftOnClick: closeWarningModal,
        btnRightText: addToCartAPIResponse?.isLoading
          ? 'Please wait...'
          : 'Proceed to Cart',
        btnRightOnClick: addItemsToCart,
      });
    }
    if (duplicateWarning) {
      return renderWarningModal({
        description: "Duplicate SKU's found. We will be deleting them.",
        btnLeftText: 'Cancel',
        btnLeftOnClick: closeWarningModal,
        btnRightText: addToCartAPIResponse?.isLoading
          ? 'Please wait...'
          : 'Proceed',
        btnRightOnClick: addItemsToCart,
      });
    }
    if (deleteWarning) {
      return renderWarningModal({
        description: 'Are you sure you want to delete the selected products?',
        btnLeftText: 'Cancel',
        btnLeftOnClick: closeWarningModal,
        btnRightText: deleteProductsResponse?.isLoading
          ? 'Please Wait...'
          : 'Confirm',
        btnRightOnClick: deleteSelectedProducts,
      });
    }
    return <></>;
  };

  const renderCellData = (currentRowData: MappingData, index: number) => {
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
        <View>
          <FindAndMapProduct
            key={index}
            mappingData={currentRowData}
            isMapped={currentRowData?.isMapped}
            onMappingSuccess={onMappingSuccess}
            mappedResponse={mappedResponse}
          />
          <View style={[{ flexDirection: 'row', justifyContent: 'flex-end' }]}>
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
        <View style={[styles.tableCellContainerStatus]}>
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
          key={index}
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
    } else if (sortBy === 'orderedQty') {
      const orderedQty = filteredData?.filter(
        (x: MappingData) => x?.quantity !== x?.unitQuantity
      );
      const uploadedQty = filteredData?.filter(
        (x: MappingData) => x?.quantity === x?.unitQuantity
      );
      if (sortDirection === 'ASC') {
        sortedData = [...uploadedQty, ...orderedQty];
      } else {
        sortedData = [...orderedQty, ...uploadedQty];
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
    SHARED_SVGS.SortIcon,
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

  useEffect(() => {
    let ctrl = new AbortController();
    const fetchData = async () => {
      console.log('establishing connection');
      try {
        await fetchEventSource(
          getConfigValue('API_ENDPOINT') +
            'hub/communication-v2/api/sse/listen' +
            '&sellerWorkspaceId=' +
            selectedPrincipal?.sellerId,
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
              console.log('event.data: ', event?.data);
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
                  const modifiedResponse = [...mappedResponse];
                  eventData?.forEach((obj) => {
                    const indexToUpdate = mappedResponse?.findIndex(
                      (x) => x.id === obj?.id
                    );
                    if (indexToUpdate !== -1) {
                      modifiedResponse[indexToUpdate] = {
                        ...modifiedResponse[indexToUpdate],
                        isMapped: obj?.isMapped,
                        productVariantId: obj?.productVariantId,
                        pts: Number(obj?.pts) / 100,
                        principalErpSku: obj?.principalErpSku ?? '',
                        principalProductName: obj?.principalProductName ?? '',
                        minQty: obj?.minQty ?? 0,
                        currentStock: obj?.currentStock ?? 'NA',
                        unitQuantity: obj?.unitQuantity,
                        packSize: obj?.packing?.toString() ?? '',
                        packing: obj?.packing ?? '0',
                        quantity: obj?.quantity,
                      };
                    }
                  });
                  setMappedResponse(modifiedResponse);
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
    fetchData();
    return () => {
      console.log('aborting connection');
      ctrl.abort();
    };
  }, [mappedResponse]);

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
          wrapperClassName="fixActionColumn"
          minHeight={'77vh'}
          maxHeight={'77vh'}
        />
      </View>
      <Modal
        open={showWarningModal}
        onClickClose={closeWarningModal}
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
          onPress={addToCartButton}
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

import EStyleSheet from 'react-native-extended-stylesheet';
import { getConfigValue } from '@zonofi/common';

const styles = EStyleSheet.create({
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
