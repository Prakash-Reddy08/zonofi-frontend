import React, { useContext, useEffect, useState, useMemo } from 'react';
import {
  getFormattedAmount,
  LinearGradientCard,
  ThemeContext,
  getSelectedFilterIds,
  CUSTOMER_COMMERCE_APP_ROUTES,
  CFA_COMMERCE_ROUTES_VARIABLES,
  TableSkeleton,
  CFA_COMMERCE_APP_ROUTES,
  ErrorVariants,
  Modal,
  Button,
  colors,
  SHARED_SVGS,
  getConfigValue,
  ListInputItemOptions,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  dispatch,
  updateHeaderVisible,
  useGetTrackPODetailsMutation,
  getConfigByTableKey,
  updateColumnToggleState,
  getAppliedFilters,
  useLazyDownloadPODetailsQuery,
  addListInputItems,
  clearAppliedFilter,
  getSearchKey,
  POLines,
  updateSearchKey,
  updateSearchActive,
  useLazyDownloadPOFileDetailsQuery,
  EditLineData,
  useUpdatePoFileMutation,
  showToast,
  getToken,
  MappingEventResponse,
  PoOrderDetailsResponse,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useLocation } from 'react-router-dom';
import LinearGradient from 'react-native-linear-gradient';
import {
  OrderDetailsHeader,
  PODetailsSearchCard,
  PoOrderDetailsList,
  PoOrderDetailsSummary,
  ProductDetailsDrawer,
} from '@zonofi/commerce-masters-stack';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _, { isArray, isEmpty } from 'lodash';
import {
  AppliedSmartFilterView,
  CustomHeader,
  Toast,
  ToastType,
} from '@zonofi/seller-design-system';
import moment from 'moment';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  Linking,
  View,
  Image,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { fetchEventSource } from '@microsoft/fetch-event-source';

export const PoOrderDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedTab = location.state && location.state.selectedTab;
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const [downloadPoFileDetails, downloadPoFileResponse] =
    useLazyDownloadPOFileDetailsQuery();
  const [editableData, setEditableData] = useState<EditLineData[]>([]);
  const [updatePOFileLine, updatePOFileResponse] = useUpdatePoFileMutation();
  const [errorMessage, setErrorMessage] = useState('');
  const [toast, setToast] = useState(false);
  const [activeModalType, setActiveModalType] = useState('');
  const [showWarningModal, setShowWarningModal] = useState(false);

  const [selectedProductId, setSelectedProductId] = useState('');
  const [isOpen, setIsOpen] = React.useState(false);

  const workspaceId = principalWorkspaceDetails?.sellerId;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('sequence');

  const selectedPrincipalName = principalWorkspaceDetails.spaceName;

  const [fetch, response] = useGetTrackPODetailsMutation();
  const [fetchLoadedData] = useGetTrackPODetailsMutation();
  const [summaryData, setSummaryData] = useState<PoOrderDetailsResponse>();
  const [download, downloadResponse] = useLazyDownloadPODetailsQuery();
  const searchKey = useAppSelector(getSearchKey);

  const [filteredData, setFilteredData] = useState<POLines[]>([]);
  const [filterEmpty, setFilterEmpty] = useState(false);
  const loggedInUserType = useGetLoggedInUserType();
  const [updatedData, setUpdatedData] = useState<{
    poFileLineId: string;
    updatedLine: EditLineData;
    actionType: string;
  }>();

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      case 'MAPPED':
      case 'MAPPING':
        return 'DRAFT';
      default:
        return status;
    }
  };

  const isEditable =
    !response?.data?.lines?.every((x) => x?.refOrderNumberL) &&
    loggedInUserType === 'cfa';

  const columnKey =
    loggedInUserType === 'cfa'
      ? isEditable
        ? 'cfaTrackPODetails'
        : 'cfaTrackPODetailsDefault'
      : 'customerTrackPODetails';

  const columnConfig = useAppSelector(getConfigByTableKey(columnKey));

  const poFileId =
    loggedInUserType === 'cfa'
      ? location?.pathname?.split('/')[4]
      : location?.pathname?.split('/')[6];

  const goBack = () => {
    if (loggedInUserType === 'distributor') {
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method(selectedPrincipalName),
        {
          state: location.state,
        }
      );
    } else if (loggedInUserType === 'cfa') {
      navigate(CFA_COMMERCE_APP_ROUTES.ORDERS_LIST, {
        state: location.state,
      });
    }
  };
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const onSaveChanges = () => {
    const newLines = editableData?.filter((x) => x?.isEdited);
    const updatedLines = [];
    newLines
      ?.filter((item) => item?.isEdited)
      ?.forEach((line) => {
        const lineData = {
          quantity: line?.newQty,
          poFileLineId: line?.poFileLineId ?? '',
          ...(line?.orderId && { orderId: line?.orderId}),
        };
 
        if (line?.remapped) {
          updatedLines?.push({
            ...lineData,
            distributorProductName: line?.distributorProductName,
            principleProductName: line?.productTitle?.text,
            distributorErpSku: line?.distributorErpSku,
            principalErpSku: line?.skuCode ?? '',
            ...(line?.productVariantId && { productVariantId: line?.productVariantId}),
          });
        } else if (line?.deleted ) {
          updatedLines?.push({
           ...lineData,
           quantity: '0',
          });
        } else {
          updatedLines?.push({
            ...lineData,
            ...(line?.productVariantId && { productVariantId: line?.productVariantId}),
          });
        }
      });

      console.log('validate', newLines, updatedLines)

    updatePOFileLine({
      inviteId: selectedPrincipal.sellerId,
      fetchPoDetails: false,
      body: {
        poFileId: response?.data?.pofileId,
        lines: updatedLines,
        customerId: location.state?.customerId,
        workpsaceId: selectedPrincipal.sellerId,
      },
    });
    setEditableData([]);
  };

  const getPayload = () => {
    return {
      workspaceId: workspaceId,
      body: {
        pofileId: poFileId,
        includeInvoice: true,
        includePromotion: true,
        includeTax: true,
        filter: {
          divisionIds: getSelectedIds(ListInputItemOptions.divisions),
          status: getSelectedIds(ListInputItemOptions.poOrderStatus),
          scheme: getSelectedIds(ListInputItemOptions.scheme)?.[0] ?? '',
          invoice: getSelectedIds(ListInputItemOptions.invoice)?.[0] ?? '',
          orderNumber: getSelectedIds(ListInputItemOptions.orderNumber),
        },
        searchKey: '',
        sortBy,
        sortDirection,
      },
      dispatchFilters: Object.keys(appliedFilters)?.length === 0,
    };
  };

  const renderWarningModal = (content: {
    type: 'warning' | 'success';
    title: string;
    description: string;
    singleBtn: boolean;
    btnLeftText: string;
    btnLeftOnClick: any;
    btnRightText: string;
    btnRightOnClick: any;
  }) => {
    return (
      <View>
        <View style={styles.warningModalContentSectionOne}>
          <View style={styles.warningModalIconContainer}>
            {content.type === 'warning' ? (
              <Image
                source={{ uri: SHARED_SVGS.WarningIcon }}
                style={{
                  height: 100,
                  width: 100,
                }}
              />
            ) : (
              <Image
                source={{ uri: SVGS.AcceptTick }}
                style={{
                  height: 100,
                  width: 100,
                }}
              />
            )}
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
              {content.title}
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
        <View
          style={
            content.singleBtn
              ? styles.warningModalButtonContainerSingle
              : styles.warningModalButtonContainer
          }
        >
          {content.singleBtn ? (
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
              outerStyle={styles.warningModalButtonOuterStyleSingle}
            />
          ) : (
            <>
              <TouchableOpacity
                style={[styles.warningModalReturnButton]}
                onPress={content.btnLeftOnClick}
              >
                <Text
                  style={[
                    {
                      fontFamily: theme.fontConfig.semiBold.fontFamily,
                      color: '#5281B0',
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
            </>
          )}
        </View>
      </View>
    );
  };

  const getActiveModal = () => {
    if (activeModalType === 'saveSuccess') {
      return renderWarningModal({
        type: 'success',
        title: 'Success',
        description: 'PO has been updated successfully.',
        singleBtn: true,
        btnLeftText: '',
        btnLeftOnClick: undefined,
        btnRightText: 'Done',
        btnRightOnClick: () => setShowWarningModal(false),
      });
    } else if (activeModalType === 'deleteLine') {
      return renderWarningModal({
        type: 'warning',
        title: 'Warning',
        description: 'Are you sure, you want to delete this product?',
        singleBtn: false,
        btnLeftText: 'Remove',
        btnLeftOnClick: () => {
          setEditableData([
            {
              ...updatedData.updatedLine,
              isEdited: true,
              deleted: true,
            },
          ]);
          setShowWarningModal(false);
        },
        btnRightText: 'Cancel',
        btnRightOnClick: () => {
          setShowWarningModal(false);
        },
      });
    }
    return <></>;
  };

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const invoiceFilterItems = [
    { id: 'invoiced', value: 'Invoiced', selected: false, eitherOr: true },
    {
      id: 'notInvoiced',
      value: 'Not Invoiced',
      selected: false,
      eitherOr: true,
    },
  ];

  const schemeFilterItems = [
    { id: 'Applied', value: 'Applied', selected: false, eitherOr: true },
    { id: 'NotApplied', value: 'Not Applied', selected: false, eitherOr: true },
  ];

  const getLoadedData = async () => {
    const response_ = await fetchLoadedData(getPayload())
      .unwrap()
      .then((x) => {
        return x;
      })
      .catch((e) => response?.data);
    const filteredData = response_?.lines?.map((item) => {
      if (item?.poFileLineId === updatedData?.poFileLineId) {
        return { ...item, moqError: updatedData?.updatedLine?.moqError };
      } else return item;
    });
    setFilteredData(filteredData);
    setSummaryData(response_);
  };

  useEffect(() => {
    if (
      updatePOFileResponse?.isSuccess &&
      _.isEmpty(updatePOFileResponse?.data?.errorsResponse?.flat())
    ) {
      dispatch(updateSearchActive(false));
      dispatch(updateSearchKey(''));
      getLoadedData();
    } else if (!_.isEmpty(updatePOFileResponse?.data?.errorsResponse)) {
      dispatch(updateSearchActive(false));
    } else if (updatePOFileResponse?.isError) {
      if (!_.isEmpty(updatePOFileResponse?.data?.errorsResponse)) {
        dispatch(
          showToast({
            message: updatePOFileResponse?.data?.errorsResponse[0],
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
      } else {
        dispatch(
          showToast({
            message: 'Something went wrong!',
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
      }
    }
  }, [updatePOFileResponse]);

  useEffect(() => {
    dispatch(
      addListInputItems({
        inputItems: invoiceFilterItems,
        key: ListInputItemOptions.invoice,
      })
    );
    dispatch(
      addListInputItems({
        inputItems: schemeFilterItems,
        key: ListInputItemOptions.scheme,
      })
    );
  }, []);

  useEffect(() => {
    if (!_.isEmpty(editableData) && updatedData?.actionType !== 'updateLine') {
      onSaveChanges();
    } else {
      const filteredData_ = filteredData?.map((item) => {
        if (item?.poFileLineId === updatedData?.poFileLineId) {
          return { ...item, updatedQty: updatedData?.updatedLine?.newQty };
        } else {
          return item;
        }
      });
      setFilteredData(filteredData_);
    }
  }, [editableData]);

  useEffect(() => {
    if (workspaceId && poFileId) {
      dispatch(updateSearchActive(false));
      dispatch(updateSearchKey(''));
      fetch(getPayload());
    }
  }, [
    workspaceId,
    poFileId,
    sortDirection,
    fetch,
    sortBy,
    appliedFilters,
    sortDirection,
  ]);

  const handleNavigate = (id: number) => {
    if (loggedInUserType === 'distributor') {
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.method(
          id,
          selectedPrincipalName
        ),
        { state: location.state }
      );
    } else if (loggedInUserType === 'principal') {
      navigate(CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(id), {
        state: location.state,
      });
    } else if (loggedInUserType === 'cfa') {
      navigate(
        `${CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(id)}?customerId=${
          location.state?.customerId
        }`,
        { state: location.state }
      );
    }

    dispatch(updateHeaderVisible(false));
  };

  useEffect(() => {
    if (!_.isEmpty(response?.data?.lines)) {
      setFilteredData(response?.data?.lines);
      setFilterEmpty(false);
    } else if (response.isSuccess && isEmpty(response?.data?.lines)) {
      setFilteredData([]);
    } else {
      setFilterEmpty(true);
    }
    if (response?.data) {
      setSummaryData(response?.data);
    }
  }, [response, appliedFilters]);

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  // clear the applied filters on unmount
  useEffect(() => {
    return () => {
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };
  }, []);

  useEffect(() => {
    if (searchKey.length !== 0) {
      let searchTerm = searchKey?.toLowerCase();
      setFilteredData(
        response?.data?.lines?.filter((item) => {
          return (
            item?.productVariant?.sku?.toLowerCase().includes(searchTerm) ||
            item?.productVariant?.translations[0]?.name
              ?.toLowerCase()
              .includes(searchTerm) ||
            item?.refOrderNumberL?.toLowerCase().includes(searchTerm) ||
            item?.erpOrderNumber?.toLowerCase().includes(searchTerm)
          );
        })
      );
    } else {
      setFilteredData(response?.data?.lines);
    }
  }, [searchKey]);

  useEffect(() => {
    if (downloadResponse?.isSuccess) {
      const blob = new Blob([downloadResponse?.data], { type: 'text/csv' });
      const filename = `${response?.data?.pofileId}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadResponse]);

  useEffect(() => {
    if (downloadPoFileResponse?.data && downloadPoFileResponse?.isSuccess) {
      Linking.openURL(downloadPoFileResponse?.data);
    }
  }, [downloadPoFileResponse]);

  const isDownLoading = useMemo(
    () => downloadResponse.isLoading || downloadResponse.isFetching,
    [downloadResponse]
  );

  const updateEditableData = (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData,
    poFileLineId?: string
  ) => {
    setUpdatedData({
      poFileLineId: poFileLineId,
      updatedLine: updatedLineData,
      actionType: actionType,
    });


    const isProductIncludes = editableData?.some(
      (line) => line?.poFileLineId === poFileLineId
    );
    console.log('actionType', actionType, isProductIncludes)
    switch (actionType) {
      case 'addLine':
        setEditableData((prevState) => {
          return [...prevState, updatedLineData];
        });
        break;
      case 'remapLine':
        if (isProductIncludes) {
          setEditableData(
            editableData?.map((item) => {
              if (item?.poFileLineId === poFileLineId) {
                return { ...updatedLineData, remapped: true };
              } else {
                return item;
              }
            })
          );
        } else {
          setEditableData((prevState) => {
            return [
              ...prevState,
              { ...updatedLineData, remapped: true, isEdited: true },
            ];
          });
        }
        break;
      case 'findProduct':
        if (isProductIncludes) {
          setEditableData(
            editableData?.map((item) => {
              if (item?.poFileLineId === poFileLineId) {
                return { ...updatedLineData, isEdited: true };
              } else {
                return item;
              }
            })
          );
        } else {
          setEditableData((prevState) => {
            return [
              ...prevState,
              { ...updatedLineData, unMapped: true, isEdited: true },
            ];
          });
        }
        break;
      case 'updateLine':
        if (isProductIncludes) {
          setEditableData(
            editableData?.map((item) => {
              if (item?.poFileLineId === poFileLineId) {
                return { ...updatedLineData, isEdited: true };
              } else {
                return item;
              }
            })
          );
        } else {
          setEditableData((prevState) => {
            return [...prevState, { ...updatedLineData, isEdited: true }];
          });
        }
        break;
      case 'saveChangesLine':
        onSaveChanges();
        break;
      case 'addToCartLine':
        getLoadedData();
        break;
      case 'deleteLine':
        setActiveModalType('deleteLine');
        setShowWarningModal(true);
        break;
      default:
        return;
    }
  };

  const renderSearchCard = (item: POLines, searchKey: string) => {
    return (
      <PODetailsSearchCard
        key={item?.sku}
        id={item?.productVariant?.sku?.toString()}
        date={moment(item?.createdAt).format('DD/MM/YYYY')}
        title={item?.productVariant?.translations?.[0]?.name?.toString() ?? '-'}
        pts={getFormattedAmount(Number(item?.unitPrice))}
        tax={getFormattedAmount(Number(item?.taxAmount))}
        status={item?.status ?? '-'}
        orderedAmt={getFormattedAmount(Number(item.linePriceWithTax))}
        orderedQty={item?.quantity?.toString()}
        invoicedItems={item?.invoice?.totalItems?.toString() ?? '-'}
        invoiceAmt={
          getFormattedAmount(Number(item.invoice?.totalAmount)) || '-'
        }
        enableDivider={true}
      />
    );
  };

  const onDownload = () =>
    download({
      workspaceId: workspaceId,
      poFileId: response?.data?.pofileId,
    });

  const accessToken = useAppSelector(getToken);

  useEffect(() => {
    console.log('useEffect running');
    let ctrl = new AbortController();
    const fetchData = async () => {
      try {
        await fetchEventSource(
          getConfigValue('API_ENDPOINT') +
            'communication/listen?customerId=' +
            response?.data?.customerId,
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
              if (event?.data !== '') {
                const eventResponse: MappingEventResponse = JSON.parse(
                  event?.data
                );
                const eventData = eventResponse?.data;
                if (isArray(eventData)) {
                  // Kafka Response
                  console.log('eventData: ', eventData);
                  if (eventData && eventData?.length) {
                    eventData?.forEach((obj) => {
                      console.log('obj: ', obj);
                      const updatedLine = {
                        sequence: obj?.sequence?.toString(),
                        productVariant: {
                          sku: obj?.principalErpSku,
                          translations: [{ name: obj?.distributorProductName }],
                        },
                        erpOrderNumber: '',
                        distributorProductName: obj?.uploadedProductName,
                        refOrderNumber: obj?.refOrderNumber,
                        orderId: obj?.orderLine?.orderId,
                        status: obj?.status,
                        packSize: obj?.packSize,
                        uploadedQty: obj?.quantity,
                        quantity: obj?.orderLine?.quantity,
                        MOQ: obj?.moq,
                        roundedAmount: '',
                        discountedLinePriceWithTax: obj?.orderLine
                          ?.discountedLinePriceWithTax
                          ? (
                              obj?.orderLine?.discountedLinePriceWithTax / 100
                            )?.toString()
                          : '',
                        unitPrice: obj?.pts,
                        linePriceWithTax: obj?.orderLine?.linePriceWithTax
                          ? (obj?.orderLine?.linePriceWithTax / 100)?.toString()
                          : '',
                        linePrice: obj?.orderLine?.linePrice
                          ? (obj?.orderLine?.linePrice / 100)?.toString()
                          : '',
                        discountedLinePrice: obj?.orderLine?.discountedLinePrice
                          ? (
                              obj?.orderLine?.discountedLinePrice / 100
                            )?.toString()
                          : '',
                        divisionName: obj?.divisionName,
                        cfa: '',
                      };
                      setFilteredData((prevState) => {
                        if (prevState) {
                          return prevState?.map((line) => {
                            if (line?.poFileLineId === obj?.id) {
                              return updatedLine;
                            }
                            return line;
                          });
                        }
                        return [];
                      });
                    });
                  }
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

    if (loggedInUserType === 'cfa') {
      fetchData();
    }

    return () => {
      console.log('aborting connection');
      ctrl.abort();
    };
  }, []);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, paddingBottom: '0.2%', marginHorizontal: 10 }}
    >
      <OrderDetailsHeader
        value={response?.data?.poNumber ?? '-'}
        isDownloading={isDownLoading}
        goBack={goBack}
        invoices={response?.data?.invoiceSummary?.invoices?.map(
          (curInvoice) => ({
            id: curInvoice.invoiceId,
            invoiceNumber: curInvoice.invoiceNumber,
          })
        )}
        onDownload={onDownload}
        showReOrderIcon={false}
        isCfaView={loggedInUserType === 'cfa'}
        showOrderLogs={false}
        fromPoDetails={isEditable}
        coPopUpRef={undefined}
        tagRequired={true}
        status={getStatus(response?.data?.status)}
        poFileDetails={{
          importSource: response?.data?.importSource,
          documentDate: response?.data?.uploadedDate,
        }}
        onPoFileDownload={
          response?.data?.importSource === 'upload'
            ? () =>
                downloadPoFileDetails({
                  workspaceId,
                  poFileId: response?.data?.pofileId,
                })
            : undefined
        }
      />
      <PoOrderDetailsSummary
        summary={summaryData}
        onDownload={
          response?.data?.importSource === 'upload'
            ? () =>
                downloadPoFileDetails({
                  workspaceId,
                  poFileId: response?.data?.pofileId,
                })
            : undefined
        }
      />
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          borderRadius: 4,
          marginBottom: 10,
        }}
      >
        <View style={{ paddingHorizontal: 20 }}>
          <CustomHeader
            heading={{ text: 'Purchase Order Details' }}
            left={['heading']}
            right={['search', 'filter', 'columns']}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.invoice,
                ListInputItemOptions.scheme,
                ListInputItemOptions.divisions,
                ListInputItemOptions.poOrderStatus,
                ListInputItemOptions.orderNumber,
              ],
              stringInputItemOptions: [],
            }}
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                dispatch(
                  updateColumnToggleState({
                    key: columnKey,
                    toggleColumn: val.key,
                  })
                );
              },
            }}
            search={{
              renderSearchCard: renderSearchCard,
              searchData: [],
              handleKeyEnter: () => {},
              showSearchCard: false,
              isLoading: false,
              onCancelSearch: () => dispatch(updateSearchKey('')),
              placeholderText:
                'Search by SKU, CO Number, Product Title and Order Number',
            }}
          />
          <AppliedSmartFilterView />
        </View>
        {response?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : !_.isEmpty(filteredData) ? (
          <PoOrderDetailsList
            data={filteredData}
            orderStatus={response?.data?.status}
            setSortBy={setSortBy}
            sortDirection={sortDirection}
            setSortDirection={setSortDirection}
            columnConfig={columnConfig}
            handleNavigate={handleNavigate}
            setIsOpen={setIsOpen}
            setSelectedProductId={setSelectedProductId}
            updateEditableData={updateEditableData}
            isEditable={isEditable}
            poFileId={poFileId}
            setData={setFilteredData}
            saveChangesResponse={updatePOFileResponse}
            modeOfOrder={response?.data?.importSource}
          />
        ) : (
          <EmptyView
            image={SVGS.NoProducts}
            header={
              filterEmpty
                ? 'Sorry, we couldn’t find any Track PO’s.'
                : 'No matching track PO’s for the applied filter'
            }
            subHeader={''}
          />
        )}
      </LinearGradientCard>
      <ProductDetailsDrawer
        open={isOpen}
        closeDrawer={() => {
          setIsOpen(false);
          setSelectedProductId('');
        }}
        selectedSku={selectedProductId}
        includeSku={true}
      />
      <Modal
        open={showWarningModal}
        onClickClose={() => setShowWarningModal(false)}
        modalContent={getActiveModal()}
        customModalStyle={{
          width: '30%',
          padding: '2%',
          borderRadius: 15,
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
      <Toast
        open={toast}
        setToast={() => setToast(false)}
        showButton={false}
        title={'Error'}
        description={errorMessage}
        toastType={ToastType.ERROR}
      />
    </LinearGradient>
  );
};

export default PoOrderDetailsScreen;

const styles = StyleSheet.create({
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
  warningModalButtonContainerSingle: {
    marginVertical: '2%',
    fontSize: 15,
    flexDirection: 'row',
    justifyContent: 'center',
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
  warningModalButtonOuterStyleSingle: {
    width: '85%',
  },
});
