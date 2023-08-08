import React, { useContext, useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import {
  CfaDistributorSelectionModal,
  CommonHeaderButtonDropdown,
  ReturnsAllList,
  ReturnsDraftsList,
  SummaryCardHeader,
  ReturnorderSearchCard,
} from '@zonofi/commerce-masters-stack';
import {
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
  getFormattedAmount,
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
  CFA_COMMERCE_ROUTES_VARIABLES,
} from '@zonofi/shared';
import {
  useAppSelector,
  getPrincipalWorkspaceDetails,
  getPaginationKey,
  dispatch,
  updateHeaderVisible,
  getAppliedFilters,
  ListInputItemOptions,
  getSearchKey,
  updateSearchKey,
  updateSearchActive,
  useGetReturnsMutation,
  getSelectedPrincipalAccount,
  updatePaginationKey,
  getNavigateFunctions,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import { ROUTES } from '../../../navigation';
import { useLocation, useNavigate } from 'react-router-dom';
import { UseTableConfigSelector } from '@zonofi/seller-utilities';

export const ReturnsScreen: React.FC = () => {
  //Constant Variables
  const currentTheme = useContext(ThemeContext);
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = currentTheme;
  const tabs = ['All', 'Drafts'];

  // console.log('returnsResponse', returnsResponse);

  //State Variables
  const [selectedTab, setSelectedTab] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const [poPageNo, setPoPageNo] = useState(1);
  const [pageDetails, setPageSize] = useState(20);
  const [poPageDetails, setPoPageSize] = useState(20);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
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

  //RTK state Variables
  const searchTerm = useAppSelector(getSearchKey);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const cfaView = selectedPrincipal.isCfa;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const pagination = useAppSelector(getPaginationKey);
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  )?.spaceName;
  const [fetchReturns, returnsResponse] = useGetReturnsMutation();
  const [fetchSearchReturns, searchReturnsResponse] = useGetReturnsMutation();
  const [fetchEnterReturns, enterReturnsResponse] = useGetReturnsMutation();

  const returnsAllColumnConfig = UseTableConfigSelector('Returns');
  const navigateFunctions = useAppSelector(getNavigateFunctions);

  //State Variables Functions
  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPoPageSize(pageSize);
    setPageNo(1);
  };

  const handleKeyEnter = () => {
    if (selectedTab === 0) {
      setPageNo(1);
      setPageSize(20);
    } else {
      setPoPageNo(1);
      setPoPageSize(20);
    }
    setShowSearchCard(false);
    handleSearchAndReturns('keyEnter');
    setIsSearchShow(true);
  };

  const navigatePage = (item) => {
    // navigate(item.filePath)
    if (item.buttonName === 'Manual Returns') {
      setOpenSelectionModal(true);
    }
  };

  const handleNavigate = (id: number, customerId: string) => {
    if (!cfaView) {
      navigate(
        ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
          ALL_ROUTES_VARIABLES.RETURNS_VIEW_DETAILS(id)
      );
    } else {
      navigate(
        `${CFA_COMMERCE_ROUTES_VARIABLES.RETURNS_VIEW_DETAILS(
          id
        )}?customerId=${customerId}`,
        {
          state: { selectedTab, pageNo },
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

  const summaryData = {
    totalSubmitted:
      selectedTab === 0
        ? returnsResponse?.data?.totalSubmitted?.toString() ?? '0'
        : returnsResponse?.data?.totalSubmitted?.toString() ?? '0',
    pendingForApproval:
      selectedTab === 0 && returnsResponse?.data?.pendingForApproval
        ? getFormattedAmount(Number(returnsResponse?.data?.pendingForApproval))
        : selectedTab === 1 && returnsResponse?.data?.pendingForApproval
        ? getFormattedAmount(Number(returnsResponse?.data?.pendingForApproval))
        : '₹ 0',
    pendingToReceive:
      selectedTab === 0 && returnsResponse?.data?.pendingToReceive
        ? getFormattedAmount(Number(returnsResponse?.data?.pendingToReceive))
        : selectedTab === 1 && returnsResponse?.data?.pendingToReceive
        ? getFormattedAmount(Number(returnsResponse?.data?.pendingToReceive))
        : '₹ 0',
    creditReceived:
      selectedTab === 0 && returnsResponse?.data?.creditReceived
        ? getFormattedAmount(Number(returnsResponse?.data?.creditReceived))
        : selectedTab === 1 && returnsResponse?.data?.creditReceived
        ? getFormattedAmount(Number(returnsResponse?.data?.creditReceived))
        : '₹ 0',
  };

  const cards = [
    {
      heading: 'Total Submitted',
      value: summaryData?.totalSubmitted,
      color: theme.text.primary,
    },
    {
      heading: 'Pending To Approve',
      value: summaryData?.pendingForApproval,
      color: '#F39C26',
    },
    {
      heading: 'Pending To Receive',
      value: summaryData?.pendingToReceive,
      color: '#4481B4',
    },
    {
      heading: 'Credit Received',
      value: summaryData?.creditReceived,
      color: '#4F9E52',
    },
  ];

  const btnsDropDownList = [
    {
      buttonName: 'Manual Returns',
      filePath: ALL_ROUTES.MANUAL_RETURN,
      svg: SVGS.SearchLarge,
    },
    {
      buttonName: 'Upload Returns',
      filePath: ROUTES.PRINCIPAL_UPLOAD_RETURN,
      svg: SVGS.UploadIcon,
    },
  ];

  const getSelectedIds = (key) => {
    const listInputItem = appliedFilters?.listInputItem;
    const selectedFilters = listInputItem && Object.entries(listInputItem);
    const found = selectedFilters?.find(([k]) => k === key);
    return found ? found[1]?.filter((x) => x.selected)?.map((x) => x.id) : [];
  };

  const getSelectedValues = (key) => {
    const listInputItem = appliedFilters?.listInputItem;
    const selectedFilters = listInputItem && Object.entries(listInputItem);
    const found = selectedFilters?.find(([k]) => k === key);
    return found
      ? found[1]?.filter((x) => x.selected)?.map((x) => x.value)
      : [];
  };

  const handleSearchAndReturns = (eventType?: string) => {
    if (!selectedPrincipal.sellerId || !pageNo || !pageDetails) {
      return;
    }

    const { listInputItem } = appliedFilters || {};
    const cfaView = selectedPrincipal.isCfa;

    const selectedImportSources = getSelectedValues(
      ListInputItemOptions.importSources
    );
    const selectedCfa = getSelectedIds(ListInputItemOptions.cfa);
    const selectedStatus = getSelectedValues(ListInputItemOptions.returnStatus);

    const filters = {
      ...(selectedTab === 1 ? { status: ['DRAFT'] } : {}),
      ...(selectedImportSources.length > 0
        ? { importSources: selectedImportSources }
        : {}),
      ...(selectedCfa.length > 0 ? { cfaIds: selectedCfa } : {}),
      ...(selectedStatus.length > 0 ? { status: selectedStatus } : {}),
    };

    const body = {
      includeProduct: false,
      includeSummary: true,
      includeImportSources: true,
      includeStatus: true,
      includecfaIds: true,
      pageNo: pageNo,
      pageSize: pageDetails,
      searchKeyword: searchTerm,
      sortBy: sortBy,
      sortDirection: sortDirection,
      customerId: selectedPrincipal.inviteId,
      userType: cfaView ? 'CFA' : selectedPrincipal.type === 'P' ? 'C' : '',
      filters: filters,
    };

    if (eventType === 'searchTerm') {
      fetchSearchReturns({
        workSpaceId: selectedPrincipal.sellerId,
        body: body,
        dispatchFilters: Object.keys(appliedFilters)?.length === 0,
      });
    } else if (eventType === 'keyEnter') {
      fetchEnterReturns({
        workSpaceId: selectedPrincipal.sellerId,
        body: body,
        dispatchFilters: Object.keys(appliedFilters)?.length === 0,
      });
    } else {
      // Normal case
      fetchReturns({
        workSpaceId: selectedPrincipal.sellerId,
        body: body,
        dispatchFilters: Object.keys(appliedFilters)?.length === 0,
      });
    }
  };

  useEffect(() => {
    if (searchTerm.length === 0) {
      setShowSearchCard(false);
    }
  }, [appliedFilters, searchTerm]);

  useEffect(() => {
    setShowSearchCard(true);
    if (searchTerm) {
      handleSearchAndReturns('searchTerm');
    }
    setIsSearchShow(false);
  }, [searchTerm]);

  useEffect(() => {
    handleSearchAndReturns();
  }, [sortBy,sortDirection,selectedTab, pageNo, pageDetails, appliedFilters]);

  return (
    <View style={{ padding: 8, paddingTop: 0, height: '100%' }}>
      {!cfaView ? (
        <SummaryCardHeader heading={'Returns'} cards={cards} />
      ) : (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginVertical: 10,
          }}
        >
          <Text
            style={{
              ...theme.fontConfig.bold,
              fontSize: 24,
              color: theme.text.primary,
            }}
          >
            Returns
          </Text>
          <CommonHeaderButtonDropdown
            title="Create Return"
            data={btnsDropDownList}
            navigatePage={navigatePage}
            isCfa={true}
          />
        </View>
      )}
      <LinearGradientCard
        cardStyle={{
          marginTop: 0,
          borderRadius: 4,
          flex: 1,
        }}
      >
        <CustomHeader
          left={['tabs']}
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
            startRecord: returnsResponse?.data?.startRecord ?? 0,
            endRecord: returnsResponse?.data?.endRecord ?? 0,
            totalRecords: returnsResponse?.data?.totalRecords ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              returnsResponse?.data?.totalRecords / pageDetails ?? 0
            ),
            pageSize: pageDetails,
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
            !cfaView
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
            searchData: searchReturnsResponse?.data?.returnOrders,
            handleKeyEnter: handleKeyEnter,
            showSearchCard: showSearchCard,
            placeholderText:
              'Search by Return Order Number and ERP Order Number',
          }}
        />
        <AppliedSmartFilterView />
        <View style={{ zIndex: -1, flex: 1 }}>
          {selectedTab === 0 ? (
            returnsResponse.isLoading ? (
              <View style={{ height: '100vh' }}>
                <LoadingSpinner size={'large'} />
              </View>
            ) : !_.isEmpty(returnsResponse?.data?.returnOrders) ? (
              <ReturnsAllList
                data={
                  isSearchShow
                    ? enterReturnsResponse.data?.returnOrders
                    : returnsResponse.data?.returnOrders
                }
                setSortBy={setSortBy}
                sortDirection={sortDirection}
                setSortDirection={setSortDirection}
                columnConfig={returnsAllColumnConfig}
                handleNavigate={handleNavigate}
              />
            ) : (
              <EmptyView
                image={SVGS.NoProducts}
                header={
                  isSearchShow
                    ? 'No matching Returns for the applied filter.'
                    : !filterEmpty
                    ? 'Sorry, we couldn’t find any returns.'
                    : 'No matching returns for the applied filter.'
                }
                subHeader={''}
              />
            )
          ) : returnsResponse.isLoading ? (
            <View style={{ height: '100vh' }}>
              <LoadingSpinner size={'large'} />
            </View>
          ) : !_.isEmpty(returnsResponse?.data?.returnOrders) ? (
            <ReturnsDraftsList
              data={
                isSearchShow
                  ? enterReturnsResponse.data?.returnOrders
                  : returnsResponse.data?.returnOrders
              }
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={returnsAllColumnConfig}
              handleNavigate={handleNavigate}
            />
          ) : (
            <EmptyView
              image={SVGS.NoProducts}
              header={
                isSearchShow
                  ? 'No matching Drafts for the applied filter.'
                  : !filterEmptyDraft
                  ? 'Sorry, we couldn’t find any drafts.'
                  : 'No matching drafts for the applied filter.'
              }
              subHeader={''}
            />
          )}
        </View>
      </LinearGradientCard>
      <CfaDistributorSelectionModal
        open={openSelectionModal}
        onClose={() => setOpenSelectionModal(false)}
        onSubmit={() => {
          navigateFunctions.navigateToCreateManualReturn();
          dispatch(updateHeaderVisible(false));
          setOpenSelectionModal(false);
        }}
      />
    </View>
  );
};
