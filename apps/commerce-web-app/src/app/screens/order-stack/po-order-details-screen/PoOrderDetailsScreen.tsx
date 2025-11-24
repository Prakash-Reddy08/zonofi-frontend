import React, { useContext, useEffect, useState, useMemo, useRef } from 'react';
import {
  LinearGradientCard,
  ThemeContext,
  CUSTOMER_COMMERCE_APP_ROUTES,
  CFA_COMMERCE_ROUTES_VARIABLES,
  TableSkeleton,
  CFA_COMMERCE_APP_ROUTES,
  Modal,
  Button,
  colors,
  SHARED_SVGS,
  CustomSvg,
} from '@zonofi/shared';
import {
  ErrorVariants,
  OrderStatusEnum,
  BeforeConfirmedOrderStatuses,
  TableKey,
  getSelectedFilterIds,
  ListInputItemOptions,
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
  showToast,
  getToken,
  MappingEventResponse,
  useEditOrderMutation,
  UpdatedLine,
  PoDetailsSummaryData,
  useUpdateOrderMutation,
  useNotifyToBuyerMutation,
  useGetLoggedInUserType,
  DiscountType,
  getWorkspaceId,
  getSelectedPrincipalAccount,
  useCancelOrderMutation,
  useUpdatePoFileMutation,
  useGetIsUserPermitted,
  SchemaFields,
  OrderDataLine,
  OtherAdditionState,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useLocation } from 'react-router-dom';
import LinearGradient from 'react-native-linear-gradient';
import {
  downloadOrder,
  OrderDetailsHeader,
  PODetailsSearchCard,
  PoOrderDetailsList,
  PoOrderDetailsSummary,
} from '@zonofi/commerce-orders-stack';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _, { isArray, isEmpty, isString } from 'lodash';
import {
  AppliedSmartFilterView,
  CustomHeader,
  OrderNoteDisplay,
  Toast,
  ToastType,
} from '@zonofi/seller-design-system';
import moment from 'moment';
import {
  Linking,
  View,
  Image,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import { fetchEventSource } from '@microsoft/fetch-event-source';
import {
  AddProductDrawer,
  ProductDetailsDrawer,
} from '@zonofi/commerce-products-stack';
import {
  getConfigValue,
  getFormattedAmount,
  toMinorCurrency,
} from '@zonofi/common';

interface HandleDiscountPayload {
  discount: number;
  discountType: DiscountType;
}

export const PoOrderDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const [downloadPoFileDetails, downloadPoFileResponse] =
    useLazyDownloadPOFileDetailsQuery();
  const [cancelOrder, cancelOrderResponse] = useCancelOrderMutation();

  const [selectedTab, setSelectedTab] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [toast, setToast] = useState(false);
  const [activeModalType, setActiveModalType] = useState('');
  const [showWarningModal, setShowWarningModal] = useState(false);

  const [selectedProductId, setSelectedProductId] = useState<string | number>();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isOpenAddProduct, setIsOpenAddProduct] = useState(false);

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('sequence');

  const selectedPrincipalName = principalWorkspaceDetails.spaceName;

  const [fetch, response] = useGetTrackPODetailsMutation();
  const [summaryData, setSummaryData] = useState<PoDetailsSummaryData>();
  const [download, downloadResponse] = useLazyDownloadPODetailsQuery();
  const searchKey = useAppSelector(getSearchKey);

  const [filteredData, setFilteredData] = useState<POLines[]>([]);
  const [filterEmpty, setFilterEmpty] = useState(false);
  const loggedInUserType = useGetLoggedInUserType();

  const [deletingLine, setDeletingLine] = useState<POLines | EditLineData>();
  const [editingLineId, setEditingLineId] = useState<string>();
  const [replacingLine, setReplacingLine] = useState<POLines>();

  const [selectedIds, setSelectedIds] = useState([]);

  const [editOrder, editOrderResponse] = useEditOrderMutation();
  const [editDiscount, editDiscountResponse] = useEditOrderMutation();

  const [submitOrder, submitResponse] = useUpdateOrderMutation();
  const [notifyToBuyer, notifyToBuyerResponse] = useNotifyToBuyerMutation();
  const [updateCoNumber, updateCoNumberResponse] = useUpdateOrderMutation();
  const [updatePOFileAPI, updatePOFileAPIResponse] = useUpdatePoFileMutation();
  const [otherDetails, setOtherDetails] = useState<OtherAdditionState>({
    poNumber: '',
    permanentAddress: '',
    location: '',
    paymentEnable: false,
    termCondition: '',
    includePaymentLink: false,
  });

  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);

  const coPopUpRef = useRef<any>();

  const orderId = useMemo(() => {
    return response?.data?.lines?.find((x) => x.orderId)?.orderId;
  }, [response]);

  const getFilteredObj = (line: POLines): EditLineData => ({
    sequence: line?.sequence,
    skuCode: line?.productVariant?.sku,
    uploadedProductName: line?.uploadedProductName,
    productTitle: {
      text: line?.productVariant?.translations[0]?.name,
      promotionId: line?.promotionIds?.length
        ? Number(line?.promotionIds[0])
        : 0,
    },
    pts: Number(line?.unitPrice),
    uploadedQty: line?.uploadedQty,
    orderedAmt: Number(line?.proratedLinePriceWithTax),
    productVariantId: line?.productVariantId,
    id: line?.orderLineId,
    newQty: line?.quantity,
    orderLineId: line?.orderLineId,
    poFileLineId: line?.poFileLineId,
    isEdited: false,
    divisionId: line?.divisionId,
    divisionName: line?.divisionName,
    minOrderQty: line?.MOQ || 1,
    remapped: false,
    deleted: false,
    moqError: line?.moqError,
  });

  const getFilteredList = (lines: POLines[]): EditLineData[] => {
    const filteredList = lines?.map((item: POLines) => getFilteredObj(item));
    return filteredList;
  };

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

  const isCFAPermittedToCreateOrder = useGetIsUserPermitted([
    'sales_order_write',
  ]);

  const isUserPermittedToWrite = useGetIsUserPermitted(['order_write']);

  const isEditable = useMemo(() => {
    if (BeforeConfirmedOrderStatuses.includes(response?.data?.orderState)) {
      return isUserPermittedToWrite;
    }
    return false;
  }, [
    loggedInUserType,
    response?.data?.orderState,
    isCFAPermittedToCreateOrder,
  ]);

  const showAcknowledgeBtn = useMemo(() => {
    if (BeforeConfirmedOrderStatuses.includes(response?.data?.orderState)) {
      if (['distributor'].includes(loggedInUserType)) {
        return isUserPermittedToWrite;
      } else if (['sales'].includes(loggedInUserType)) {
        return isCFAPermittedToCreateOrder;
      } else {
        return isUserPermittedToWrite;
      }
    }
    return false;
  }, [
    loggedInUserType,
    response?.data?.orderState,
    isCFAPermittedToCreateOrder,
  ]);

  const showCancelOrderBtn = useMemo(() => {
    if (loggedInUserType === 'distributor') {
      if (
        response?.data?.userType !== 'C' &&
        response?.data?.orderState?.toLowerCase()?.includes('submitted')
      ) {
        return true;
      }
    } else if (
      response?.data?.orderState?.toLowerCase()?.includes('submitted') ||
      response?.data?.orderState?.toLowerCase()?.includes('approved')
    ) {
      return true;
    }

    return false;
  }, [loggedInUserType, response]);

  const showNotifyBtn = useMemo(() => {
    if (
      !['distributor'].includes(loggedInUserType) &&
      [OrderStatusEnum.ADDING_ITEMS].includes(response?.data?.orderState)
    ) {
      return isCFAPermittedToCreateOrder;
    }
    return false;
  }, [
    loggedInUserType,
    response?.data?.orderState,
    isCFAPermittedToCreateOrder,
  ]);

  const enableNotifyButton = useMemo(() => {
    return (
      response?.data?.notifyToBuyer ||
      editOrderResponse?.data?.order?.notifyToBuyer
    );
  }, [response, editOrderResponse]);

  const columnKey: TableKey =
    loggedInUserType === 'cfa' || loggedInUserType === 'principal'
      ? isEditable
        ? 'cfaTrackPODetailsEdit'
        : 'cfaTrackPODetailsView'
      : 'customerTrackPODetails';

  function findUniqueValues(array, key) {
    const uniqueValues = new Set();
    array.map((item) => uniqueValues.add(item[key]));
    return Array.from(uniqueValues)?.filter((item) => item !== undefined);
  }

  const unfilteredColumnConfig = useAppSelector(getConfigByTableKey(columnKey));

  const onCancelOrder = () => {
    cancelOrder({
      workspaceId: workspaceId,
      sellerWorkspaceId:
        loggedInUserType === 'distributor'
          ? principalWorkspaceDetails?.sellerId
          : workspaceId,
      orderId: orderId,
      customerId:
        location.state?.customerId ||
        response?.data?.customerId ||
        selectedPrincipal?.inviteId,
    });
  };

  const columnConfig = useMemo(() => {
    if (
      response?.data?.lines?.length > 0 &&
      findUniqueValues(response?.data?.lines, 'orderId')?.length === 1
    ) {
      const { orderNo, status, ...rest } = unfilteredColumnConfig;
      return rest;
    } else {
      return unfilteredColumnConfig;
    }
  }, [response, unfilteredColumnConfig]);

  const poFileId =
    loggedInUserType !== 'distributor'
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
    } else {
      navigate(CFA_COMMERCE_APP_ROUTES.ORDERS_LIST, { state: location.state });
    }
  };
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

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

  const onSubmitOrder = () => {
    submitOrder({
      workspaceId: workspaceId,
      body: [
        {
          orderId: orderId,
          status: OrderStatusEnum.APPROVED,
        },
      ],
    });
  };

  const onNotifyBuyer = () => {
    notifyToBuyer({
      sellerWorkspaceId: workspaceId,
      poFileId: poFileId,
    });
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
                source={{ uri: SVGS.AcceptTickPath }}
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
                      textAlign: 'center',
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
        btnLeftText: editOrderResponse?.isLoading ? 'Please Wait...' : 'Remove',
        btnLeftOnClick: () => {
          onDelete();
        },
        btnRightText: 'Cancel',
        btnRightOnClick: () => {
          setDeletingLine(undefined);
          setShowWarningModal(false);
        },
      });
    } else if (activeModalType === 'cancelOrder') {
      return renderWarningModal({
        type: 'warning',
        title: 'Cancel Order?',
        description:
          'Are you sure you want to Cancel Order? This action is irreversible',
        singleBtn: false,
        btnLeftText: 'No',
        btnLeftOnClick: () => {
          setShowWarningModal(false);
        },
        btnRightText: 'Yes',
        btnRightOnClick: () => {
          onCancelOrder();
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
    {
      id: 'NotApplied',
      value: 'Not Applied',
      selected: false,
      eitherOr: true,
    },
  ];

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
    if (workspaceId && poFileId) {
      dispatch(updateSearchActive(false));
      dispatch(updateSearchKey(''));
      fetch(getPayload());
    }
  }, [
    workspaceId,
    poFileId,
    sortDirection,
    sortBy,
    appliedFilters,
    sortDirection,
  ]);

  const updateDetails = (key: string, value: string) => {
    setOtherDetails((prev) => {
      return {
        ...prev,
        [key]: value,
      };
    });
  };

  const handleNavigate = (id: number) => {
    if (loggedInUserType === 'distributor') {
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.method(
          id,
          selectedPrincipalName
        ),
        {
          state: location.state,
        }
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
      setSummaryData({
        totalWithTax: response?.data?.totalWithTax,
        tax: response?.data?.tax,
        skuCount: response?.data?.skuCount,
        importSource: response?.data?.importSource,
        orderedBy: response?.data?.orderedBy,
        userType: response?.data?.userType,
        discount: response?.data?.discount,
        invoiceSummary: {
          totalAmount: response?.data?.invoiceSummary?.totalAmount,
          discount: response?.data?.invoiceSummary?.discount,
          taxAmount: response?.data?.invoiceSummary?.taxAmount,
          totalQty: response?.data?.invoiceSummary?.totalQty?.toString(),
        },
        uploadedDate: response?.data?.uploadedDate,
        orderStatus: response?.data?.orderState,
        poFileId: response?.data?.pofileId,
        poNumber: response?.data?.poNumber,
      });
      setOtherDetails({
        poNumber: response?.data?.poNumber,
        permanentAddress: response?.data?.shippingAddress?.streetLine1,
        location: response?.data?.shippingAddress?.latitude
          ? `${parseFloat(
              response?.data?.shippingAddress?.latitude
            )}, ${parseFloat(response?.data?.shippingAddress?.longitude)}`
          : '',
        paymentEnable: (response?.data?.includePaymentLink as unknown) === 1,

        termCondition: response?.data?.deliveryTerms,
        includePaymentLink: response?.data?.includePaymentLink,
      });
    }
  }, [response, appliedFilters]);

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({
      ...columnConfig[filteredKey],
      key: filteredKey,
    }));

  // clear the applied filters on unmount
  useEffect(() => {
    return () => {
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };
  }, []);

  useEffect(() => {
    if (searchKey.length !== 0 && !isOpenAddProduct) {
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
      const blob = new Blob([downloadResponse?.data?.data], {
        type: 'text/csv',
      });
      const filename = downloadResponse?.data?.fileName;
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

  const unconfirmedLines = useMemo(() => {
    let temp = false;
    if (response?.data?.lines?.length) {
      response?.data?.lines?.forEach((line) => {
        if (!line?.erpOrderNumber) {
          temp = true;
        }
      });
    }
    return temp;
  }, [response, response?.data]);

  const onConfirmOrder = (coNo: string) => {
    const orderLines = [];
    selectedIds?.forEach((item: string) => {
      const selectedLine = response?.data?.lines?.find(
        (line) => line?.poFileLineId === item
      );
      orderLines?.push({
        sku: selectedLine?.productVariant?.sku,
        erpOrderNumber: coNo,
      });
    });
    updateCoNumber({
      body: [
        {
          status: 'Confirmed',
          // distributorCode: '',
          refOrderNumber: response?.data?.refOrderNumber?.toString(),
          orderLine: orderLines,
        },
      ],
      workspaceId: workspaceId,
    });
  };

  const onSave = (updatedLineData: {
    orderId: string;
    qty: number;
    productVariantId: number;
    price?: number;
    orderLineId?: number;
    poFileLineId?: string;
    discount?: number;
    discountType: DiscountType;
  }) => {
    const oldLineData = filteredData?.find(
      (line) => line?.productVariantId === updatedLineData?.productVariantId
    );
    setEditingLineId(updatedLineData?.poFileLineId);
    let lines: UpdatedLine = {
      quantity: updatedLineData?.qty,
      productVariantId: updatedLineData?.productVariantId,
      orderLineId: updatedLineData?.orderLineId,
      poFileLineId: updatedLineData?.poFileLineId,
      discount: updatedLineData?.discount,
      discountType: updatedLineData?.discountType,
    };
    if (updatedLineData?.price) {
      lines = {
        ...lines,
        ...{
          unitPrice: toMinorCurrency(updatedLineData?.price),
        },
      };
    }
    if (oldLineData) {
      let oldVal = oldLineData?.quantity;
      if (oldVal !== updatedLineData?.qty) {
        lines = {
          ...lines,
          ...(oldVal < updatedLineData?.qty
            ? { operator: 'add' }
            : { operator: 'minus' }),
        };
      }
    }
    let body = {
      customerId: response?.data?.customerId,
      lines: [lines],
      poFileId: response?.data?.pofileId,
      orderId: orderId?.toString(),
    };
    if (updatedLineData?.orderId !== '') {
      body = {
        ...body,
        orderId: updatedLineData?.orderId,
      };
    }
    editOrder({
      workspaceId: workspaceId,
      body: body,
    });
  };

  const onDelete = () => {
    editOrder({
      workspaceId: workspaceId,
      body: {
        customerId: response?.data?.customerId,
        lines: [
          {
            quantity: 0,
            productVariantId: deletingLine?.productVariantId,
            poFileLineId: deletingLine?.poFileLineId,
          },
        ],
        orderId: orderId?.toString(),
        poFileId: response?.data?.pofileId,
      },
    });
  };

  const onAddNewProduct = (selectedProduct: EditLineData) => {
    const body: any = {
      customerId: response?.data?.customerId,
      lines: [
        {
          quantity: selectedProduct?.minOrderQty,
          productVariantId: selectedProduct?.productVariantId,
          unitPrice: selectedProduct?.unitPrice,
          operator: 'add',
        },
      ],
      orderId: orderId,
    };
    editOrder({
      workspaceId: workspaceId,
      body: body,
    });
  };

  const onAddMultipleNewProducts = (selectedProducts: EditLineData[]) => {
    const lines = selectedProducts?.map((line) => {
      return {
        quantity: line?.minOrderQty,
        productVariantId: line?.productVariantId,
        unitPrice: line?.pts,
        operator: 'add',
      };
    });

    const body: any = {
      customerId: response?.data?.customerId,
      lines: lines,
      orderId: orderId,
    };
    editOrder({
      workspaceId: workspaceId,
      body: body,
    });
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
      pofileId: response?.data?.pofileId,
      downloadContentType: 'CSV',
    });

  useEffect(() => {
    if (editDiscountResponse?.isSuccess) {
      const updatedLine = editDiscountResponse?.data?.order?.lines?.[0];
      const updatedLine2 = editDiscountResponse?.data?.orderLines?.[0];
      // Update case

      dispatch(updateSearchActive(false));
      dispatch(updateSearchKey(''));
      setShowWarningModal(false);
      setEditingLineId(undefined);
      setReplacingLine(undefined);
      setDeletingLine(undefined);

      setSummaryData({
        totalWithTax: editDiscountResponse?.data?.order?.totalWithTax,
        tax: editDiscountResponse?.data?.order?.taxAmount?.toString(),
        skuCount: editDiscountResponse?.data?.order?.skucount?.toString(),
        importSource: response?.data?.importSource,
        orderedBy: response?.data?.orderedBy,
        userType: editDiscountResponse?.data?.order?.userType,
        discount: editDiscountResponse?.data?.order?.discount?.toString(),
        invoiceSummary: {
          totalAmount: '0',
          discount: '0',
          taxAmount: '0',
          totalQty: '0',
        },
        uploadedDate: response?.data?.uploadedDate,
        orderStatus: response?.data?.orderState,
        poFileId: response?.data?.pofileId,
        poNumber: response?.data?.poNumber,
      });
    }
    if (editDiscountResponse?.isError) {
      if (!_.isEmpty(editDiscountResponse?.data?.errors?.[0])) {
        dispatch(
          showToast({
            message: editDiscountResponse?.data?.errors?.[0],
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
  }, [editDiscountResponse]);

  useEffect(() => {
    if (editOrderResponse?.isSuccess) {
      const updatedLine = editOrderResponse?.data?.order?.lines?.[0];
      const updatedLine2 = editOrderResponse?.data?.orderLines?.[0];

      if (updatedLine && editOrderResponse?.data?.order?.lines?.length > 1) {
        // Multiple lines added case
        setFilteredData([
          ...filteredData,
          ...editOrderResponse?.data?.order?.lines?.map((line) => {
            return {
              ...line,
              listPrice: line?.listPrice?.toString(),
              packSize: line?.productVariant?.packSize,
              productVariantId: line?.productVariant?.id,
              poFileLineId: line?.productVariant?.id?.toString(),
            };
          }),
        ]);
      } else if (
        updatedLine &&
        editOrderResponse?.data?.order?.lines?.length === 1
      ) {
        if (
          editingLineId &&
          filteredData?.find(
            (line) =>
              editingLineId === line?.poFileLineId ||
              editingLineId === line?.productVariantId?.toString()
          )
        ) {
          // Update case
          setFilteredData([
            ...(filteredData?.map((line) => {
              if (
                editingLineId === line?.poFileLineId ||
                editingLineId === line?.productVariantId?.toString()
              ) {
                return {
                  ...updatedLine,
                  listPrice: updatedLine?.listPrice?.toString(),
                  status: line?.status,
                  packSize: updatedLine?.productVariant?.packSize,
                  productVariantId: updatedLine?.productVariant?.id,
                  uploadedProductName: line?.uploadedProductName,
                  uploadedQty: line?.uploadedQty,
                  quantity: updatedLine2?.quantity,
                };
              }
              return line;
            }) || []),
          ]);
        } else if (
          replacingLine &&
          filteredData?.find(
            (line) => line?.poFileLineId === replacingLine?.poFileLineId
          )
        ) {
          // Replace case
          setFilteredData([
            ...(filteredData?.map((line) => {
              if (line?.poFileLineId === replacingLine?.poFileLineId) {
                return {
                  ...updatedLine,
                  listPrice: updatedLine?.listPrice?.toString(),
                  status: line?.status,
                  packSize: updatedLine?.productVariant?.packSize,
                  productVariantId: updatedLine?.productVariant?.id,
                  uploadedProductName: line?.uploadedProductName,
                  uploadedQty: line?.uploadedQty,
                  quantity: updatedLine2?.quantity,
                };
              }
              return line;
            }) || []),
          ]);
        } else {
          // Add new case
          setFilteredData([
            ...filteredData,
            {
              ...updatedLine,
              listPrice: updatedLine?.listPrice?.toString(),
              packSize: updatedLine?.productVariant?.packSize,
              productVariantId: updatedLine?.productVariant?.id,
              poFileLineId: updatedLine?.productVariant?.id?.toString(),
            },
          ]);
        }
      } else {
        // Delete case
        setFilteredData([
          ...filteredData?.filter(
            (line) => line?.productVariantId !== deletingLine?.productVariantId
          ),
        ]);
      }

      dispatch(updateSearchActive(false));
      // dispatch(updateSearchKey(''));
      setShowWarningModal(false);
      setEditingLineId(undefined);
      setReplacingLine(undefined);
      setDeletingLine(undefined);

      setSummaryData({
        totalWithTax: editOrderResponse?.data?.order?.totalWithTax,
        tax: editOrderResponse?.data?.order?.taxAmount?.toString(),
        skuCount: editOrderResponse?.data?.order?.skucount?.toString(),
        importSource: response?.data?.importSource,
        orderedBy: response?.data?.orderedBy,
        userType: editOrderResponse?.data?.order?.userType,
        discount: editOrderResponse?.data?.order?.discount?.toString(),
        invoiceSummary: {
          totalAmount: '0',
          discount: '0',
          taxAmount: '0',
          totalQty: '0',
        },
        uploadedDate: response?.data?.uploadedDate,
        orderStatus: response?.data?.orderState,
        poFileId: response?.data?.pofileId,
        poNumber: response?.data?.poNumber,
      });
    }
    if (editOrderResponse?.isError) {
      if (!_.isEmpty(editOrderResponse?.data?.errors?.[0])) {
        dispatch(
          showToast({
            message: editOrderResponse?.data?.errors?.[0],
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
            position: 'left',
          })
        );
      } else if (
        (editOrderResponse?.error as any)?.data?.message?.message ===
        'Quantity cannot be below the Minimum Order Quantity (MOQ)'
      ) {
        dispatch(
          showToast({
            message: (editOrderResponse?.error as any)?.data?.message?.message
              ? (editOrderResponse?.error as any)?.data?.message?.message
              : 'Something went wrong!',
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
            position: 'left',
          })
        );
      } else {
        dispatch(
          showToast({
            message: 'Something went wrong!',
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
            position: 'left',
          })
        );
      }
    }
    if (
      editOrderResponse?.isSuccess &&
      editOrderResponse?.data?.errors?.length !== 0
    ) {
      const errorMsg = editOrderResponse?.data?.errors?.[0]?.msg;
      console.log('errorMsg: ', errorMsg);
      if (isString(errorMsg) && !isEmpty(errorMsg)) {
        dispatch(
          showToast({
            message: errorMsg,
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
            position: 'left',
          })
        );
      }
    }
  }, [editOrderResponse]);

  useEffect(() => {
    if (notifyToBuyerResponse?.isSuccess) {
      dispatch(
        showToast({
          message: `Notification sent to Buyer`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      goBack();
    } else if (notifyToBuyerResponse.isError) {
      dispatch(
        showToast({
          message: (notifyToBuyerResponse.error as any)?.data?.message,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [notifyToBuyerResponse]);

  useEffect(() => {
    if (submitResponse.isSuccess) {
      dispatch(
        showToast({
          message: `Order ${response?.data?.refOrderNumber?.toString()} Acknowleged successfully...`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      goBack();
    } else if (submitResponse.isError) {
      dispatch(
        showToast({
          message: (submitResponse.error as any)?.data?.message,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [submitResponse]);

  useEffect(() => {
    if (updateCoNumberResponse?.isSuccess && updateCoNumberResponse?.data) {
      fetch(getPayload());
      setSelectedIds([]);
      dispatch(updateSearchActive(false));
      dispatch(updateSearchKey(''));
      coPopUpRef?.current?.close();
      dispatch(
        showToast({
          message: `Order ${response?.data?.refOrderNumber?.toString()} Confirmed Successfully`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    }
  }, [updateCoNumberResponse]);

  const accessToken = useAppSelector(getToken);
  const onDownloadOrder = (type: string, downloadtype: string) => {
    downloadOrder({
      workspaceId: workspaceId,
      orderId: response?.data?.lines[0]?.orderId.toString(),
      fileName: response?.data?.refOrderNumber,
      customerId: response?.data?.customerId,

      type: type,
      downloadtype: downloadtype,
      poFileId: response?.data?.pofileId,
    });
  };

  useEffect(() => {
    let ctrl = new AbortController();
    const fetchData = async () => {
      try {
        await fetchEventSource(
          getConfigValue('API_ENDPOINT') +
            'communication-v2/api/sse/listen?userId=' +
            response?.data?.customerId +
            '&sellerWorkspaceId=' +
            workspaceId,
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
                        sequence: obj?.sequence,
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
                          ? obj?.orderLine?.discountedLinePriceWithTax?.toString()
                          : '',
                        unitPrice: obj?.pts,
                        linePriceWithTax: obj?.orderLine?.linePriceWithTax
                          ? obj?.orderLine?.linePriceWithTax?.toString()
                          : '',
                        linePrice: obj?.orderLine?.linePrice
                          ? obj?.orderLine?.linePrice?.toString()
                          : '',
                        discountedLinePrice: obj?.orderLine?.discountedLinePrice
                          ? obj?.orderLine?.discountedLinePrice?.toString()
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
        // fetchData();
      }
    };

    if (
      (loggedInUserType === 'cfa' || loggedInUserType === 'principal') &&
      response?.isSuccess &&
      response?.data?.customerId
    ) {
      fetchData();
    }

    return () => {
      console.log('aborting connection');
      ctrl.abort();
    };
  }, [response]);

  useEffect(() => {
    if (
      (cancelOrderResponse?.isSuccess && cancelOrderResponse?.data) ||
      updatePOFileAPIResponse?.isSuccess
    ) {
      fetch(getPayload());
    }
  }, [cancelOrderResponse, updatePOFileAPIResponse]);

  const tabs = [
    {
      tabName: 'Order Items',
      tabWidth: 105,
    },
    {
      tabName: 'Other Details',
      tabWidth: 115,
    },
  ];

  const orderNoteUpdatedLines = useMemo(() => {
    return (
      response?.data?.lines?.map(
        (line) =>
          ({
            quantity: line?.quantity,
            productVariantId: line?.productVariantId,
            unitPrice: line?.unitPrice,
            orderId: line?.orderId,
            customerId: response?.data?.customerId,
          }) as UpdatedLine
      ) ?? ([] as UpdatedLine[])
    );
  }, [response?.data?.lines, response?.data?.customerId]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, paddingBottom: '0.2%', marginHorizontal: 10 }}
    >
      <OrderDetailsHeader
        value={response?.data?.refOrderNumber ?? '-'}
        isDownloading={isDownLoading}
        onCancel={() => {
          setActiveModalType('cancelOrder');
          setShowWarningModal(true);
        }}
        goBack={goBack}
        invoices={response?.data?.invoiceSummary?.invoices?.map(
          (curInvoice) => ({
            id: curInvoice.invoiceId,
            invoiceNumber: curInvoice.invoiceNumber,
          })
        )}
        onDownload={(type: string, downloadtype: string) => {
          onDownloadOrder && onDownloadOrder(type, downloadtype);
        }}
        onSubmit={onSubmitOrder}
        showReOrderIcon={false}
        showOrderLogs={false}
        showAcknowledgeBtn={showAcknowledgeBtn}
        showNotifyBtn={showNotifyBtn}
        enableNotifyButton={enableNotifyButton}
        isDataEmpty={response?.data?.lines?.length === 0}
        coPopUpRef={coPopUpRef}
        tagRequired={true}
        status={getStatus(response?.data?.orderState)}
        poFileDetails={{
          importSource: response?.data?.importSource,
          documentDate: response?.data?.uploadedDate,
          userType: response?.data?.userType,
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
        onNotifyBuyer={onNotifyBuyer}
        selectedIds={selectedIds}
        onConfirmOrder={onConfirmOrder}
        isConfirming={updateCoNumberResponse?.isLoading}
        unconfirmedLines={unconfirmedLines}
        showCancelOrderBtn={showCancelOrderBtn}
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
        handleApplyDiscount={(payload: HandleDiscountPayload) => {
          editDiscount({
            workspaceId:
              selectedPrincipalAccount?.principalWorkspaceId || workspaceId,
            body: {
              customerId: response?.data?.customerId,
              lines: [
                {
                  productVariantId: filteredData[0]?.productVariantId,
                  quantity: filteredData[0]?.quantity,
                },
              ],
              discount: payload.discount,
              discountType: payload.discountType,
              orderId: filteredData[0]?.orderId?.toString(),
            },
          });
        }}
        updatePOFileAPI={updatePOFileAPI}
        updatePOFileAPIResponse={updatePOFileAPIResponse}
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
            left={['newTabs']}
            right={['search', 'filter', 'columns', 'other']}
            tabs={{
              tabContent: tabs,
              selectedTab: selectedTab,
              setSelectedTab: setSelectedTab,
              tabButtonContainerStyles: {
                paddingLeft: 0,
                marginLeft: 0,
                paddingBottom: 0,
              },
              tabTextStyle: {
                fontSize: '16px',
                lineHeight: '22px',
              },
              tabButtonStyle: {
                minWidth: '195px',
                height: '58px',
              },
              tabHeight: 58,
              changeHoverState: true,
            }}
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
            extraJSXElements={
              isEditable
                ? [
                    <Pressable
                      onPress={() => {
                        dispatch(updateSearchActive(false));
                        dispatch(updateSearchKey(''));
                        // dispatch(clearAppliedFilter());
                        setIsOpenAddProduct(true);
                      }}
                      style={{
                        flexDirection: 'row',
                        paddingHorizontal: 15,
                        paddingVertical: 10,
                      }}
                    >
                      <CustomSvg
                        svg={SVGS.AddCircle}
                        colors={{
                          fill: colors.steelBlue.color,
                        }}
                      />
                      <Text
                        style={{
                          color: colors.steelBlue.color,
                          fontSize: 16,
                          marginLeft: 5,
                          ...theme.fontConfig.bold,
                        }}
                      >
                        Add Product
                      </Text>
                    </Pressable>,
                  ]
                : []
            }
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
        {selectedTab === 0 ? (
          response?.isLoading ? (
            <TableSkeleton columnCount={5} />
          ) : !_.isEmpty(filteredData) ? (
            <PoOrderDetailsList
              data={filteredData}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={columnConfig}
              handleNavigate={handleNavigate}
              setIsOpen={setIsOpen}
              setSelectedProductId={setSelectedProductId}
              isEditable={isEditable}
              poFileId={poFileId}
              modeOfOrder={response?.data?.importSource}
              onSave={onSave}
              onDelete={(selectedLine: POLines) => {
                setDeletingLine(selectedLine);
                setActiveModalType('deleteLine');
                setShowWarningModal(true);
              }}
              isLoading={editOrderResponse?.isLoading}
              editingLineId={editingLineId}
              replacingLine={replacingLine}
              setReplacingLine={setReplacingLine}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              status={summaryData.orderStatus}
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
          )
        ) : (
          <OrderNoteDisplay
            orderNoteData={response?.data?.notes as Record<string, any>}
            status={getStatus(response?.data?.orderState)}
            orderState={response?.data?.orderState}
            otherAdditionalState={otherDetails}
            updateAdditionalSetting={updateDetails}
            lines={orderNoteUpdatedLines}
            shippingAddress={response?.data?.shippingAddress}
            customerId={response?.data?.customerId}
          />
        )}
      </LinearGradientCard>
      <AddProductDrawer
        open={isOpenAddProduct}
        closeDrawer={() => {
          setIsOpenAddProduct(false);
        }}
        editableData={getFilteredList(filteredData)}
        updateEditableData={(
          actionType,
          productVariantId,
          updatedLineData,
          poFileLineId,
          addMultipleLines,
          fromAddProduct
        ) => {
          if (actionType === 'addLine') {
            onAddNewProduct(updatedLineData);
          }
          if (actionType === 'updateLine') {
            onSave({
              orderId: '',
              qty: updatedLineData?.newQty,
              productVariantId: updatedLineData?.productVariantId,
              orderLineId: updatedLineData?.orderLineId,
              poFileLineId: updatedLineData?.poFileLineId,
              discountType: updatedLineData?.discountType,
            });
          }
          if (actionType === 'deleteLine') {
            setDeletingLine(updatedLineData);
            setActiveModalType('deleteLine');
            setShowWarningModal(true);
          }
          if (actionType === 'addMultipleLines') {
            onAddMultipleNewProducts(addMultipleLines);
          }
        }}
        setSelectedId={(val) => setSelectedProductId(val)}
        setIsOpen={(val) => {
          setIsOpen(val);
        }}
        poCustomerId={response?.data?.customerId}
        addingProductToOrder={editOrderResponse?.isLoading}
      />
      <ProductDetailsDrawer
        open={isOpen}
        closeDrawer={() => {
          setIsOpen(false);
          setSelectedProductId(undefined);
        }}
        selectedId={Number(selectedProductId)}
        includeSku={true}
        getForSpecificCustomer={true}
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
    // border: '1px solid #5281B0',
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
