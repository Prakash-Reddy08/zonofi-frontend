import React, { useContext, useState, useEffect, useMemo } from 'react';
import { View, Text } from 'react-native';
import {
  CfaSelectionModal,
  CommonHeaderButtonDropdown,
  ReturnsAllList,
  SummaryCardHeader,
  ReturnorderSearchCard,
} from '@zonofi/commerce-masters-stack';
import {
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
  CFA_COMMERCE_ROUTES_VARIABLES,
  getSelectedFilterIds,
  getSelectedFilterValues,
  CUSTOMER_COMMERCE_APP_ROUTES,
  TableSkeleton,
  ComingSoon,
  getConfigValue,
  Environment,
  ListInputItemOptions,
} from '@zonofi/shared';
import {
  useAppSelector,
  getPrincipalWorkspaceDetails,
  dispatch,
  updateHeaderVisible,
  getAppliedFilters,
  getSearchKey,
  updateSearchKey,
  updateSearchActive,
  useGetReturnsMutation,
  updatePaginationKey,
  getNavigateFunctions,
  FetchReturnOrdersResponse,
  clearAppliedFilter,
  updateCalendarInputItem,
  updateAppliedFilters,
  getCreateReturnFromHome,
  updateCreateReturnFromHome,
  updateSelectedCfa,
  updateSelectedHeadDivision,
  getConfigByTableKey,
  ReturnOrder,
  updateSelectedCategory,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _, { cloneDeep } from 'lodash';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  useGetIsUserPermitted,
  useGetLoggedInUserType,
  UseTableConfigSelector,
} from '@zonofi/seller-utilities';
import { PaymentsHelpSection } from 'libs/seller/components/src/lib/DayBook/PaymentHelpSection/PaymentsHelpSection';

export const ReturnsScreen: React.FC = () => {
  //Constant Variables
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const navigate = useNavigate();
  const location = useLocation();

  //RTK state Variables
  const searchTerm = useAppSelector(getSearchKey);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const principalView = selectedPrincipal.type === 'S';
  const cfaView = selectedPrincipal.isCfa;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedPrincipalName = selectedPrincipal?.spaceName;
  const [fetch, response] = useGetReturnsMutation();
  const isUserPermittedToCreateReturn = useGetIsUserPermitted(
    CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_RETURN.permissions
  );

  //State Variables
  const selectedOrderTab = location.state && location.state.selectedTab;
  const [selectedTab, setSelectedTab] = useState(selectedOrderTab ?? 0);
  const [pageNo, setPageNo] = useState(location?.state?.pageNo ?? 1);
  const [pageSize, setPageSize] = useState(location?.state?.pageSize ?? 20);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(
      moment()
        .subtract(selectedPrincipal?.isCfa ? 30 : 90, 'days')
        .format('YYYY-MM-DD')
    ),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [openCalender, setOpenCalender] = useState(false);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [filterEmpty, setFilterEmpty] = useState(false);
  const [filterEmptyDraft, setFilterEmptyDraft] = useState(false);
  const [sortDirection, setSortDirection] = useState('DESC');
  const [sortBy, setSortBy] = useState('date');
  const [openSelectionModal, setOpenSelectionModal] = useState(false);
  const [postSelectionNavigateTo, setPostSelectionNavigateTo] = useState('');
  const [allReturns, setAllReturns] = useState<FetchReturnOrdersResponse>();
  const [searchReturns, setSearchReturns] =
    useState<FetchReturnOrdersResponse>();
  const [eventType, setEventType] = useState('');

  const returnsAllColumnConfig = UseTableConfigSelector('Returns');
  const returnsDraftConfig = useAppSelector(
    getConfigByTableKey('returnsDraft')
  );

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  const startDate = moment(
    new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')).toString()
  ).format('YYYY-MM-DD');
  const endDate = moment(
    new Date(moment().format('YYYY-MM-DD')).toString()
  ).format('YYYY-MM-DD');

  // console.log(returnsAllColumnConfig, returnsDraftConfig, 'testtahbdbad');
  // let columnsConfig;
  // if (selectedTab === 1) {
  //   columnsConfig = returnsDraftConfig;
  // } else {
  //   columnsConfig = returnsAllColumnConfig;
  // }

  const navigateFunctions = useAppSelector(getNavigateFunctions);
  const createReturnFromHome = useAppSelector(getCreateReturnFromHome);
  const isLoading = useMemo(
    () => (eventType !== 'searchTerm' && response?.isLoading) || false,
    [response?.isLoading, eventType]
  );

  const loggedInUserType = useGetLoggedInUserType();
  const tabs = cfaView ? ['All', 'Waiting for Approval'] : ['All', 'Drafts'];

  //State Variables Functions
  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const handleKeyEnter = () => {
    setPageNo(1);
    setPageSize(20);
    setShowSearchCard(false);
    setEventType('keyEnter');
    setIsSearchShow(true);
  };

  const navigatePage = (item) => {
    if (item.buttonName === 'Manual Returns') {
      if (cfaView) {
        navigateFunctions.navigateToCreateManualReturn();
      } else {
        setPostSelectionNavigateTo('manual');
        setOpenSelectionModal(true);
      }
    }
    if (item.buttonName === 'Upload Returns') {
      if (cfaView) {
        navigateFunctions.navigateToCreateUploadReturn();
      } else {
        setPostSelectionNavigateTo('upload');
        setOpenSelectionModal(true);
      }
    }
  };

  const handleNavigate = (id: number, customerId?: string) => {
    if (loggedInUserType === 'distributor') {
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_VIEW_DETAILS.method(
          id,
          selectedPrincipalName
        ),
        {
          state: { selectedTab, pageNo, pageSize, appliedFilters },
        }
      );
    } else if (loggedInUserType === 'principal') {
      navigate(
        `${CFA_COMMERCE_ROUTES_VARIABLES.RETURNS_VIEW_DETAILS(
          id
        )}?customerId=${customerId}`,
        {
          state: { selectedTab, pageNo, pageSize, appliedFilters },
        }
      );
    } else {
      navigate(
        `${CFA_COMMERCE_ROUTES_VARIABLES.RETURNS_VIEW_DETAILS(
          id
        )}?customerId=${customerId}`,
        {
          state: { selectedTab, pageNo, pageSize, appliedFilters },
        }
      );
    }
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updateHeaderVisible(false));
  };

  // UI rendering Functions
  const renderReturnSearchCard = (item: any, searchKey: string) => {
    return (
      <ReturnorderSearchCard
        id={item?.id}
        orderNo={!_.isEmpty(item?.refOrderNumber) ? item?.refOrderNumber : '-'}
        erpOrderNo={
          !_.isEmpty(item?.erpOrderNumber) ? item?.erpOrderNumber : '-'
        }
        date={
          !_.isEmpty(item?.documentDate)
            ? moment(item?.documentDate).format('DD/MM/YYYY')
            : '-'
        }
        status={item?.status}
        skuCount={item?.skucount}
        returnAmt={item?.grossTotal}
        enableDivider={true}
        cfaName={!_.isEmpty(item?.cfaName) ? item?.cfaName : '-'}
        handleNavigate={(id) => handleNavigate(Number(id), item?.customerId)}
        searchKey={searchKey}
      />
    );
  };

  const cards = [
    {
      heading: 'Total Submitted',
      value: response?.data?.totalSubmitted || 0,
      color: theme.text.primary,
    },
    {
      heading: 'Pending To Approve',
      value: response?.data?.pendingForApproval || 0,
      color: '#F39C26',
    },
    {
      heading: 'Pending To Receive',
      value: response?.data?.pendingToRecieve || 0,
      color: '#4481B4',
    },
    {
      heading: 'Credit Received',
      value: response?.data?.creditRecieved || 0,
      color: '#4F9E52',
    },
  ];

  const allBtnsDropDownList = [
    {
      buttonName: 'Manual Returns',
      filePath: CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_RETURN.path,
      svg: SVGS.SearchLarge,
    },
    {
      buttonName: 'Upload Returns',
      filePath: CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_RETURN.path,
      svg: SVGS.UploadIcon,
    },
  ];

  const btnsDropDownList = isPharmConnect
    ? allBtnsDropDownList
    : [allBtnsDropDownList[0]];
  // const sortByDocumentDate = (returnOrders: ReturnOrder[]) => {
  //   return cloneDeep(returnOrders).sort(
  //     (a, b) => Date.parse(b.documentDate) - Date.parse(a.documentDate)
  //   );
  // };

  useEffect(() => {
    if (response?.isSuccess && response?.data) {
      if (eventType === 'searchTerm' && searchTerm?.length > 2) {
        setSearchReturns(response?.data);
      } else {
        setAllReturns(response?.data);
      }
    }
  }, [eventType, response]);

  // useEffect(() => {
  //   if (allReturns?.returnOrders?.length) {
  //     setAllReturns({
  //       ...response?.data,
  //       returnOrders: sortByDocumentDate(response?.data?.returnOrders),
  //     });
  //   }
  // }, []);

  useEffect(() => {
    if (searchTerm.length === 0) {
      setShowSearchCard(false);
      setEventType('');
    }
  }, [appliedFilters, searchTerm]);

  useEffect(() => {
    setShowSearchCard(true);
    if (searchTerm?.length > 2) {
      setEventType('searchTerm');
    }
    setIsSearchShow(false);
  }, [searchTerm]);

  useEffect(() => {
    setPageNo(1);
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

  useEffect(() => {
    const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
    const getSelectedValues = (key) =>
      getSelectedFilterValues(appliedFilters, key);

    const handleSearchAndReturns = () => {
      if (!selectedPrincipal.sellerId || !pageNo || !pageSize) {
        return;
      }
      const selectedImportSources = getSelectedValues(
        ListInputItemOptions.importSources
      );
      const selectedCfa = getSelectedIds(ListInputItemOptions.cfa);
      const selectedStatus = getSelectedValues(
        ListInputItemOptions.returnStatus
      );

      const selectedStatusNew = selectedStatus.map((element, index) => {
        if (element === 'ACKNOWLEDGED BY CFA') {
          return 'APPROVED';
        } else {
          return element;
        }
      });
      const filters = {
        ...(selectedTab === 1
          ? {
              status: cfaView ? ['SUBMITTED', 'IN_REVIEW'] : ['DRAFT'],
            }
          : {}),
        ...(selectedImportSources.length > 0
          ? { importSources: selectedImportSources }
          : {}),
        ...(selectedCfa.length > 0 ? { cfaIds: selectedCfa } : {}),
        ...(selectedStatusNew.length > 0 ? { status: selectedStatusNew } : {}),
      };

      const body = {
        includeProduct: false,
        includeSummary: true,
        includeImportSources: true,
        includeStatus: true,
        includecfaIds: true,
        pageNo: pageNo,
        pageSize: pageSize,
        searchKeyword: searchTerm,
        sortBy: sortBy,
        sortDirection: sortDirection,
        customerId: selectedPrincipal.inviteId,
        userType: cfaView ? 'CFA' : selectedPrincipal.type === 'P' ? 'C' : '',
        filters: filters,
        startDate: !_.isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange?.startDate?.toString()).format(
              'YYYY-MM-DD'
            )
          : startDate,
        endDate: !_.isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange?.endDate?.toString()).format('YYYY-MM-DD')
          : endDate,
      };
      if (searchTerm.length === 0 || searchTerm.length > 2) {
        fetch({
          workSpaceId: selectedPrincipal.sellerId,
          body: body,
          hideReturnStatus: selectedTab === 1,
          dispatchFilters: Object.keys(appliedFilters)?.length === 0,
          params: {
            sellerWorkspaceId: selectedPrincipal.sellerId,
          },
        });
      }
    };

    handleSearchAndReturns();
  }, [
    sortBy,
    sortDirection,
    selectedTab,
    pageNo,
    pageSize,
    Object.keys(appliedFilters)?.length && appliedFilters,
    searchTerm,
    selectedPrincipal.sellerId,
  ]);

  useEffect(() => {
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange({
        startDate: new Date(
          moment()
            .subtract(selectedPrincipal?.isCfa ? 30 : 90, 'days')
            .format('YYYY-MM-DD')
        ),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  //clear the applied filters on tab-change & unmount
  useEffect(() => {
    dispatch(clearAppliedFilter());
    setDateSelectionRange({
      startDate: new Date(
        moment()
          .subtract(selectedPrincipal?.isCfa ? 30 : 90, 'days')
          .format('YYYY-MM-DD')
      ),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    });
    return () => {
      dispatch(clearAppliedFilter());
    };
  }, [selectedTab]);

  useEffect(() => {
    if (
      location?.state?.appliedFilters &&
      location?.state?.appliedFilters?.calendarInputItem &&
      selectedTab === location?.state?.selectedTab
    ) {
      const selectedDateFilters = location?.state?.appliedFilters
        ?.calendarInputItem
        ? (Object.entries(
            location?.state?.appliedFilters?.calendarInputItem
          ).flat(1)[0] as string)
        : '';
      if (!_.isEmpty(selectedDateFilters)) {
        const temp = selectedDateFilters.split('-');
        const selectionRange = {
          startDate: new Date(moment(temp[0], 'DD MMMM YYYY').toISOString()),
          endDate: new Date(moment(temp[1], 'DD MMMM YYYY').toISOString()),
        };
        setDateSelectionRange(selectionRange);
        dispatch(
          updateCalendarInputItem({
            key: selectedDateFilters,
            value: 'Applied Date',
          })
        );
        dispatch(updateAppliedFilters());
      }
    }
    return () => {
      dispatch(clearAppliedFilter());
      setDateSelectionRange({
        startDate: new Date(
          moment()
            .subtract(selectedPrincipal?.isCfa ? 30 : 90, 'days')
            .format('YYYY-MM-DD')
        ),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    };
  }, [
    location?.state?.dateSelectionRange,
    location?.state?.selectedTab,
    selectedTab,
    selectedPrincipal,
  ]);

  useEffect(() => {
    if (createReturnFromHome) {
      const item = {
        buttonName: 'Manual Returns',
      };
      navigatePage(item);
    }
  }, [createReturnFromHome]);

  const isUserPermitted = useGetIsUserPermitted([
    ...CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_RETURN.permissions,
    ...CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_RETURN.permissions,
  ]);

  useEffect(() => {
    dispatch(updateSelectedCfa({ id: '', name: '' }));
    dispatch(updateSelectedHeadDivision({ id: '', name: '' }));
    dispatch(updateSelectedCategory({ id: '', name: '' }));
  }, []);

  const isProdEnv = getConfigValue('APP_ENV') === 'PROD';

  return (
    <View style={{ padding: 8, paddingTop: 0, height: '100%' }}>
      {!cfaView && !isProdEnv ? (
        <SummaryCardHeader heading={'Returns'} cards={cards} />
      ) : (
        <View
          // @ts-ignore
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginVertical: isProdEnv ? '3vh' : 10,
          }}
        >
          <Text
            style={{
              ...theme.fontConfig.bold,
              fontSize: 20,
              color: theme.text.primary,
              paddingLeft: 12,
            }}
          >
            Returns
          </Text>
          {!isProdEnv && isUserPermitted && (
            <CommonHeaderButtonDropdown
              title="Create Return"
              data={btnsDropDownList}
              navigatePage={navigatePage}
              isCfa={true}
            />
          )}
        </View>
      )}
      <LinearGradientCard
        cardStyle={{
          marginTop: 0,
          borderRadius: 4,
          flex: 1,
        }}
      >
        {isProdEnv ? (
          <ComingSoon featureName="Returns" />
        ) : (
          <>
            <View style={{ paddingHorizontal: 20 }}>
              <CustomHeader
                left={principalView ? [] : ['tabs']}
                right={[
                  'search',
                  'filter',
                  'columns',
                  'calendar',
                  'other',
                  'pagination',
                ]}
                filter={{
                  listInputItemOptions: [
                    ListInputItemOptions.cfa,
                    ListInputItemOptions.importSources,
                    ListInputItemOptions.returnStatus,
                  ],
                  stringInputItemOptions: [],
                }}
                heading={{ text: 'Returns' }}
                pagination={{
                  startRecord: response?.data?.startRecord ?? 0,
                  endRecord: response?.data?.endRecord ?? 0,
                  totalRecords: response?.data?.totalRecords ?? 0,
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage: Math.ceil(
                    response?.data?.totalRecords / pageSize ?? 0
                  ),
                  pageSize: pageSize,
                  setPageSize: onSelectPage,
                }}
                tabs={{
                  setSelectedTab: setSelectedTab,
                  selectedTab: selectedTab,
                  tabContent: tabs,
                }}
                calendar={{
                  dateSelectionRange: dateSelectionRange,
                  setDateSelectionRange: setDateSelectionRange,
                  open: openCalender,
                  setOpen: setOpenCalender,
                }}
                extraJSXElements={
                  !cfaView &&
                  selectedPrincipal.type === 'P' &&
                  isUserPermittedToCreateReturn
                    ? [
                        <CommonHeaderButtonDropdown
                          title="Create Return"
                          data={btnsDropDownList}
                          navigatePage={navigatePage}
                          isCfa={false}
                        />,
                      ]
                    : undefined
                }
                search={{
                  renderSearchCard: renderReturnSearchCard,
                  searchData: searchReturns?.returnOrders,
                  handleKeyEnter: handleKeyEnter,
                  showSearchCard: showSearchCard,
                  placeholderText:
                    'Search by Return Order Number, Debit Note and Return CO Number',
                }}
              />
              <AppliedSmartFilterView />
            </View>
            <View style={{ zIndex: -1, flex: 1 }}>
              {isLoading ? (
                <View
                  // @ts-ignore
                  style={{ height: '72vh' }}
                >
                  <TableSkeleton columnCount={5} />
                </View>
              ) : !_.isEmpty(allReturns?.returnOrders) ? (
                <ReturnsAllList
                  data={allReturns?.returnOrders}
                  setSortBy={setSortBy}
                  sortDirection={sortDirection}
                  setSortDirection={setSortDirection}
                  columnConfig={
                    selectedTab === 1
                      ? returnsDraftConfig
                      : returnsAllColumnConfig
                  }
                  handleNavigate={handleNavigate}
                />
              ) : (
                <EmptyView
                  image={SVGS.NoProducts}
                  minHeight={'75vh'}
                  header={
                    isSearchShow
                      ? 'No matching Returns for the applied filter.'
                      : !filterEmpty
                      ? 'You are yet to submit any returns, to file returns please click on return order.'
                      : 'No matching returns for the applied filter.'
                  }
                  subHeader={''}
                />
              )}
            </View>
          </>
        )}
      </LinearGradientCard>
      <CfaSelectionModal
        open={openSelectionModal}
        onClose={() => {
          setOpenSelectionModal(false);
          dispatch(updateCreateReturnFromHome(false));
          dispatch(updateSelectedCfa({ id: '', name: '' }));
          dispatch(updateSelectedHeadDivision({ id: '', name: '' }));
          dispatch(updateSelectedCategory({ id: '', name: '' }));
        }}
        onSubmit={() => {
          if (postSelectionNavigateTo === 'manual') {
            navigateFunctions.navigateToCreateManualReturn();
          } else {
            navigateFunctions.navigateToCreateUploadReturn();
          }
          dispatch(updateHeaderVisible(false));
          setOpenSelectionModal(false);
        }}
      />
    </View>
  );
};
