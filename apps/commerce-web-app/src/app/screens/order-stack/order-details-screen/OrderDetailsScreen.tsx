import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  ErrorVariants,
  LinearGradientCard,
  OrderStatusEnum,
  ThemeContext,
  highlight,
  getSelectedFilterIds,
  CUSTOMER_COMMERCE_APP_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  TableSkeleton,
  colors,
  CustomSvg,
  Modal,
  Button,
  SHARED_SVGS,
  MultiToastType,
  MultiToast,
  ListInputItemOptions,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetOrderDetailsMutation,
  dispatch,
  useUpdateOrderMutation,
  showToast,
  getConfigByTableKey,
  updateColumnToggleState,
  getAppliedFilters,
  addListInputItems,
  clearAppliedFilter,
  getSearchKey,
  useLazyDownloadOrderDetailsQuery,
  updateSearchKey,
  updateSearchActive,
  useUpdateActiveOrderItemMutation,
  getSelectedCustomerDetails,
  toggleCartModal,
  updateSelectedCustomerDetails,
  getDefaultSelectOrderItems,
  updateDefaultSelectOrderItems,
  LineData,
  useLazyDownloadPOFileDetailsQuery,
  EditLineData,
  useEditOrderMutation,
  UpdatedLine,
  ModifiedQtyInput,
  getSearchActiveScreen,
  useLazyGetConfigDetailsQuery,
  CreditLimitStrategy,
  ConfigModule,
  CreateOrderResponse,
  useGetCustomerDivisionCreditLimitMutation,
  useGetCustomerInvoicesMutation,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import {
  OrderDetailsHeader,
  OrderDetailsList,
  OrderDetailsSummary,
  OrdersDetailsSearchCard,
  OrderLogs,
} from '@zonofi/commerce-orders-stack';
import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
  Toast,
  ToastType,
} from '@zonofi/seller-design-system';
import moment from 'moment';
import {
  AddProductDrawer,
  ProductDetailsDrawer,
} from '@zonofi/commerce-products-stack';
import {
  UseTableConfigSelector,
  useGetIsUserPermitted,
} from '@zonofi/seller-utilities';
import { getFormattedAmount } from '@zonofi/common';

const getFilteredObj = (line: LineData): EditLineData => ({
  sequence: line?.sequence,
  skuCode: line?.productVariant?.sku,
  uploadedProductName: line?.uploadedProductName,
  productTitle: {
    text: line?.productVariant?.translations[0]?.name,
    promotionId: line?.promotionIds?.length ? Number(line?.promotionIds[0]) : 0,
  },
  pts: Number(line?.unitPrice),
  uploadedQty: line?.uploadedQty,
  multiMapping: line?.isMultiMappingAvailable?.toString(),
  orderedAmt: Number(line?.proratedLinePriceWithTax),
  productVariantId: line?.productVariant?.id,
  id: line?.id,
  newQty: line?.quantity,
  orderLineId: line?.id,
  poFileLineId: line?.poFileLineId,
  isEdited: false,
  divisionId: line?.divisionId,
  divisionName: line?.divisionName,
  minOrderQty: line?.minOrderQty || 1,
  remapped: false,
  deleted: false,
  moqError: line?.moqError,
});

const getFilteredList = (lines: LineData[]): EditLineData[] => {
  const filteredList = lines?.map((item: LineData) => getFilteredObj(item));
  return filteredList;
};

export const OrderDetailsScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const location = useLocation();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const navigate = useNavigate();

  const [filteredData, setFilteredData] = useState<LineData[]>([]);
  const [editableData, setEditableData] = useState<EditLineData[]>([]);
  const [filteredEditableData, setFilteredEditableData] = useState<
    EditLineData[]
  >([]);
  const [searchParams] = useSearchParams();
  const customerId = searchParams.get('customerId');
  const [toast, setToast] = useState(false);

  const searchScreenName = 'orderDetailsScreen';
  const searchTerm = useAppSelector(getSearchKey);
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId = principalWorkspaceDetails?.sellerId;
  const cfaView = principalWorkspaceDetails.isCfa;
  const selectedPrincipalName = principalWorkspaceDetails.spaceName;
  const [fetch, response] = useGetOrderDetailsMutation();
  const [getOrderDetailsSummary, OrderDetailsSummaryRes] =
    useGetOrderDetailsMutation();
  const [submitOrder, submitResponse] = useUpdateOrderMutation();
  const [saveChanges, saveChangesResponse] = useEditOrderMutation();
  const loggedInUserType = useGetLoggedInUserType();
  const [getCustomerDivisionCreditLimit, customerDivisionCreditLimitRes] =
    useGetCustomerDivisionCreditLimitMutation();

  const [downloadPoFileDetails, downloadPoFileResponse] =
    useLazyDownloadPOFileDetailsQuery();
  const [updatedData, setUpdatedData] = useState<{
    productVariantId: number;
    updatedLine: EditLineData;
    actionType: string;
    fromAddProduct: boolean;
  }>();

  const [errorMessage, setErrorMessage] = useState('');
  const [selectedId, setSelectedId] = useState(0);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isOpenProductDetails, setIsOpenProductDetails] = useState(false);
  const [isOpenAddProduct, setIsOpenAddProduct] = useState(false);
  const [reorderSuccessToast, setReorderSuccessToast] = useState(false);
  const [reorderFailToast, setReorderFailToast] = useState(false);
  const path = location?.pathname?.split('/');
  const orderId = Number(path[path.length - 1]);
  const [successfulReorderCount, setSuccessfulReorderCount] = useState(0);
  const [importSource, setImportSource] = useState('');
  const [openAuditLogs, setOpenAuditLogs] = useState(false);
  const [getConfigDetails, configDetailsRes] = useLazyGetConfigDetailsQuery();
  const [orderDetailsSummary, setOrderDetailsSummary] =
    useState<CreateOrderResponse>();
  const [fetchSummary, summaryResponse] = useGetCustomerInvoicesMutation();
  const isUserPermittedToCreateOrder = useGetIsUserPermitted(['order_write']);

  const showCreditLimit =
    configDetailsRes?.data?.config?.displayCreditLimitStrategy ===
      CreditLimitStrategy.DIVISON_CREDIT_LIMIT &&
    configDetailsRes?.data?.config?.displayCreditLimitOnApproval;

  const [reorderFailProducts, setReorderFailProducts] = useState([]);

  const creditLimit = useMemo(
    () =>
      getFormattedAmount(
        Number(
          summaryResponse?.data?.customers?.length > 0
            ? summaryResponse?.data?.customers[0]?.creditLimit
            : 0
        )
      ),
    [summaryResponse]
  );

  useEffect(() => {
    if (response?.data && response?.isSuccess) {
      const payloadData = {
        sellerWorkspaceId: workspaceId,
        inviteId: response?.data?.customerId,
        startDate: moment(
          new Date(moment().subtract(30, 'days').format('YYYY-MM-DD'))
        ).format('YYYY-MM-DD'),
        endDate: moment(new Date(moment().format('YYYY-MM-DD'))).format(
          'YYYY-MM-DD'
        ),
        divisionId: !_.isEmpty(response?.data?.divisions)
          ? response?.data?.divisions[0]?.divisionId
          : '',
        searchKey: '',
        includeOpeningBalance: true,
        includeOverDue: true,
      };
      fetchSummary(payloadData);
    }
  }, [response]);

  useEffect(() => {
    getConfigDetails({
      workspaceId: workspaceId,
      module: ConfigModule.CREDIT_LIMIT,
      rollback: false,
    });
  }, []);

  const [sortDirection, setSortDirection] = useState('DESC');

  const [sortBy, setSortBy] = useState(
    location?.state?.importSource === 'manual' ? 'pts' : ''
  );
  const [filterEmpty, setFilterEmpty] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [activeModalType, setActiveModalType] = useState('');

  const [addToCartAPI, addToCartAPIResponse] =
    useUpdateActiveOrderItemMutation();

  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const defaultSelectOrderItems = useAppSelector(getDefaultSelectOrderItems);

  const coPopUpRef = useRef<any>();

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

  useEffect(() => {
    if (OrderDetailsSummaryRes?.data && OrderDetailsSummaryRes?.isSuccess)
      setOrderDetailsSummary(OrderDetailsSummaryRes?.data);
  }, [OrderDetailsSummaryRes?.data]);

  useEffect(() => {
    if (response?.data && response?.isSuccess) {
      getCustomerDivisionCreditLimit({
        sellerWorkspaceId: workspaceId,
        inviteId: response?.data?.customerId,
        divisionIds: !_.isEmpty(response?.data?.divisions)
          ? [response?.data?.divisions[0]?.divisionId]
          : [],
      });
    }
  }, [response]);

  const isEditable =
    (getStatus(orderDetailsSummary?.status) === OrderStatusEnum.SUBMITTED ||
      getStatus(orderDetailsSummary?.status) ===
        OrderStatusEnum.SUBMITTED_BY_CUSTOMER) &&
    loggedInUserType === 'cfa';

  const invoiceFilterItems = [
    { id: 'invoiced', value: 'Invoiced', selected: false, eitherOr: true },
    {
      id: 'notInvoiced',
      value: 'Not Invoiced',
      selected: false,
      eitherOr: true,
    },
  ];

  const divisionFilterItems = useMemo(() => {
    let divs = [];
    const items = [];
    editableData?.forEach((item) => {
      if (!divs.includes(item?.divisionId)) {
        divs.push(item?.divisionId);
        items.push({
          id: item?.divisionId,
          value: item?.divisionName,
          selected: false,
          eitherOr: true,
        });
      }
    });
    return items;
  }, [editableData]);

  useEffect(() => {
    if (downloadPoFileResponse?.data && downloadPoFileResponse?.isSuccess) {
      Linking.openURL(downloadPoFileResponse?.data);
    }
  }, [downloadPoFileResponse]);

  const schemeFilterItems = [
    { id: 'Applied', value: 'Applied', selected: false, eitherOr: true },
    { id: 'NotApplied', value: 'Not Applied', selected: false, eitherOr: true },
  ];

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const loginType =
    loggedInUserType === 'principal'
      ? 'principal'
      : loggedInUserType === 'cfa'
      ? 'cfa'
      : 'customer';

  const uploadColumnConfigKey =
    loggedInUserType === 'cfa'
      ? isEditable
        ? 'cfaOrderDetailsUpload'
        : 'orderDetailsUploadCon'
      : 'orderDetailsUpload';

  const uploadOrderConfig = useAppSelector(
    getConfigByTableKey(uploadColumnConfigKey)
  );
  const manualColumnConfigKey =
    loggedInUserType === 'cfa' && !isEditable
      ? 'orderDetailsDefault'
      : `${loggedInUserType}OrderDetailsDefault`;

  const manualDefaultConfig = useAppSelector(
    getConfigByTableKey('orderDetailsDefault')
  );
  const manualOrderConfig = UseTableConfigSelector('OrderDetailsDefault');

  const columnConfig =
    location?.state?.importSource === 'manual' || importSource === 'manual'
      ? loggedInUserType === 'cfa' && !isEditable
        ? manualDefaultConfig
        : manualOrderConfig
      : uploadOrderConfig;
  if (!isUserPermittedToCreateOrder) {
    columnConfig.skuCode = {
      name: 'SKU Code',
      field: 'checkboxNavigate',
      isCheckboxField: false,
    };
  }

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <OrdersDetailsSearchCard
        id={highlight(item?.productVariant?.sku?.toString() ?? '', searchKey)}
        date={moment(item?.createdAt).format('DD/MM/YYYY')}
        title={highlight(
          item?.productVariant?.translations[0]?.name?.toString() ?? '',
          searchKey
        )}
        pts={getFormattedAmount(Number(item?.unitPrice))}
        tax={`${getFormattedAmount(
          Number(item.linePriceWithTax) - Number(item.linePrice)
        )} ${
          item.taxLines && !_.isEmpty(item.taxLines)
            ? `(${item.taxLines[0]?.taxCategory})`
            : ''
        }`}
        orderedAmt={getFormattedAmount(Number(item?.proratedLinePriceWithTax))}
        orderedQty={item?.quantity}
        invoicedItems={item?.invoiceLineSummary?.invoicedItem || 0}
        invoiceAmt={item?.invoiceLineSummary?.totalAmount || '-'}
        enableDivider={true}
      />
    );
  };

  const goBack = () => {
    if (loggedInUserType === 'distributor') {
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method(
          selectedPrincipal.spaceName
        ),
        {
          state: location.state,
        }
      );
    } else if (loggedInUserType === 'principal') {
      navigate(CFA_COMMERCE_APP_ROUTES.ORDERS_LIST, {
        state: location.state,
      });
    } else {
      navigate(CFA_COMMERCE_APP_ROUTES.ORDERS_LIST, { state: location.state });
    }
    dispatch(updateDefaultSelectOrderItems(false));
  };

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const multiMappingId = getSelectedIds(ListInputItemOptions.multiMapping)[0];
  const selectedScheme = getSelectedIds(ListInputItemOptions.scheme)[0];
  const divisionIds = getSelectedIds(ListInputItemOptions.divisions);
  const modifiedQtyId = getSelectedIds(ListInputItemOptions.modifiedQty)[0];

  const selectedInvoice = getSelectedIds(ListInputItemOptions.invoice)[0];
  const getPayload = () => {
    const regexPattern = new RegExp('true');
    const isModified = regexPattern.test(modifiedQtyId);
    let filter: any = {
      ...(selectedScheme ? { scheme: selectedScheme } : {}),
      ...(selectedInvoice ? { invoice: selectedInvoice } : {}),
      divisionIds,
    };

    if (!_.isUndefined(modifiedQtyId)) {
      filter = {
        ...filter,
        modifiedQty: isModified
          ? ModifiedQtyInput.APPLIED
          : ModifiedQtyInput.NOT_APPLIED,
      };
    }
    const body = {
      filter,
      searchKey: searchTerm,
      includeInvoice: true,
      includeTax: true,
      ...(cfaView ? { includeCustomer: true } : {}),
      includePromotions: true,
      sortDirection,
      sortBy,
      customerId: customerId || selectedPrincipal?.inviteId,
    };

    const payload = {
      workspaceId,
      orderId,
      dispatchFilters: Object.keys(appliedFilters)?.length === 0,
      body,
    };
    return payload;
  };
  const isAppliedFilter =
    !_.isUndefined(selectedScheme) ||
    !_.isEmpty(divisionIds) ||
    !_.isUndefined(modifiedQtyId) ||
    !_.isUndefined(selectedScheme) ||
    !_.isUndefined(selectedInvoice);

  const setMultiMapfilterData = () => {
    const regexPattern = new RegExp('true');
    const isTrue = regexPattern.test(multiMappingId);
    if (!_.isUndefined(multiMappingId)) {
      if (isTrue) {
        setFilteredData(
          response?.data?.lines?.filter(
            (item) => item?.isMultiMappingAvailable?.toString() === 'true'
          )
        );
      } else {
        setFilteredData(
          response?.data?.lines?.filter(
            (item) => item?.isMultiMappingAvailable?.toString() === 'false'
          )
        );
      }
    }
  };

  useEffect(() => {
    if (!isEdit) {
      // const isMultiMappingAvailable = filteredData?.filter(
      //   (x) => x?.isMultiMappingAvailable
      // );
      // const isMultiMappingNotAvailable = filteredData?.filter(
      //   (x) => !x?.isMultiMappingAvailable
      // );

      // if (sortBy === 'multiMapping') {
      //   if (sortDirection === 'ASC') {
      //     setFilteredData([
      //       ...isMultiMappingAvailable,
      //       ...isMultiMappingNotAvailable,
      //     ]);
      //   } else if (sortDirection === 'DESC') {
      //     setFilteredData([
      //       ...isMultiMappingNotAvailable,
      //       ...isMultiMappingAvailable,
      //     ]);
      //   }
      //   return;
      // }

      if (sortBy === 'sequence') {
        const data = [...filteredData];
        if (sortDirection === 'ASC') {
          setFilteredData(data?.sort((a, b) => b?.sequence - a?.sequence));
        } else {
          setFilteredData(data?.sort((a, b) => a?.sequence - b?.sequence));
        }
        return;
      }
      setMultiMapfilterData();

      if (
        workspaceId &&
        orderId &&
        sortBy !== 'sequence' &&
        (_.isUndefined(multiMappingId) ||
          isAppliedFilter ||
          !_.isUndefined(multiMappingId))
      ) {
        fetch(getPayload());
        dispatch(updateSearchActive(false));
        dispatch(updateSearchKey(''));
      }
    }
  }, [
    workspaceId,
    orderId,
    Object.keys(appliedFilters)?.length && appliedFilters,
    sortBy,
    sortDirection,
  ]);

  useEffect(() => {
    setSortBy('');
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

  useEffect(() => {
    if (workspaceId && orderId && _.isUndefined(multiMappingId)) {
      getOrderDetailsSummary(getPayload());
      dispatch(updateSearchActive(false));
      dispatch(updateSearchKey(''));
    }
  }, [workspaceId, orderId]);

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
    dispatch(
      addListInputItems({
        inputItems: divisionFilterItems,
        key: ListInputItemOptions.divisions,
      })
    );
  }, [isEdit, editableData]);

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

  const onSaveChanges = () => {
    const newLines = [...editableData];

    const updatedLines: UpdatedLine[] = [];

    newLines
      ?.filter((item) => item?.isEdited)
      ?.forEach((line) => {
        const lineData = {
          productVariantId: line?.productVariantId,
          poFileLineId: line?.poFileLineId,
          quantity: line?.deleted ? '0' : line?.newQty?.toString(),
        };
        if (
          line?.remapped &&
          !(
            location?.state?.importSource === 'manual' ||
            importSource === 'manual'
          )
        ) {
          updatedLines?.push({
            ...lineData,
            orderLineId: line?.orderLineId,
          });
        } else {
          updatedLines?.push(lineData);
        }
      });

    saveChanges({
      workspaceId: workspaceId,
      body: {
        orderId: orderId?.toString(),
        customerId: customerId,
        lines: updatedLines,
      },
    });
    setEditableData([]);
  };

  useEffect(() => {
    if (
      !_.isEmpty(editableData) &&
      (updatedData?.actionType !== 'updateLine' || updatedData?.fromAddProduct)
    ) {
      onSaveChanges();
    } else {
      const filteredData_ = filteredData?.map((item) => {
        if (item?.productVariant?.id === updatedData?.productVariantId) {
          return { ...item, updatedQty: updatedData?.updatedLine?.newQty };
        } else {
          return item;
        }
      });
      setFilteredData(filteredData_);
    }
  }, [editableData]);

  const getErrorMessages = (
    errors:
      | string[]
      | {
          msg: string;
          productVariantId: number;
        }[]
  ) => {
    let productNames = '';
    if (typeof errors[0] === 'string') {
      errors?.forEach((string) => {
        const str = string
          ?.replace('The added product ', '')
          ?.replace(' does not belong to the given head division', '')
          ?.replace('cannot be mapped to the product variant', '');
        productNames =
          productNames + (errors?.length > 1 ? `${str}, ` : `${str} `);
      });
      setErrorMessage(
        `Product${
          errors?.length > 1 ? 's' : ''
        } ${productNames} Cannot be added as ${
          errors?.length > 1 ? 'they do' : 'it does'
        } not belong to the Order Header division`
      );
      setToast(true);
      setTimeout(() => {
        setToast(false);
      }, 12000);
    }
  };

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
    if (
      saveChangesResponse?.isSuccess &&
      _.isEmpty(saveChangesResponse?.data?.errors)
    ) {
      const ids =
        saveChangesResponse?.data?.order?.lines?.map(
          (x) => x?.productVariant?.id
        ) ?? [];
      const sequences =
        saveChangesResponse?.data?.order?.lines?.map((x) => x?.sequence) ?? [];
      const isIncludes = filteredData?.some(
        (x) =>
          ids?.includes(x?.productVariant?.id) ||
          sequences?.includes(x?.sequence)
      );
      if (
        isIncludes &&
        updatedData?.actionType !== 'addLine' &&
        updatedData?.actionType !== 'addMultipleLines'
      ) {
        setFilteredData(
          filteredData?.map((item) => {
            const product = saveChangesResponse?.data?.order?.lines?.find(
              (x) => x?.productVariant.id === item?.productVariant?.id
            );
            const orderLine = saveChangesResponse?.data?.orderLines?.find(
              (x) => x?.productVariantId === item?.productVariant?.id
            );
            const taxCategory = orderLine?.productVariant?.taxCategory?.name;

            const sequenceProduct =
              saveChangesResponse?.data?.order?.lines?.find(
                (x) => x?.sequence === item?.sequence
              );
            const commonData = {
              minOrderQty: orderLine?.minOrderQty,
            };
            if (item?.productVariant?.id === product?.productVariant?.id) {
              return product?.taxLines?.length > 0
                ? {
                    ...product,
                    taxLines: [{ ...product.taxLines[0], taxCategory }],
                    ...commonData,
                  }
                : { ...product, ...commonData };
            } else if (
              !_.isUndefined(item.sequence) &&
              sequenceProduct?.sequence === item.sequence
            ) {
              return sequenceProduct;
            } else {
              return item;
            }
          })
        );
      } else if (saveChangesResponse.data?.order?.lines?.length > 0) {
        const lines = saveChangesResponse?.data?.order?.lines ?? [];
        setFilteredData([...filteredData, ...lines]);
      } else if (_.isEmpty(saveChangesResponse.data?.order?.lines)) {
        setFilteredData((prevState) => {
          return prevState?.filter(
            (x) => x?.productVariant?.id !== updatedData?.productVariantId
          );
        });
      }
      setOrderDetailsSummary(saveChangesResponse?.data?.order);
      updatedData?.actionType !== 'addLine' &&
        !updatedData?.fromAddProduct &&
        setIsOpenAddProduct(false);
      dispatch(updateSearchActive(false));
      dispatch(updateSearchKey(''));
    } else if (!_.isEmpty(saveChangesResponse?.data?.errors)) {
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
      setIsEdit(false);
      setIsOpenAddProduct(false);
      getErrorMessages(saveChangesResponse?.data?.errors);
    } else if (saveChangesResponse?.isError) {
      setIsOpenAddProduct(false);
      if ((saveChangesResponse?.error as any)?.data?.message?.message) {
        dispatch(
          showToast({
            message: (saveChangesResponse?.error as any)?.data?.message
              ?.message,
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
      } else {
        setIsOpenAddProduct(false);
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
  }, [saveChangesResponse]);

  useEffect(() => {
    if (
      !_.isEmpty(response?.data?.lines) &&
      (_.isUndefined(multiMappingId) ||
        isAppliedFilter ||
        !_.isUndefined(multiMappingId))
    ) {
      !_.isUndefined(multiMappingId)
        ? setMultiMapfilterData()
        : setFilteredData(response?.data?.lines);

      setImportSource(response?.data?.poFile?.importSource);
      setFilterEmpty(false);
    } else if (_.isUndefined(response?.data?.lines)) {
      setFilteredData([]);
    } else if (
      sortBy !== 'multiMapping' &&
      sortBy !== 'sequence' &&
      _.isUndefined(multiMappingId)
    ) {
      setFilteredData([]);
      setFilterEmpty(true);
    }
  }, [response, Object.keys(appliedFilters)?.length && appliedFilters]);

  // clear the applied filters on unmount
  useEffect(() => {
    return () => {
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };
  }, []);

  useEffect(() => {
    if (searchTerm.length !== 0 && activeSearchScreen === searchScreenName) {
      setFilteredData(
        response?.data?.lines?.filter((item) => {
          return (
            item?.productVariant?.sku
              ?.toLowerCase()
              .includes(searchTerm?.toLowerCase()) ||
            item?.productVariant?.translations[0]?.name
              ?.toLowerCase()
              .includes(searchTerm?.toLowerCase())
          );
        })
      );
    } else {
      const lines = saveChangesResponse?.data?.order?.lines ?? [];
      setFilteredData(filteredData);
    }
  }, [searchTerm]);

  useEffect(() => {
    if (isEdit) {
      let tempData = [...editableData];
      if (sortBy === 'pts') {
        if (sortDirection === 'ASC') {
          tempData = tempData?.sort((a, b) => a.pts - b.pts);
        } else {
          tempData = tempData?.sort((a, b) => b.pts - a.pts);
        }
      }

      if (sortBy === 'sequence') {
        if (sortDirection === 'ASC') {
          tempData = tempData?.sort((a, b) => b?.sequence - a?.sequence);
        } else {
          tempData = tempData?.sort((a, b) => a?.sequence - b?.sequence);
        }
      }

      // if (sortBy === 'multiMapping') {
      //   if (sortDirection === 'ASC') {
      //     tempData = tempData?.sort((a, b) =>
      //       a?.multiMapping > b?.multiMapping
      //         ? 1
      //         : b?.multiMapping > a?.multiMapping
      //         ? -1
      //         : 0
      //     );
      //   } else {
      //     tempData = tempData?.sort((a, b) =>
      //       a?.multiMapping > b?.multiMapping
      //         ? -1
      //         : b?.multiMapping > a?.multiMapping
      //         ? 1
      //         : 0
      //     );
      //   }
      // }

      if (!_.isUndefined(multiMappingId)) {
        const regexPattern = new RegExp('true');
        const isTrue = regexPattern.test(multiMappingId);
        if (isTrue) {
          tempData = tempData?.filter((item) => item?.multiMapping === 'true');
        } else {
          tempData = tempData?.filter((item) => item?.multiMapping === 'false');
        }
      }
      if (!_.isUndefined(selectedScheme)) {
        if (selectedScheme === 'Applied') {
          tempData = tempData?.filter(
            (item) => item?.productTitle?.promotionId !== 0
          );
        } else {
          tempData = tempData?.filter(
            (item) => item?.productTitle?.promotionId === 0
          );
        }
      }
      if (!_.isUndefined(divisionIds) && divisionIds?.length) {
        tempData = tempData?.filter((item) =>
          divisionIds?.includes(item?.divisionId)
        );
      }
      setFilteredEditableData(tempData);
    }

    if (
      workspaceId &&
      orderId &&
      sortBy !== 'sequence' &&
      (_.isUndefined(multiMappingId) ||
        isAppliedFilter ||
        !_.isUndefined(multiMappingId))
    ) {
      fetch(getPayload());
      dispatch(updateSearchActive(false));
      dispatch(updateSearchKey(''));
    }
  }, [
    Object.keys(appliedFilters)?.length && appliedFilters,
    sortBy,
    sortDirection,
  ]);

  useEffect(() => {
    setFilteredEditableData(editableData);
  }, [editableData]);

  const [downloadOrderDetails, downloadOrderDetailsResponse] =
    useLazyDownloadOrderDetailsQuery();
  useEffect(() => {
    if (downloadOrderDetailsResponse?.status === 'fulfilled') {
      const blob = new Blob([downloadOrderDetailsResponse?.data], {
        type: 'text/csv',
      });
      const filename = `${response.data?.refOrderNumber ?? orderId}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadOrderDetailsResponse]);

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  const onDownloadOrder = () => {
    downloadOrderDetails({
      workspaceId: workspaceId,
      orderId: response?.data?.id?.toString(),
      customerId:
        selectedCustomer?.id || selectedPrincipal?.inviteId || customerId,
    });
  };

  const onReorder = () => {
    const lines = [];
    if (response?.data?.lines?.length > 0) {
      selectedIds.forEach((id) => {
        const selectedLine = response?.data?.lines.find(
          (line) => line.id === id
        );
        if (selectedLine) {
          lines.push({
            productVariantId: selectedLine?.productVariant?.id,
            quantity: selectedLine?.quantity,
          });
        }
      });
    }
    addToCartAPI({
      body: {
        customerId:
          principalWorkspaceDetails?.inviteId ||
          selectedCustomer?.id ||
          response?.data?.customerId,
        sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
        lines: lines,
      },
      sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
    });
    dispatch(updateDefaultSelectOrderItems(false));
  };

  const updateEditableData = (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData,
    poFileLineId?: string,
    newLines?: EditLineData[],
    fromAddProduct?: boolean
  ) => {
    setUpdatedData({
      productVariantId: productVariantId,
      updatedLine: updatedLineData,
      actionType: actionType,
      fromAddProduct: fromAddProduct,
    });

    const isProductIncludes = editableData?.some(
      (line) => line?.productVariantId === productVariantId
    );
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
              if (item?.productVariantId === productVariantId) {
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
      case 'updateLine':
        if (isProductIncludes) {
          setEditableData(
            editableData?.map((item) => {
              if (item?.productVariantId === productVariantId) {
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
      case 'deleteLine':
        setActiveModalType('deleteLine');
        setShowWarningModal(true);
        break;
      case 'addMultipleLines':
        setEditableData((prevState) => {
          return [...prevState, ...newLines];
        });
        break;
      default:
        return;
    }
  };

  useEffect(() => {
    if (
      addToCartAPIResponse?.isSuccess &&
      !addToCartAPIResponse?.isUninitialized
    ) {
      if (addToCartAPIResponse?.data?.orders.length !== 0) {
        let count = 0;
        addToCartAPIResponse?.data?.orders?.forEach((order) => {
          count += order?.orderLine?.length;
        });
        setSuccessfulReorderCount(count);
        setReorderSuccessToast(true);
      }
      if (addToCartAPIResponse?.data?.errors.length !== 0) {
        const failedProducts = [];
        addToCartAPIResponse?.data?.errors?.forEach((error) => {
          const errStatus = error.msg;
          const pvId = error.productVariantId;
          const product = response?.data?.lines?.find((line) => {
            return line?.productVariant?.id === Number(pvId);
          });
          failedProducts.push({
            name: product?.productVariant?.translations[0].name,
            status: errStatus,
          });
        });
        setReorderFailProducts(failedProducts);
        setReorderFailToast(true);
      }
      setSelectedIds([]);
    }
  }, [addToCartAPIResponse]);

  useEffect(() => {
    if (reorderSuccessToast || reorderFailToast) {
      setTimeout(() => {
        setReorderSuccessToast(false);
        setReorderFailToast(false);
      }, 8000);
    }
  }, [reorderSuccessToast, reorderFailToast]);

  useEffect(() => {
    if (loggedInUserType === 'cfa') {
      dispatch(
        updateSelectedCustomerDetails({
          id: response?.data?.customerId,
          name: response?.data?.distributorName,
        })
      );
    }
  }, [response]);

  const listInputItems = useMemo(() => {
    let defaultItems = [
      ListInputItemOptions.invoice,
      ListInputItemOptions.divisions,
      ListInputItemOptions.scheme,
    ];
    if (
      loggedInUserType === 'cfa' &&
      !(location?.state?.importSource === 'manual' || importSource === 'manual')
    ) {
      if (isEdit) {
        return [
          ListInputItemOptions.divisions,
          ListInputItemOptions.scheme,
          ListInputItemOptions.multiMapping,
        ];
      }
      return [...defaultItems, ListInputItemOptions.multiMapping];
    }
    if (Number(response?.data?.discount) === 0) {
      return [ListInputItemOptions.invoice, ListInputItemOptions.divisions];
    }
    return defaultItems;
  }, [loggedInUserType, location, importSource, isEdit]);

  const reorderFailList = () => {
    return (
      <View style={{ height: 80, overflow: 'scroll' }}>
        {reorderFailProducts?.map((item, index) => {
          return (
            <Text
              style={{
                ...theme.fontConfig.regular,
                color: '#808285',
                fontSize: 13,
                marginBottom: 2,
              }}
            >
              {index + 1}. {item?.name} - {item?.status}
            </Text>
          );
        })}
      </View>
    );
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

  const disableSaveChanges = useMemo(() => {
    if (editableData?.length === 0) {
      return true;
    }
    if (response?.data?.lines?.length !== editableData?.length) {
      return false;
    }
    for (let i = 0; i < editableData.length; i++) {
      if (editableData[i].isEdited) {
        return false;
      }
    }
    return true;
  }, [editableData]);

  const multiMappingAvailable = useMemo(() => {
    for (let i = 0; i < response?.data?.lines?.length; i++) {
      if (response?.data?.lines[i]?.isMultiMappingAvailable) {
        return true;
      }
    }
    return false;
  }, [response]);

  const getActiveModal = () => {
    if (activeModalType === 'saveSuccess') {
      return renderWarningModal({
        type: 'success',
        title: 'Success',
        description: 'Order has been updated successfully.',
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

  const [updateCoNumber, updateCoNumberResponse] = useUpdateOrderMutation();

  const onConfirmOrder = (coNo: string) => {
    const orderLines = [];
    selectedIds?.forEach((item: number) => {
      console.log('item: ', item);
      const selectedLine = response?.data?.lines?.find(
        (line) => line?.id === item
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

  useEffect(() => {
    if (updateCoNumberResponse?.isSuccess && updateCoNumberResponse?.data) {
      fetch(getPayload());
      setSelectedIds([]);
      getOrderDetailsSummary(getPayload());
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

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, marginHorizontal: 10 }}
    >
      <OrderDetailsHeader
        value={orderDetailsSummary?.refOrderNumber}
        goBack={goBack}
        status={getStatus(orderDetailsSummary?.status)}
        tagRequired={true}
        isCfaView={cfaView}
        onSubmit={onSubmitOrder}
        onDownload={onDownloadOrder}
        invoices={
          orderDetailsSummary?.invoiceSummary?.invoices?.map((x) => ({
            id: x.invoiceId,
            invoiceNumber: x.invoiceNumber,
          })) ?? []
        }
        selectedIds={selectedIds}
        onReorder={onReorder}
        isReordering={addToCartAPIResponse?.isLoading}
        showReOrderIcon={loggedInUserType !== 'principal' ? true : false}
        isDataEmpty={response?.data?.lines?.length === 0}
        disableSaveChanges={disableSaveChanges}
        multiMappingAvailable={multiMappingAvailable}
        openAuditLogs={setOpenAuditLogs}
        onConfirmOrder={onConfirmOrder}
        unconfirmedLines={unconfirmedLines}
        isConfirming={updateCoNumberResponse?.isLoading}
        coPopUpRef={coPopUpRef}
        poFileDetails={{
          importSource: orderDetailsSummary?.poFile?.importSource,
          documentDate: orderDetailsSummary?.documentDate,
        }}
        onPoFileDownload={
          response?.data?.poFile?.importSource === 'upload'
            ? () =>
                downloadPoFileDetails({
                  workspaceId,
                  poFileId: response?.data?.poFile.id,
                })
            : undefined
        }
        summaryResponse={
          summaryResponse?.data?.customers?.length > 0 &&
          summaryResponse?.data?.customers[0]
        }
        isDivisionCredit={showCreditLimit}
      />
      <MultiToast
        toastsInfoList={[
          {
            open: reorderSuccessToast,
            onClose: () => setReorderSuccessToast(false),
            toastType: MultiToastType.SUCCESS,
            onButtonClick: () => dispatch(toggleCartModal()),
            title: `Selected products are moved to Cart!`,
            description: `Your re-ordered items have been successfully added to your cart. Review and proceed with check out to place the order.`,
            buttonText: 'Review Cart',
            showButton: true,
          },
          {
            open: reorderFailToast,
            onClose: () => setReorderFailToast(false),
            title:
              reorderFailProducts?.length + " products can't be added to Cart!",
            description: 'Below are the list are products not added to cart.',
            toastType: MultiToastType.DANGER,
            extraComponents: reorderFailList(),
          },
        ]}
      />
      <OrderDetailsSummary
        summary={orderDetailsSummary}
        isCfaView={cfaView}
        showCreditLimit={showCreditLimit}
        creditLimit={creditLimit}
      />
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          borderRadius: 4,
          marginBottom: 8,
        }}
      >
        <View style={{ paddingLeft: 18, paddingRight: 12 }}>
          <CustomHeader
            left={['heading']}
            right={['search', 'filter', 'columns', 'other']}
            heading={{ text: 'Order Details' }}
            filter={{
              listInputItemOptions:
                location?.state?.importSource === 'manual' ||
                importSource === 'manual'
                  ? listInputItems
                  : [...listInputItems, ListInputItemOptions.modifiedQty],
              stringInputItemOptions: [],
            }}
            search={{
              renderSearchCard: renderSearchCard,
              searchData: [],
              handleKeyEnter: () => {},
              showSearchCard: false,
              isLoading: false,
              onCancelSearch: () => dispatch(updateSearchKey('')),
              placeholderText: 'Search by SKU and Product Title',
              searchActiveScreen: searchScreenName,
            }}
            extraJSXElements={
              isEditable
                ? [
                    <Pressable
                      onPress={() => {
                        dispatch(updateSearchActive(false));
                        dispatch(updateSearchKey(''));
                        dispatch(clearAppliedFilter());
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
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                dispatch(
                  updateColumnToggleState({
                    key:
                      !isEditable && loggedInUserType === 'cfa'
                        ? 'orderDetailsDefault'
                        : `${loginType}OrderDetailsDefault`,

                    toggleColumn: val.key,
                  })
                );

                dispatch(
                  updateColumnToggleState({
                    key: uploadColumnConfigKey,
                    toggleColumn: val.key,
                  })
                );
              },
            }}
          />
          <AppliedSmartFilterView />
        </View>
        <View style={{ zIndex: 0, flex: 1 }}>
          {response?.isLoading ? (
            <View
              // @ts-ignore
              style={{ height: '72vh' }}
            >
              <TableSkeleton columnCount={5} />
            </View>
          ) : !_.isEmpty(filteredData) ? (
            <OrderDetailsList
              data={filteredData}
              response={response}
              setData={setFilteredData}
              updateEditableData={updateEditableData}
              setSelectedId={setSelectedId}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              setIsOpen={setIsOpenProductDetails}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={columnConfig}
              defaultSelectOrderItems={defaultSelectOrderItems}
              isEditable={isEditable}
              poFileId={response?.data?.poFile?.id}
              saveChangesResponse={saveChangesResponse}
              onSave={function (updatedLine: {
                orderId: string;
                qty: string;
                productVariantId: number;
                price?: number;
                orderLineId?: number;
                poFileLineId?: string;
              }) {
                throw new Error('Function not implemented.');
              }}
              onDelete={function (selectedLine: LineData) {
                throw new Error('Function not implemented.');
              }}
              isLoading={false}
              editingLineId={''}
              replacingLine={undefined}
              setReplacingLine={function (val: LineData) {
                throw new Error('Function not implemented.');
              }}
            />
          ) : (
            <EmptyView
              image={SVGS.NoProducts}
              minHeight={'72vh'}
              header={
                filterEmpty
                  ? 'Sorry, we couldn’t find any orders.'
                  : 'No matching orders for the applied filter.'
              }
              subHeader={''}
            />
          )}
        </View>
      </LinearGradientCard>
      <AddProductDrawer
        open={isOpenAddProduct}
        closeDrawer={() => {
          setIsOpenAddProduct(false);
        }}
        editableData={getFilteredList(filteredData)}
        updateEditableData={updateEditableData}
        setSelectedId={setSelectedId}
        setIsOpen={setIsOpenProductDetails}
      />
      <ProductDetailsDrawer
        open={isOpenProductDetails}
        closeDrawer={() => {
          setIsOpenProductDetails(false);
          setSelectedId(0);
        }}
        selectedId={selectedId}
        includeSku={false}
      />
      <OrderLogs
        open={openAuditLogs}
        closeDrawer={() => {
          setOpenAuditLogs(false);
        }}
        orderId={response?.data?.id}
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

export default OrderDetailsScreen;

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
