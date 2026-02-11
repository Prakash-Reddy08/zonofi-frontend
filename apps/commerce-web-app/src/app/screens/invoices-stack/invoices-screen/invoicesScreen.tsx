import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Text, View, Platform } from 'react-native';
import {
  InvoicesList,
  CustomerDetails_,
  InvoiceSummaryCardGroup,
  InvoicesSearchCard,
  InvoicePaymentSummaryStatus,
  InvoiceDownloadAction,
  InvoiceBulkActionsDropdown,
} from '@zonofi/commerce-invoices-stack';
import moment from 'moment-timezone';
import { useNavigate } from 'react-router-dom';
import _, { isEmpty } from 'lodash';
import { StyleSheet } from 'react-native';
import {
  CFA_COMMERCE_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  CustomSvg,
  EmptyViewNew,
  Hoverable,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';

import {
  ListInputItemOptions,
  getSelectedFilterIds,
  getSelectedFilterValues,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  Invoice,
  updateSearchKey,
  useAppSelector,
  useLazyGetDaybookSummaryQuery,
  useLazyGetInvoiceListQuery,
  updateColumnToggleState,
  getPrincipalWorkspaceDetails,
  useGetLoggedInUserType,
  InvoiceRequest,
  getChatActionDrawer,
  getWorkspaceId,
  getSelectedPrincipalAccount,
  ColumnConfig,
  updateChatActionDrawer,
  MultiToastType,
  updateActionToastData,
  updateActionToastDataVisibility,
  getActionToastData,
  clearAppliedFilter,
  SiftScreenEnum,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import {
  CustomHeader,
  AppliedSmartFilterView,
  MultiToast,
} from '@zonofi/seller-design-system';
import './invoice.scss';
import DispatchNoteScreen from '../dispatch-note/dispatch-note-screen';
import { ChatActionType, MessageType } from '@zonofi/common';
import { usePublishMessage } from '@zonofi/chats-common';
import {
  ChatActionViewInvoiceDrawer,
  ChatActionSendPaymentRequest,
  PaymentReminderDrawer,
  SendInvoiceDrawer,
} from '@zonofi/commerce-common';
import { ZoButton, ZoToast } from '@zonofi/zo-components';
import { Tooltip } from '@mui/material';
import { principalInvoiceScreenConfig } from '../principalInvoiceConfig';
interface searchInvoice {
  workspaceId: string;
  searchKey: string;
  inviteId?: string;
}

export const InvoicesScreen: React.FC = () => {
  const { publishBotMessage, publishToBotRes } = usePublishMessage();
  const [getPaymentInvoiceRecords, invoicesResponse] =
    useLazyGetInvoiceListQuery();
  const [getPaymentInvoicesSearchList, searchResponse] =
    useLazyGetInvoiceListQuery();
  const [getPaymentInvoicesSearchEnterList, searchEnterResponse] =
    useLazyGetInvoiceListQuery();
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const navigate = useNavigate();
  const [pageSize, setPageSize] = useState(20);
  const [openCalender, setOpenCalender] = useState(false);
  const [openPaymentReminderDrawer, setOpenPaymentReminderDrawer] =
    useState<boolean>(false);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const [fetchInvoiceSummary, invoiceSummary] = useLazyGetDaybookSummaryQuery();
  const { timetoken } = actionDrawer;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const currentTheme = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrinci = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId = selectedPrinci?.principalWorkspaceId || workspaceId;
  const selectedPrincipalName = selectedPrincipal.spaceName;
  const { theme } = currentTheme;

  const loggedInUserType = useGetLoggedInUserType();
  const loginType =
    loggedInUserType === 'principal'
      ? 'principal'
      : loggedInUserType === 'cfa'
        ? 'cfa'
        : 'customer';

  useEffect(() => {
    if (publishToBotRes?.isSuccess) {
      const numberOfInvoices = customerDetails?.invoices?.length ?? 0;
      const numberOfCustomers = new Set(
        customerDetails?.invoices?.map((x) => x.inviteId)
      ).size;
      console.log('numberOfInvoices: ', numberOfInvoices);
      console.log('numberOfCustomers: ', numberOfCustomers, customerDetails);
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Payment Request Sent',
          description: `${numberOfInvoices} Invoices sent to ${numberOfCustomers} customers`,
          type: MultiToastType.SUCCESS,
        })
      );
    }
  }, [publishToBotRes]);

  useEffect(() => {
    if (invoicesResponse?.isSuccess && invoicesResponse?.data) {
      setStartRecord(invoicesResponse?.data?.startRecord);
      setEndRecord(invoicesResponse?.data?.endRecord);
      setTotalCount(invoicesResponse?.data?.totalInvoices);
    }
  }, [invoicesResponse]);
  const [pageNo, setPageNo] = useState(1);
  const [sortBy, setSortBy] = useState('invoiceDate');
  const actionToastData = useAppSelector(getActionToastData);
  const searchText = useAppSelector(getSearchKey);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(20);
  const [totalCount, setTotalCount] = useState(0);
  const [selectedTab, setSelectedTab] = useState(0);
  const [customerName, setCustomerName] = useState<string>('');
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails_>();
  const [paymentReqPayloadDetails, setPaymentReqPayloadDetails] = useState<{
    amount: number;
    inviteId: string;
    invoiceId: string;
    docNumber: string;
    invoiceDate: string;
  }>({
    amount: 0,
    inviteId: '',
    invoiceId: '',
    docNumber: '',
    invoiceDate: '',
  });
  const [bulkInvoiceDownload, setBulkInvoiceDownload] =
    useState<boolean>(false);
  const [bulkSendPaymentRequest, setBulkPaymentRequest] =
    useState<boolean>(false);

  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [sortDirection, setSortDirection] = useState('DESC');
  const [selectedInvoiceIds, setSelectedInvoiceIds] = useState<
    { id: ''; docNumber: ''; inviteId: ''; amount: ''; invoiceDate: '' }[]
  >([]);
  const [multiSelection, setMultiSelection] = useState(false);
  const [toast, setToast] = useState<{
    toastMessage: string;
    displayToast: boolean;
  }>({
    toastMessage: '',
    displayToast: false,
  });
  const [openSendInvoiceDrawer, setOpenSendInvoiceDrawer] =
    useState<boolean>(false);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string>('');
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const getSelectedValues = (key) =>
    getSelectedFilterValues(appliedFilters, key);

  const showInvoiceDrawer = useMemo(() => {
    return (
      actionDrawer?.open && actionDrawer?.type === ChatActionType.VIEW_INVOICE
    );
  }, [actionDrawer]);

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  const endDate = `${moment(
    new Date(moment().format('YYYY-MM-DD')),
    'DD/MM/YYYY'
  ).format('YYYY-MM-DD')} 23:59:59`;

  const startDate = `${moment(
    new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    'DD/MM/YYYY'
  ).format('YYYY-MM-DD')} 00:00:00`;

  const invoiceConfig = principalInvoiceScreenConfig;
  const columnKey =
    loggedInUserType === 'distributor'
      ? 'customerInvoice'
      : `${loggedInUserType}Invoice`;

  const renderSearchCard = (item: Invoice, searchKey: string) => {
    return (
      <InvoicesSearchCard
        InvoiceDate={item?.invoiceDate}
        docNumber={item?.docNumber}
        customerName={item?.customerName}
        dueOn={''}
        dueDate={item?.dueDate}
        invoiceAmount={item?.invoiceAmount}
      />
    );
  };
  const invoiceStatus = getSelectedIds(ListInputItemOptions.invoiceStatus)[0];
  const inviteId = getSelectedIds(
    ListInputItemOptions.cfaPrincipalCustomers
  )[0];

  const fetchInvoices = () => {
    let requestObject: InvoiceRequest = {
      endDate: !_.isEmpty(selectedDateFilters)
        ? `${moment(dateSelectionRange?.endDate, 'DD/MM/YYYY').format(
            'YYYY-MM-DD'
          )} 23:59:59`
        : endDate,
      startDate: !_.isEmpty(selectedDateFilters)
        ? `${moment(dateSelectionRange?.startDate, 'DD/MM/YYYY').format(
            'YYYY-MM-DD'
          )} 00:00:00`
        : startDate,
      pageNo: pageNo,
      pageSize,
      sortBy: sortBy,
      sortDirection: sortDirection,
      ...(invoiceStatus ? { invoiceStatus } : []),
      ...(inviteId ? { inviteId } : []),
      workspaceId: selectedPrincipal.sellerId,
      ...(loggedInUserType === 'distributor'
        ? { inviteId: selectedPrincipal.inviteId }
        : []),
      dispatchFilter: _.isEmpty(inviteId) && _.isEmpty(invoiceStatus),
    };

    if (invoiceStatus?.length > 0) {
      requestObject = {
        invoiceStatus,
        ...requestObject,
      };
    }

    getPaymentInvoiceRecords(requestObject);
  };

  useEffect(() => {
    setPageNo(1);
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

  useEffect(() => {
    fetchInvoices();
  }, [
    pageNo,
    sortBy,
    sortDirection,
    pageSize,
    selectedPrincipal.sellerId,
    Object.keys(appliedFilters)?.length && appliedFilters,
  ]);

  const getInvoiceSummary = () => {
    fetchInvoiceSummary({
      daybookSummaryRequest: {
        endDate: `${moment(dateSelectionRange.endDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )} 23:59:59`,
        startDate: `${moment(dateSelectionRange.startDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )} 00:00:00`,
        ...(inviteId ? { inviteId } : []),
      },
      workspaceId: selectedPrincipal.sellerId || workspaceId,
    });
  };

  const summaryData = [
    {
      id: InvoicePaymentSummaryStatus.All_Payments,
      amount:
        invoicesResponse?.data?.aggregation?.totalInvoiceAmount?.toString() ??
        '0',
    },
    {
      id: InvoicePaymentSummaryStatus.Paid,
      amount:
        invoicesResponse?.data?.aggregation?.totalPaidAmount?.toString() ?? '0',
    },
    {
      id: InvoicePaymentSummaryStatus.UnPaid,
      amount:
        (
          (invoicesResponse?.data?.aggregation?.totalInvoiceAmount || 0) -
          (invoicesResponse?.data?.aggregation?.totalPaidAmount || 0)
        ).toString() ?? '0',
    },
    {
      id: InvoicePaymentSummaryStatus.OverDue,
      amount: invoicesResponse?.data?.aggregation?.dueAmount?.toString() ?? '0',
    },
  ];

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const getInvoicesSearchList = (eventType) => {
    const payloadObj: searchInvoice = {
      workspaceId: selectedPrincipal.sellerId,
      searchKey: searchText,
      ...(selectedPrincipal.inviteId && loggedInUserType === 'distributor'
        ? { inviteId }
        : []),
    };

    if (eventType === 'searchTerm') {
      getPaymentInvoicesSearchList(payloadObj);
    } else {
      const res = getPaymentInvoicesSearchEnterList(payloadObj);
      res.then((x) => {
        x.data?.invoices && setIsSearchShow(true);
      });
    }
  };

  const removeCheckboxes = () => {
    setBulkInvoiceDownload(false);
    setBulkPaymentRequest(false);
    setSelectedInvoiceIds([]);
  };

  const tempColumnConfig = useMemo(() => {
    if (bulkInvoiceDownload || bulkSendPaymentRequest) {
      const modifiedConfig: Record<any, ColumnConfig> = {
        ...invoiceConfig,
        invoiceNumberDate: {
          ...invoiceConfig.invoiceNumberDate,
          isCheckboxField: true,
        },
      };
      return modifiedConfig;
    } else {
      return invoiceConfig;
    }
  }, [bulkInvoiceDownload, bulkSendPaymentRequest, invoiceConfig]);

  const columnConfig: Record<any, ColumnConfig> = useMemo(() => {
    const { ...rest } = tempColumnConfig;
    return rest;
  }, [tempColumnConfig]);

  React.useEffect(() => {
    if (searchText?.length > 2) {
      setShowSearchCard(true);
      getInvoicesSearchList('searchTerm');
    }

    if (searchText?.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchText]);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getInvoicesSearchList('keyEnter');
  };

  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        console.log('Escape key clicked');
        event.preventDefault();
        removeCheckboxes();
      }
    };

    window.addEventListener('keydown', handleEscapeKey);

    return () => {
      window.removeEventListener('keydown', handleEscapeKey);
    };
  }, []);

  useEffect(() => {
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  const listData =
    isSearchShow && searchEnterResponse?.isSuccess
      ? searchEnterResponse?.data?.invoices
      : invoicesResponse?.data?.invoices;

  const navigateDetailPage = (id: string) => {
    const inviteId = listData?.find((x) => x.id === id)?.inviteId ?? '';
    loggedInUserType === 'distributor'
      ? navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.INVOICES_VIEW_DETAILS.method(
            id,
            inviteId,
            selectedPrincipalName
          )
        )
      : navigate(
          CFA_COMMERCE_ROUTES_VARIABLES.INVOICE_VIEW_DETAILS(id, inviteId)
        );
  };

  const onPublishMessage = async (
    type: MessageType,
    data: any,
    text?: string,
    isBot?: boolean,
    onSuccess?: () => void
  ) => {
    try {
      const message: any = {
        ...data,
        text,
        source: '',
      };

      await publishBotMessage(sellerWorkspaceId, message, onSuccess);
    } catch (e) {
      console.error(e);
    }
  };

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        flex: 1,
      }}
    >
      <div className="invoice-header">
        <div
          className="invoice-tab"
          onClick={() => setSelectedTab(0)}
          style={{
            borderBottom: `${selectedTab === 0 ? '3px solid #2C9AD9' : ''}`,
          }}
        >
          <span
            style={{
              // ...theme.fontConfig.semiBold,
              fontFamily:
                selectedTab === 0
                  ? theme.fontConfig.semiBold.fontFamily
                  : theme.fontConfig.regular.fontFamily,
              fontSize: '16px',
              color: selectedTab === 0 ? '#2C9AD9' : '#242B35',
            }}
          >
            Invoices
          </span>
        </div>
        <div
          className="invoice-tab"
          onClick={() => setSelectedTab(1)}
          style={{
            borderBottom: `${selectedTab === 1 ? '3px solid #2C9AD9' : ''}`,
            marginBottom: `${selectedTab === 1 && '0px'}`,
          }}
        >
          <span
            style={{
              // ...theme.fontConfig.semiBold,
              fontFamily:
                selectedTab === 1
                  ? theme.fontConfig.semiBold.fontFamily
                  : theme.fontConfig.regular.fontFamily,
              fontSize: '16px',
              color: selectedTab === 1 ? '#2C9AD9' : '#242B35',
            }}
          >
            Dispatch Note
          </span>
        </div>
      </div>
      {selectedTab === 0 ? (
        <>
          <View
            style={[
              styles.summaryCard,
              {
                margin: 8,
              },
            ]}
          >
            <Text
              style={{
                fontSize: 20,
                color: theme.enableEdit ? '#9295A5' : theme.text.primary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                marginLeft: 10,
              }}
            >
              Invoices
            </Text>
            <InvoiceSummaryCardGroup summaryData={summaryData} />
          </View>
          <div
            style={{
              padding: '0px 0px',
              marginLeft: 8,
              marginRight: 8,
              backgroundColor: '#ffffff',
              borderRadius: 4,
              boxSizing: 'border-box',
              // zIndex: 999,
            }}
          >
            <div style={{ paddingRight: '12px', boxSizing: 'border-box' }}>
              <CustomHeader
                left={[]}
                right={[
                  'search',
                  'filter',
                  'columns',
                  'calendar',
                  'other',
                  'break',
                  'pagination',
                ]}
                filter={{
                  listInputItemOptions:
                    loggedInUserType === 'distributor'
                      ? [ListInputItemOptions.invoiceStatus]
                      : [
                          ListInputItemOptions.invoiceStatus,
                          ListInputItemOptions.cfaPrincipalCustomers,
                        ],
                }}
                SiftScreenType={SiftScreenEnum.PRINCIPAL_INVOICE_SCREEN}
                calendar={{
                  dateSelectionRange: dateSelectionRange,
                  setDateSelectionRange: setDateSelectionRange,
                  open: openCalender,
                  setOpen: setOpenCalender,
                }}
                pagination={{
                  startRecord: startRecord,
                  endRecord: endRecord,
                  totalRecords: totalCount,
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage: Math.ceil(totalCount / pageSize),
                  pageSize: pageSize,
                  setPageSize: onSelectPage,
                }}
                search={{
                  renderSearchCard: () => null,
                  handleKeyEnter: handleKeyEnter,
                  showSearchCard: false,
                  searchData: searchResponse?.data?.invoices ?? [],
                  isLoading: searchResponse?.isLoading,
                  showEnterIcon: true,
                  onCancelSearch: () => dispatch(updateSearchKey('')),
                  placeholderText: 'Search by customer name, Invoice Number',
                }}
                columnsFilter={{
                  columns: additionalColumns,
                  setColumns: (val) => {
                    dispatch(
                      updateColumnToggleState({
                        key: `${loginType}Invoice`,
                        toggleColumn: val.key,
                      })
                    );
                  },
                }}
                extraJSXElements={[
                  // <Tooltip title="Payment Reminder" arrow>
                  //   <img
                  //     src={SHARED_SVGS.ReminderIcon}
                  //     alt=""
                  //     onClick={() => {
                  //       setOpenPaymentReminderDrawer(true);
                  //     }}
                  //     style={{
                  //       padding: '0px 8px',
                  //       width: '22px',
                  //       height: '22px',
                  //       cursor: 'pointer',
                  //     }}
                  //   />
                  // </Tooltip>,
                  <Hoverable key="reminder-hover">
                    {(isHovered) => (
                      <Tooltip title="Payment Reminder" arrow>
                        <div
                          onClick={() => setOpenPaymentReminderDrawer(true)}
                          style={{
                            backgroundColor: isHovered
                              ? '#EBF6FD'
                              : 'transparent',
                            borderRadius: 4,
                            padding: 5,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {/* <img
                          src={SHARED_SVGS.ReminderIcon}
                          alt="reminder"
                          style={{
                            width: '22px',
                            height: '22px',
                          }}
                        /> */}
                          <CustomSvg
                            svg={SHARED_SVGS.ReminderIconNew}
                            colors={{ fill: isHovered ? '#32A7E8' : '#262626' }}
                            height={24}
                            width={24}
                          />
                        </div>
                      </Tooltip>
                    )}
                  </Hoverable>,
                  <div
                    style={{
                      width: 2,
                      height: 20,
                      backgroundColor: theme.filter.divider,
                      marginLeft: 8,
                      marginRight: 8,
                      display: 'inline-block',
                    }}
                  />,
                  <InvoiceBulkActionsDropdown
                    setBulkInvoiceDownload={setBulkInvoiceDownload}
                    setBulkPaymentRequest={setBulkPaymentRequest}
                  />,
                ]}
              />
            </div>
            <AppliedSmartFilterView />
          </div>

          <div
            style={{
              marginLeft: 8,
              marginRight: 8,
              backgroundColor: '#ffffff',
              borderRadius: 4,
              overflow: 'hidden',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {invoicesResponse?.isUninitialized ||
            invoicesResponse?.isFetching ||
            searchEnterResponse?.isFetching ? (
              <TableSkeleton columnCount={5} />
            ) : listData?.length > 0 ? (
              <InvoicesList
                invoicesList={listData ?? []}
                columnConfig={columnConfig}
                sortDirection={sortDirection}
                setSortDirection={setSortDirection}
                setSelectedIds={setSelectedInvoiceIds}
                selectedIds={selectedInvoiceIds}
                setSortBy={setSortBy}
                handleNavigate={navigateDetailPage}
                selectedInvoiceIds={selectedInvoiceIds}
                setCustomerName={setCustomerName}
                setPaymentReqPayloadDetails={setPaymentReqPayloadDetails}
                bulkInvoiceDownload={bulkInvoiceDownload}
                bulkSendPaymentRequest={bulkSendPaymentRequest}
                setCustomerDetails={setCustomerDetails}
                setMultiSelection={setMultiSelection}
                openSendInvoiceDrawer={openSendInvoiceDrawer}
                setOpenSendInvoiceDrawer={setOpenSendInvoiceDrawer}
                setSelectedInvoiceId={setSelectedInvoiceId}
              />
            ) : appliedFilters &&
              !isEmpty(
                Object.entries(appliedFilters).filter(
                  ([key]) => key !== 'sortField'
                )
              ) ? (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoFilteredResults}
                heading={'No Filter Results Found'}
                text={'Adjust the filters to view relevant invoice.'}
                button={
                  <ZoButton
                    onClick={() => {
                      dispatch(clearAppliedFilter());
                    }}
                    label={'Clear Filter'}
                    className="clear-filter-btn primary-font-semibold"
                  />
                }
              />
            ) : isSearchShow ? (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoSearchResultsImage}
                heading={'No Search Results Found'}
                text={
                  'We couldn’t find any Invoices matching your search. Try a different keyword.'
                }
                textContainerStyles={{
                  width: '320px',
                }}
              />
            ) : (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoInvoicesImage}
                heading={'No Invoices Available'}
                text={
                  'No invoices available yet. This section will display uploaded invoices and their status for tracking collections and dues'
                }
                textContainerStyles={{
                  width: '570px',
                }}
              />
            )}
            {actionDrawer?.type === ChatActionType.SEND_INVOICES && (
              <ChatActionSendPaymentRequest
                onPublishMessage={onPublishMessage}
                fromInvoices_={true}
                customerDetails={customerDetails}
                multiSelection={multiSelection}
                publishToBotRes={publishToBotRes}
              />
            )}
            <SendInvoiceDrawer
              drawerOpen={openSendInvoiceDrawer}
              onClose={() => setOpenSendInvoiceDrawer(false)}
              selectedInvoiceId={selectedInvoiceId}
              setToast={setToast}
              toast={toast}
            />
            <ZoToast
              toastMessage={toast.toastMessage}
              displayToast={toast.displayToast}
              startAdornment={<SHARED_SVGS.VerificationSuccess />}
            />
            {openPaymentReminderDrawer && (
              <PaymentReminderDrawer
                open={openPaymentReminderDrawer}
                onClose={() => setOpenPaymentReminderDrawer(false)}
                setToast={setToast}
              />
            )}
          </div>
          <InvoiceDownloadAction
            selectedInvoiceIds={selectedInvoiceIds}
            setSelectedInvoiceIds={setSelectedInvoiceIds}
            isFooter={true}
            onPublishMessage={onPublishMessage}
            bulkInvoiceDownload={bulkInvoiceDownload}
            bulkSendPaymentRequest={bulkSendPaymentRequest}
            bulkSendPayment={() => {
              const invoices = selectedInvoiceIds?.map((x) => ({
                invoiceDate: x?.invoiceDate,
                amount: Number(x?.amount),
                inviteId: x?.inviteId,
                invoiceId: x?.id,
                docNumber: x?.docNumber,
              }));
              setCustomerDetails({
                invoices,
              });
              setMultiSelection(true);

              dispatch(
                updateChatActionDrawer({
                  open: true,
                  type: ChatActionType.SEND_INVOICES,
                })
              );
            }}
            removeCheckboxes={removeCheckboxes}
          />
        </>
      ) : (
        <DispatchNoteScreen />
      )}

      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}

      {actionDrawer?.type === ChatActionType.VIEW_INVOICE && (
        <div
          className={`threads-order-drawer ${
            showInvoiceDrawer ? 'threads-order-drawer-open' : ''
          } ${
            actionDrawer?.animations ? 'threads-order-drawer-animation' : ''
          }`}
        >
          <ChatActionViewInvoiceDrawer isWindowComponent={false} />
        </div>
      )}
    </div>
  );
};

const styles = StyleSheet.create({
  iconView: {
    width: '52rem',
    height: '52rem',
    borderRadius: '26rem',
    backgroundColor: '#eb7554',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: '25rem',
    right: '15rem',
    zIndex: 9999,
  },
  iconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: '36rem',
  },
  wrapper: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#ce4837',
    bottom: 22,
    left: 24,
    borderRadius: 4,
    width: '452rem',
    height: '79rem',
    position: 'absolute',
  },
  textView: {
    flexBasis: '65%',
  },
  title: {
    marginLeft: 10,
    marginTop: 12,
    color: 'white',
    fontSize: 12,
    fontFamily: Platform.select({
      ios: 'FiraSans-SemiBold',
      android: 'FiraSans-SemiBold',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '600',
    }),
  },
  message: {
    fontSize: 14,
    marginTop: 5,
    color: 'white',
    marginLeft: 10,
    marginBottom: 11,
    fontFamily: Platform.select({
      ios: 'FiraSans-Regular',
      android: 'FiraSans-Regular',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '500',
    }),
  },
  dismissView: {
    marginLeft: 'auto',
    marginRight: 14,
    justifyContent: 'center',
    flexBasis: '20%',
  },
  dismissText: {
    color: 'white',
    textAlign: 'center',
    fontFamily: Platform.select({
      ios: 'FiraSans-SemiBold',
      android: 'FiraSans-SemiBold',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '600',
    }),
  },
  modalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#24252ee3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modal: {
    width: '412px',
    margin: 'auto',
    borderRadius: 12,
    backgroundColor: '#21222b',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  loginButton: {
    width: '280rem',
    height: '56rem',
    borderRadius: '6rem',
    border: 'none',
    marginHorizontal: '15rem',
    marginVertical: '25rem',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  linearGradient: {
    borderRadius: '5rem',
    marginTop: '62rem',
  },
  modalUploadHistory: {
    width: '80%',
    height: '90%',
    borderRadius: 12,
    backgroundColor: '#21222b',
  },
  invoiceHeader: {
    height: '8.75%',
    flexDirection: 'row',
  },
  summaryCard: {
    flexDirection: 'row',
    wdth: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 20,
  },
  invoiceTable: {
    height: '100%',
    overflow: 'hidden',
    borderRadius: 4,
    zIndex: -3,
  },
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
});

export default InvoicesScreen;
