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
  SearchDropDown,
} from '@zonofi/shared';
import { TouchableOpacity } from 'react-native';
import { Image, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  BatchSearchRequest,
  BatchSearchResponse,
  ErrorVariants,
  MappingData,
  MappingResponseRecord,
  ProductVariants,
  UpdateReturnLine,
  UploadReturnFileLine,
  UploadReturnFileResponse,
  dispatch,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getSelectedCustomerDetails,
  openCartModal,
  showToast,
  updateCartTab,
  updateHeaderVisible,
  useAppSelector,
  useBatchSearchMutation,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { CustomHeader } from '@zonofi/seller-design-system';
import _ from 'lodash';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { dummyLines, dummyResponse } from './dummyData';
import moment from 'moment';

export interface BatchNumberLookupListProps {
  uploadFileResponse: UploadReturnFileResponse;
  goBack: () => void;
  setUnMappedCount: (number: number) => void;
  unMappedCount: number;
  columnConfig: any;
  handleNavigate: (id: number, customerId: string) => void;
}

export const BatchNumberLookupList: React.FC<BatchNumberLookupListProps> = ({
  uploadFileResponse,
  goBack,
  setUnMappedCount,
  unMappedCount,
  columnConfig,
  handleNavigate
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [warningModal, setWarningModal] = useState(false);
  const [activeMappingRowData, setActiveMappingRowData] =
    useState<MappingData>();
  const [selectedTab, setSelectedTab] = useState(0);
  const [addToCartAPI, addToCartAPIResponse] =
    useUpdateActiveOrderItemMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [mappedResponse, setMappedResponse] = useState<UploadReturnFileLine[]>(
    []
  );
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [unMappedData, setUnMappedData] = useState<UploadReturnFileLine[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<ProductVariants>();
  const [sortDirection, setSortDirection] = useState(true);
  const searchTerm = useAppSelector(getSearchKey);
  const [filteredData, setFilteredData] = useState<UploadReturnFileLine[]>([]);
  const [checkedProducts, setCheckedProducts] = useState<MappingData[]>([]);
  const [sortBy, setSortBy] = useState('');
  const [searchBatchAPI, searchBatchAPIResponse] = useBatchSearchMutation();

  const customerId = useMemo(
    () => selectedCustomer?.id || selectedPrincipal?.inviteId,
    [selectedCustomer, selectedPrincipal?.inviteId]
  );

  const payload: BatchSearchRequest = {
    sellerWorkspace: selectedPrincipal?.sellerId,
    batchCodes: [],
    productVariantIds: [],
    includeProduct: true,
    includeInvoice: false,
    customerId: customerId,
    doPartialSearch: false,
  };

  const mappedProducts = useMemo(
    () =>
      mappedResponse?.filter(
        (item) => item?.productVariantId !== 0 && item?.batchId !== ''
      ),
    [mappedResponse]
  );

  useEffect(() => {
    // if (dummyResponse?.lines) {
    //   setMappedResponse(dummyResponse?.lines);
    // }
    if (uploadFileResponse?.lines) {
    setMappedResponse(uploadFileResponse?.lines);
    }
  }, [uploadFileResponse, dummyResponse]);

  useEffect(() => {
    if (mappedResponse) {
      const unmapped = mappedResponse?.filter(
        (x) => x.productVariantId === 0 && x.batchId === ''
      );
      setUnMappedCount(unmapped?.length);
      setUnMappedData(unmapped);
    }
  }, [mappedResponse]);

  const tabs = [
    `All (${mappedResponse?.length ?? 0})`,
    `Mapped (${mappedProducts.length})`,
    `Unmapped (${unMappedCount})`,
  ];

  // useEffect(() => {
  //   if (
  //     !addToCartAPIResponse?.isUninitialized &&
  //     addToCartAPIResponse?.isSuccess
  //   ) {
  //     dispatch(updateCartTab(OrderImportSourceEnum.UPLOAD));
  //     dispatch(openCartModal());
  //     dispatch(updateHeaderVisible(true));
  //     goBack();
  //   } else if (addToCartAPIResponse.isError) {
  //     dispatch(
  //       showToast({
  //         canDisplay: true,
  //         message:
  //           mappedResponse?.length === unMappedCount
  //             ? 'There are no mapped products'
  //             : !_.isEmpty((addToCartAPIResponse?.error as any)?.data?.message)
  //             ? (addToCartAPIResponse?.error as any)?.data?.message
  //             : 'Unable to add to cart at the moment',
  //         responseStatus: 'WARNING',
  //         type: ErrorVariants.WARNING,
  //       })
  //     );
  //   }
  // }, [addToCartAPIResponse]);

  // const addToCartButton = () => {
  //   setWarningModal(!warningModal);
  //   // if (unMappedCount > 0) {
  //   //   setWarningModal(!warningModal);
  //   //   return;
  //   // } else {
  //   //   addItemsToCart();
  //   // }
  // };

  // const addItemsToCart = () => {
  //   const lines: any = [];
  //   checkedProducts?.forEach((element: any) => {
  //     if (element?.isMapped && element?.unitQuantity !== 0) {
  //       lines.push({
  //         productVariantId: element?.productVariantId,
  //         quantity: element?.unitQuantity,
  //         poFileLineId: element?.id,
  //       });
  //     }
  //   });
  //   // addToCartAPI({
  //   //   body: {
  //   //     customerId: selectedPrincipal?.inviteId || selectedCustomer?.id,
  //   //     sellerWorkspaceId: selectedPrincipal?.sellerId,
  //   //     source: 'upload',
  //   //     poFileId: data[0]?.poFileId,
  //   //     lines: lines,
  //   //   },
  //   //   sellerWorkspaceId: selectedPrincipal?.sellerId,
  //   // });
  // };

  // const onMappingSuccess = (mappedData: MappingResponseRecord) => {
  //   const modifiedResponse = mappedResponse.map((x) => {
  //     if (x.id === activeMappingRowData?.id) {
  //       return {
  //         ...x,
  //         isMapped: true,
  //         productVariantId: mappedData.productVariantId,
  //         pts: (selectedProduct?.price ?? 0) / 100,
  //         principalErpSku: selectedProduct?.sku ?? '',
  //         principalProductName: selectedProduct?.name ?? '',
  //         minQty: selectedProduct?.minOrderQty ?? 0,
  //         currentStock: selectedProduct?.stock ?? 'NA',
  //       };
  //     } else {
  //       return x;
  //     } // Return x instead of e
  //   });
  //   setMappedResponse(modifiedResponse);
  // };

  // const renderWarningModal = () => {
  //   return (
  //     <View>
  //       <View style={styles.warningModalContentSectionOne}>
  //         <View style={styles.warningModalIconContainer}>
  //           <Image
  //             source={{ uri: SVGS.WarningSymbol }}
  //             style={{
  //               height: 100,
  //               width: 100,
  //             }}
  //           />
  //         </View>
  //         <View style={[styles.warningModalTitleContainer]}>
  //           <Text
  //             style={[
  //               styles.warningModalTitle,
  //               {
  //                 fontFamily: theme.fontConfig.semiBold.fontFamily,
  //                 color: theme.text.primary,
  //               },
  //             ]}
  //           >
  //             Warning!
  //           </Text>
  //         </View>
  //         <View style={[styles.warningModalDescriptionContainer, {}]}>
  //           <Text
  //             style={[
  //               styles.warningModalDescription,
  //               {
  //                 fontFamily: theme.fontConfig.regular.fontFamily,
  //                 color: theme.text.primary,
  //               },
  //             ]}
  //           >
  //             {`The bot is unable to find ${unMappedCount} Batch Id(s), so it cannot be included in the returns. However, you can still proceed with creating the return order.`}
  //           </Text>
  //         </View>
  //       </View>
  //       <View style={styles.warningModalButtonContainer}>
  //         <TouchableOpacity
  //           style={[styles.warningModalReturnButton]}
  //           onPress={() => {
  //             setWarningModal(!warningModal);
  //           }}
  //         >
  //           <Text
  //             style={[
  //               styles.ticketButtonText,
  //               {
  //                 fontFamily: theme.fontConfig.semiBold.fontFamily,
  //                 color: theme.text.primary,
  //               },
  //             ]}
  //           >
  //             Change Batch Id
  //           </Text>
  //         </TouchableOpacity>
  //         <Button
  //           variant={'gradient'}
  //           text={
  //             addToCartAPIResponse?.isLoading
  //               ? 'Please wait...'
  //               : 'Proceed to Review'
  //           }
  //           onPress={addItemsToCart}
  //           gradientColors={Object.values(theme.gradientButton)}
  //           textStyle={[
  //             {
  //               fontFamily: theme.fontConfig.medium.fontFamily,
  //               color: colors.white.color,
  //             },
  //             { ...styles.warningModalButton },
  //           ]}
  //           outerStyle={styles.warningModalButtonOuterStyle}
  //         />
  //       </View>
  //     </View>
  //   );
  // };

  // useEffect(() => {
  //   const searchterm: string = searchTerm?.toLowerCase() ?? '';
  //   if (searchterm !== '') {
  //     if (selectedTab === 0) {
  //       setFilteredData(
  //         mappedResponse.filter((item) => {
  //           return (
  //             item.principalErpSku?.includes(searchterm) ||
  //             item.principalProductName?.toLowerCase()?.includes(searchterm) ||
  //             item.distributorProductName.toLowerCase().includes(searchterm)
  //           );
  //         })
  //       );
  //     } else {
  //       setFilteredData(
  //         unMappedData.filter((item) => {
  //           return (
  //             item.principalErpSku?.includes(searchterm) ||
  //             item.principalProductName?.toLowerCase()?.includes(searchterm) ||
  //             item.distributorProductName.toLowerCase().includes(searchterm)
  //           );
  //         })
  //       );
  //     }
  //   } else {
  //     if (selectedTab === 0) {
  //       setFilteredData(mappedResponse);
  //     } else {
  //       setFilteredData(unMappedData);
  //     }
  //   }
  // }, [searchTerm, mappedResponse, unMappedData, selectedTab]);

  useEffect(() => {
    if (selectedTab === 0) {
      setFilteredData(mappedResponse);
    } else if (selectedTab === 1) {
      setFilteredData(mappedProducts);
    } else {
      setFilteredData(unMappedData);
    }
  }, [mappedResponse, unMappedData, selectedTab]);

  const getRowCellDataMap = (filteredData: UploadReturnFileLine[]) => {
    return filteredData.map((item) => {
      let isMapped = false;
      let batchList: any[] = [
        // { id: '0', mainText: 'hello' },
        // { id: '1', mainText: 'hi' },
      ];
      if (item?.productVariantId !== 0 && item?.batchId !== '') {
        isMapped = true;
      }
      return {
        batchNumber: {
          list: batchList,
          selectedValue: {
            id: '-',
            mainText: item?.batchNumber,
          },
          onSelect: (id: number, selectedId: string) => {
            // handleSelect(id, selectedId, 'batch'),
          },
        },
        productTitle: isMapped
          ? [
              item?.productVariant?.name,
              <Text
                style={{
                  ...theme.fontConfig.regular,
                  color: colors.steelBlue.color,
                  textDecorationLine: 'underline',
                  fontSize: 12,
                }}
                onPress={() => {
                  // setProductId(item?.productVariant?.id);
                  // setOpenDrawer(true);
                }}
              >
                {item?.productVariant?.sku}
              </Text>,
            ]
          : ['-'],
        pts: isMapped ? getFormattedAmount(Number(item?.unitPrice)) : '-',
        expiryDate: isMapped
          ? moment(item?.expiryDate).format('DD/MM/YYYY')
          : '-',
        category:
          item?.category === 'Expired' ? (
            <Text style={{ color: colors.persianRed.color }}>
              {item?.category}
            </Text>
          ) : (
            item?.category
          ),
        returnQty: item?.quantity,
        status: isMapped ? (
          <>
            <Text
              style={{
                color: theme.status.success,
                fontFamily: theme.fontConfig.medium.fontFamily,
                fontSize: 13,
              }}
            >
              Mapped
            </Text>
            <Icon
              type="antdesign"
              name="checkcircle"
              size={14}
              style={styles.mappedIcon}
            />
          </>
        ) : (
          <>
            <Text
              style={{
                color: theme.status.danger,
                fontFamily: theme.fontConfig.medium.fontFamily,
                fontSize: 13,
              }}
            >
              Batch Not Found
            </Text>
            <Icon
              type="ionicon"
              name="warning"
              size={14}
              style={styles.unMappedIcon}
            />
          </>
        ),
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    '',
    (value) => {},
    SVGS.SortIcon,
    () => {}
  );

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
                Batch Lookup Incomplete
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
                  marginLeft: 5,
                  ...theme.fontConfig.italic,
                  color: theme.text.primary,
                }}
              >
                Batch Lookup Completed
              </Text>
            </View>
          ),
        ]}
      />
      <View style={[styles.table]}>
        <AllInclusiveTable
          wrapperClassName="fixActionColumn"
          columns={columns}
          // data={getRowCellDataMap(uploadFileResponse?.lines ?? [])}
          data={getRowCellDataMap(filteredData ?? [])}
        />
      </View>
      {/* <Modal
        open={warningModal}
        onClickClose={() => setWarningModal(!warningModal)}
        modalContent={renderWarningModal()}
        customModalStyle={{
          width: '30%',
          padding: '2%',
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      /> */}
      <View style={[styles.buttons]}>
        <Button
          variant={'gradient'}
          text={
            addToCartAPIResponse?.isLoading
              ? 'Please wait...'
              : 'Proceed to Review'
          }
          onPress={() => handleNavigate(uploadFileResponse?.id, uploadFileResponse?.customerId)}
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

export default BatchNumberLookupList;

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
    width: '30%',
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
  unMappedIcon: {
    color: '#E85B49',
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
