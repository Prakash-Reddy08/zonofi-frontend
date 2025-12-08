import React, { useContext, useEffect, useRef, useState, useMemo } from 'react';
import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  PaymentPaymentSummaryStatus,
  PaymentsList,
  PaymentSummaryCardGroup,
  PaymentsSearchCard,
} from '@zonofi/commerce-payments-stack';
import moment from 'moment-timezone';
import { useNavigate, useLocation } from 'react-router-dom';
import EStyleSheet from 'react-native-extended-stylesheet';
import { toast } from 'react-toastify';
import './payment-screen.scss';
import {
  Button,
  CFA_COMMERCE_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  CustomFooter,
  CustomPopUp,
  CustomSvg,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  colors,
} from '@zonofi/shared';
import { UseTableConfigSelector } from '@zonofi/seller-utilities';
import {
  ListInputItemOptions,
  getSelectedFilterIds,
  getSelectedFilterValues,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  updateSearchKey,
  useAppSelector,
  updateColumnToggleState,
  getPrincipalWorkspaceDetails,
  useGetCustomerPaymentsMutation,
  getWorkspaceId,
  PaymentList,
  useLazyGetPaymentDetailsQuery,
  useGetLoggedInUserType,
  useGetPaymentFilterMutation,
  SiftScreenEnum,
  EpochScreenType,
  getAppliedFiltersByScreen,
  PaymentTransactionStatusEnum,
  PaymentScreenModeEnum,
  PaymentTransactionDoctype,
  getSiftByScreen,
  updateIndividualSiftByKeyAndScreen,
  updateAppliedFiltersByScreen,
  SelectedPaymentsList,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import {
  CustomHeader,
  AppliedSiftFilterView,
  AppliedSmartFilterView,
} from '@zonofi/seller-design-system';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _, { isEmpty } from 'lodash';
import { Hoverable } from 'react-native-web-hover';
import { TouchableOpacity } from 'react-native';
import { ReviewAcceptPaymentDrawer } from '@zonofi/commerce-common';
import { ZoButton } from '@zonofi/zo-components';
import Icon from 'react-native-easy-icon';
import { usePublishMessage } from '@zonofi/chats-common';
import { eo } from 'date-fns/locale';

export const PaymentsScreen: React.FC = () => {
  const appliedFilters = useAppSelector(getAppliedFilters);
  const currentTheme = useContext(ThemeContext);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipalName = selectedPrincipal.spaceName;
  const { theme } = currentTheme;
  const [fetchPayments, paymentsResponse] = useGetCustomerPaymentsMutation();
  const [searchPayments, searchPaymentsResponse] =
    useGetCustomerPaymentsMutation();
  const [enterPayments, enterPaymentsResponse] =
    useGetCustomerPaymentsMutation();
  const [downloadPayments, downloadPaymentsResponse] =
    useGetCustomerPaymentsMutation();

  const [getPaymentFilter] = useGetPaymentFilterMutation();
  const { publishBotMessage, publishToBotRes } = usePublishMessage();

  const [fetchPaymentsSummaryData, paymentsSummaryDataResponse] =
    useLazyGetPaymentDetailsQuery();

  const [selectedPaymentId, setSelectedPaymentId] = useState<string>('');
  const [selectedCustomerName, setSelectedCustomerName] = useState<string>('');
  const [openDetailsDrawer, setOpenDetailsDrawer] = useState(false);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [openCalender, setOpenCalender] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [pageSize, setPageSize] = useState(20);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [popup, setPopup] = useState(false);
  const [checkBoxEnable, setCheckBoxEnable] = useState<boolean>(false);
  const [isHovered, setIsHovered] = React.useState(false);

  const [selectedPaymentIds, setSelectedPaymentIds] = useState<
    SelectedPaymentsList[]
  >([]);

  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.PAYMENTS_SCREEN)
  );

  const checkBoxRef = useRef(false);

  const getSiftScreenList = useAppSelector(
    getSiftByScreen(SiftScreenEnum.PAYMENTS_SCREEN)
  );

  const navigate = useNavigate();
  const location = useLocation();

  const defaultDateRange = {
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };

  const loggedInUserType = useGetLoggedInUserType();
  const loginType =
    loggedInUserType === 'principal'
      ? 'principal'
      : loggedInUserType === 'cfa'
        ? 'cfa'
        : 'customer';

  useEffect(() => {
    if (paymentsResponse?.data && paymentsResponse?.isSuccess) {
      setStartRecord(paymentsResponse?.data?.startRecord);
      setEndRecord(paymentsResponse?.data?.endRecord);
      setTotalCount(paymentsResponse?.data?.total);
    }
  }, [paymentsResponse]);
  const [pageNo, setPageNo] = useState(1);
  const [sortBy, setSortBy] = useState('createdDate');
  const searchText = useAppSelector(getSearchKey);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(20);
  const [totalCount, setTotalCount] = useState(0);

  const [dateSelectionRange, setDateSelectionRange] = useState(
    location.state?.dateSelectionRange ?? defaultDateRange
  );
  const [sortDirection, setSortDirection] = useState('DESC');

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const getSelectedValues = (key) =>
    getSelectedFilterValues(appliedFilters, key);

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

  const columnConfig = UseTableConfigSelector('Payments');

  const tempConfig = useMemo(() => {
    if (!checkBoxEnable) {
      return {
        ...columnConfig,
        paymentId: { ...columnConfig?.paymentId, isCheckboxField: false },
      };
    } else {
      return columnConfig;
    }
  }, [columnConfig, checkBoxEnable]);
  const renderSearchCard = (item: PaymentList, searchKey: string) => {
    return (
      <PaymentsSearchCard
        id={item?.id}
        date={item?.createdDate}
        paymentId={item?.paymentRefCode}
        status={item?.status}
        customerName={item?.customerName}
        amount={String(item?.amountPaid)}
        paymentType={item?.paymentType}
      />
    );
  };

  const handleSendPaymentreceipt = async () => {
    const data = {
      type: 'PaymentReceipt',
      intent: 'PaymentReceipt',
      workspaceId: workspaceId,
      text: 'Payment Receipt',
      sendPaymentReceipt: {
        paymentList: selectedPaymentIds,
        //@ts-ignore
      },
      source: '',
    };
    const onSuccess = () => {
      setSelectedPaymentIds([]);
      updatePaidAppliedFilter();

      toast.success('Send payment receipt successfully');
    };
    try {
      await publishBotMessage(workspaceId, data, onSuccess);
    } catch (e) {
      console.error(e);
      toast.error('Send payment receipt failed');
    }
  };

  useEffect(() => {
    updatePaidAppliedFilter();
    getPaymentFilter({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  const downlaodCsv = (data: string, fileName: string) => {
    const blob = new Blob([data], {
      type: 'text/csv',
    });
    const filename = `${fileName}_from_${moment(
      dateSelectionRange?.startDate
    ).format(
      'DD-MM-YYYY'
    )}_to_${moment(dateSelectionRange?.endDate).format('DD-MM-YYYY')}.csv`;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const inviteId = getSelectedIds(
    ListInputItemOptions.cfaPrincipalCustomers
  )[0];

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  useEffect(() => {
    if (enterPaymentsResponse?.data && enterPaymentsResponse?.isSuccess) {
      setIsSearchShow(true);
    }
  }, [enterPaymentsResponse]);

  useEffect(() => {
    if (downloadPaymentsResponse?.data && downloadPaymentsResponse?.isSuccess) {
      const data: any = downloadPaymentsResponse?.data;
      downlaodCsv(data, `Payments`);
    }
  }, [downloadPaymentsResponse]);

  const getPaymentsData = async (action: string) => {
    const statusResponse = appliedSiftFilters?.paymentStatus;

    const status: PaymentTransactionStatusEnum[] = (statusResponse || []).map(
      (mode: string) =>
        PaymentTransactionStatusEnum[
          mode as keyof typeof PaymentTransactionStatusEnum
        ]
    );
    const selectedModes = appliedSiftFilters?.paymentMode;
    const paymentMode: PaymentScreenModeEnum[] = (selectedModes || []).map(
      (mode: string) =>
        PaymentScreenModeEnum[mode as keyof typeof PaymentScreenModeEnum]
    );

    const SelecteddocType = appliedSiftFilters?.paymentType;
    const doctype = (SelecteddocType || []).map(
      (mode: string) =>
        PaymentTransactionDoctype[
          mode as keyof typeof PaymentTransactionDoctype
        ]
    );

    const selectedCustomers = appliedSiftFilters?.customers;

    const requestObject = {
      endDate: !_.isEmpty(selectedDateFilters)
        ? `${moment(dateSelectionRange?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')} 23:59:59`
        : endDate,
      startDate: !_.isEmpty(selectedDateFilters)
        ? `${moment(dateSelectionRange?.startDate, 'DD/MM/YYYY').format('YYYY-MM-DD')} 00:00:00`
        : startDate,
      pageNo: pageNo,
      pageSize: pageSize,
      sellerWorkspaceId: selectedPrincipal.sellerId,
      ...(status ? { status } : []),
      ...(paymentMode ? { paymentMode } : []),
      ...(doctype ? { doctype } : []),
      ...(selectedCustomers ? { inviteIds: selectedCustomers } : []),
      includeSettlement: true,
    };
    if (action === 'fetch') {
      fetchPayments(requestObject);
      fetchPaymentsSummaryData(requestObject);
    } else if (action === 'search') {
      searchPayments({
        ...requestObject,
        searchKey: searchText,
      });
    } else if (action === 'keyEnter') {
      enterPayments({
        ...requestObject,
        searchKey: searchText,
      });
    } else if (action === 'download') {
      downloadPayments({
        ...requestObject,
        isCsv: true,
      });
    }
  };

  const updatePaidAppliedFilter = async () => {
    const updatePaidStatus = getSiftScreenList?.paymentStatus?.map((each) => {
      return each?.id === 'PAID' ? { ...each, selected: false } : each;
    });
    await dispatch(
      updateIndividualSiftByKeyAndScreen({
        value: updatePaidStatus,
        key: 'paymentStatus',
        screen: SiftScreenEnum.PAYMENTS_SCREEN,
      })
    );
    dispatch(
      updateAppliedFiltersByScreen({
        screen: SiftScreenEnum.PAYMENTS_SCREEN,
      })
    );
  };

  const handlePaymentreceipt = async () => {
    const updatePaidStatus = getSiftScreenList?.paymentStatus?.map((each) => {
      return each?.id === 'PAID' ? { ...each, selected: true } : each;
    });

    await dispatch(
      updateIndividualSiftByKeyAndScreen({
        value: updatePaidStatus,
        key: 'paymentStatus',
        screen: SiftScreenEnum.PAYMENTS_SCREEN,
      })
    );
    dispatch(
      updateAppliedFiltersByScreen({
        screen: SiftScreenEnum.PAYMENTS_SCREEN,
      })
    );
  };

  useEffect(() => {
    getPaymentsData('fetch');
    const isPaidSelected = getSiftScreenList?.paymentStatus?.find(
      (item) => item.id === 'PAID'
    )?.selected;
    if (isPaidSelected) {
      setCheckBoxEnable(true);
    } else {
      setCheckBoxEnable(false);
    }
    setSelectedPaymentIds([]);
  }, [
    pageNo,
    sortBy,
    sortDirection,
    pageSize,
    selectedPrincipal.sellerId,
    Object.keys(appliedFilters)?.length && appliedFilters,
    JSON.stringify(appliedSiftFilters),
  ]);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getPaymentsData('keyEnter');
  };

  useEffect(() => {
    if (searchText?.length > 2) {
      getPaymentsData('search');
    } else if (searchText?.length === 0) {
      getPaymentsData('fetch');
      setIsSearchShow(false);
    }
  }, [searchText]);

  useEffect(() => {
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  const navigateDetailPage = (id: string) => {
    const path =
      loggedInUserType === 'distributor'
        ? CUSTOMER_COMMERCE_APP_ROUTES?.PAYMENTS_VIEW_DETAILS.method(
            id,
            selectedPrincipalName
          )
        : CFA_COMMERCE_ROUTES_VARIABLES.PAYMENT_VIEW_DETAILS(id);
    navigate(path, {
      state: {
        paymentId: id,
        pathName: location.pathname,
        pageSize,
        pageNo,
        dateSelectionRange,
      },
    });
  };

  const DownloadPaymentsDropdown = () => {
    return (
      <Hoverable>
        {({ hovered }) => (
          <CustomPopUp
            open={popup}
            onOpen={() => setPopup(true)}
            onClose={() => setPopup(false)}
            icon={
              <View
                style={[
                  {
                    flexDirection: 'row',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    height: 38,
                    borderWidth: 1.2,
                    borderRadius: 4,
                    borderStyle: 'solid',
                    width: 'auto',
                    paddingHorizontal: 15,
                    paddingVertical: 5,
                    backgroundColor: hovered || popup ? '#e8f4fb' : '#e8f4fb',
                    borderColor: hovered || popup ? '#78c4ef' : 'transparent',
                  },
                ]}
              >
                {/* <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 8,
                    paddingBottom: 0.3,
                    height: 20,
                    width: 20,
                  }}
                >
                  <CustomSvg
                    svg={SVGS.Download}
                    height={18}
                    width={18}
                    colors={{
                      fill: '#33A7E8',
                    }}
                  />
                </View> */}
                <Text
                  style={{
                    color: '#33A7E8',
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    fontSize: 16,
                    // marginBottom: 3,
                  }}
                >
                  Bulk Action
                </Text>
                <img
                  src={SHARED_SVGS.ArrowDownBlue}
                  alt="arrowDownBlue"
                  className={`arrow-rotate-icon ${popup ? 'rotate-arrow' : ''}`}
                />
              </View>
            }
            iconStyles={{
              // padding: 10,
              marginHorizontal: 2,
              marginVertical: 4,
              fontFamily: theme.fontConfig.bold.fontFamily,
              color: colors.steelBlue.color,
              cursor: 'pointer',
              // flexDirection: 'row',
              // alignItems: 'baseline',
              // justifyContent: 'space-between',
              borderRadius: 4,
              backgroundColor: 'inherit',
            }}
            contentStyles={{
              marginTop: -6,
              marginLeft: 4,
              paddingTop: 0,
              transform: 'translateY(0px) !important',
              boxShadow: '0px 0px 12px 0px #00000040',
            }}
            event="click"
            arrow={false}
            position={['bottom right', 'top right']}
            content={
              <div
                style={{
                  backgroundColor: theme.dropDown.background,
                  borderWidth: 1,
                  borderColor: colors.chineseWhite.primary,
                  borderRadius: 8,
                  borderStyle: 'solid',
                  paddingTop: 8,
                  paddingBottom: 8,
                  // boxShadow:
                  //   "0px 0px 12px 0px #00000040",
                }}
              >
                <div
                  onClick={() => {
                    setPopup(false);
                    getPaymentsData('download');
                  }}
                  style={{
                    padding: '10px 16px',
                    alignItems: 'center',
                    flexDirection: 'row',
                    display: 'flex',
                    gap: 8,
                  }}
                  className="extra-jsx-download-text"
                >
                  <img src={SHARED_SVGS.Download} alt="" width={20} />
                  <span
                    style={{
                      fontSize: 16,
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      cursor: 'pointer',
                    }}
                  >
                    Download Payments
                  </span>
                </div>
                <div
                  onClick={() => {
                    setPopup(false);
                    handlePaymentreceipt();
                  }}
                  style={{
                    padding: '10px 16px',
                    alignItems: 'center',
                    flexDirection: 'row',
                    display: 'flex',
                    gap: 8,
                  }}
                  className="extra-jsx-download-text"
                >
                  <img src={SHARED_SVGS.SendArrowBlack} alt="" width={20} />
                  <span
                    style={{
                      fontSize: 16,
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      cursor: 'pointer',
                    }}
                    className="extra-jsx-download-text"
                  >
                    Send Payment Receipt
                  </span>
                </div>
              </div>
            }
          />
        )}
      </Hoverable>
    );
  };

  const onOpenDetails = (id: string, name?: string) => {
    setOpenDetailsDrawer(true);
    setSelectedPaymentId(id);
    setSelectedCustomerName(name);
  };

  const summaryData = [
    {
      id: PaymentPaymentSummaryStatus.Total_Succesfull_Payments,
      amount: String(
        paymentsSummaryDataResponse?.data?.successfulPaymentAmount ?? 0
      ),
    },
    {
      id: PaymentPaymentSummaryStatus.Total_Pending_Payments,
      amount: String(
        paymentsSummaryDataResponse?.data?.pendingPaymentAmount ?? 0
      ),
    },
    {
      id: PaymentPaymentSummaryStatus.Total_Failed_Payment,
      amount: String(
        paymentsSummaryDataResponse?.data?.failedPaymentAmount ?? 0
      ),
    },
  ];

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  const listData =
    isSearchShow && enterPaymentsResponse?.isSuccess
      ? enterPaymentsResponse?.data?.payments
      : paymentsResponse?.data?.payments;

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
        flexGrow: 1,
        flexShrink: 1,
        flexBasis: '0%',
        marginBottom: 8,
      }}
    >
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
          Payments
        </Text>
        <PaymentSummaryCardGroup summaryData={summaryData} />
      </View>
      <LinearGradient
        colors={[
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ]}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          height: '100%',
          marginHorizontal: 8,
          borderRadius: 4,
          flexGrow: 1,
          flexShrink: 1,
          flexBasis: '0%',
        }}
      >
        <View>
          <CustomHeader
            left={[]}
            right={[
              'search',
              'filter',
              'columns',
              'calendar',
              'break',
              'other',
              'break',
              'pagination',
            ]}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.paymentStatus,
                ListInputItemOptions.paymentMode,
                ListInputItemOptions.paymentType,
                ListInputItemOptions.customers,
              ],
            }}
            SiftScreenType={SiftScreenEnum.PAYMENTS_SCREEN}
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
              searchData: searchPaymentsResponse?.data?.payments ?? [],
              isLoading: searchPaymentsResponse?.isLoading,
              onCancelSearch: () => dispatch(updateSearchKey('')),
              showEnterIcon: true,
              placeholderText:
                'Search by Customer Name, Payment ID, UTR , Instrument Number, Reference Transaction Number',
            }}
            extraJSXElements={[<DownloadPaymentsDropdown />]}
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                dispatch(
                  updateColumnToggleState({
                    key: `${loginType}Payments`,
                    toggleColumn: val.key,
                  })
                );
              },
            }}
          />
          <AppliedSiftFilterView
            epochScreenType={EpochScreenType.PAYMENTS_SCREEN}
          />
          <AppliedSmartFilterView />
        </View>

        <View
          style={{
            borderRadius: 4,
            zIndex: -2,
            height: '79%',
            flexGrow: 1,
            flexShrink: 1,
            flexBasis: '0%',
          }}
        >
          {enterPaymentsResponse?.isLoading ||
          paymentsResponse?.isUninitialized ||
          paymentsResponse?.isLoading ? (
            <View
              // @ts-ignore
              style={{ height: '72vh' }}
            >
              <TableSkeleton
                // columnCount={Object?.keys(columnConfig)?.length}
                columnCount={5}
              />
            </View>
          ) : listData?.length > 0 ? (
            <PaymentsList
              paymentsList={listData}
              columnConfig={tempConfig}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              handleNavigate={navigateDetailPage}
              onOpenDetails={onOpenDetails}
              selectedPaymentIds={selectedPaymentIds}
              setSelectedPaymentIds={setSelectedPaymentIds}
              checkBoxEnable={checkBoxEnable}
            />
          ) : isSearchShow ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoSearchResultsImage}
              heading={'No Search Results Found'}
              text={
                'We couldn’t find any payments matching your search. Try a different keyword.'
              }
              textContainerStyles={{
                width: '320px',
              }}
            />
          ) : appliedSiftFilters &&
            !isEmpty(
              Object.entries(appliedSiftFilters).filter(
                ([key]) => key !== 'sortField'
              )
            ) ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoFilteredResults}
              heading={'No Filter Results Found'}
              text={'Adjust the filters to view relevant payments.'}
              button={
                <ZoButton
                  onClick={() => {
                    updatePaidAppliedFilter();
                  }}
                  label={'Clear Filter'}
                  className="clear-filter-btn primary-font-semibold"
                />
              }
            />
          ) : (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoPaymentsImage}
              heading={'No Payments Availble'}
              text={
                'No payments available. Recorded payments will be listed here to help reconcile collections and invoice status'
              }
              textContainerStyles={{
                width: '570px',
              }}
            />
          )}
        </View>
        {selectedPaymentIds?.length > 0 && (
          <CustomFooter
            left={
              <div className="payment-screen-customer-footer-left">
                <span
                  style={{ color: '#ffffff' }}
                  className="primary-font-regular"
                >{`${selectedPaymentIds?.length} payments selected`}</span>
                <span
                  className="payment-screen-customer-footer-left-close primary-font-regular"
                  onClick={() => {
                    updatePaidAppliedFilter();
                    // dispatch(clearAppliedFilter());
                    setSelectedPaymentIds([]);
                  }}
                >
                  Clear Selection
                </span>
              </div>
            }
            right={
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
              >
                <ZoButton
                  onClick={() => {
                    handleSendPaymentreceipt();
                  }}
                  label="Send Payment Receipt"
                />
                <button
                  className="close-btn btn"
                  onClick={() => {
                    setSelectedPaymentIds([]);
                    updatePaidAppliedFilter();
                  }} // <-- define this in your page
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <Icon
                    name="close"
                    type="antdesign"
                    size={28}
                    color={isHovered ? '#32A7E8' : '#fff'}
                  />
                </button>
              </div>
            }
            footerWidth="100%"
          />
        )}
        {openDetailsDrawer && (
          <ReviewAcceptPaymentDrawer
            isOpen={openDetailsDrawer}
            paymentId={selectedPaymentId}
            selectedCustomerName={selectedCustomerName}
            onClose={() => setOpenDetailsDrawer(false)}
          />
        )}
      </LinearGradient>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  linearGradient: {
    borderRadius: '5rem',
    marginTop: '62rem',
  },
  summaryCard: {
    flexDirection: 'row',
    wdth: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 20,
  },
});

export default PaymentsScreen;
