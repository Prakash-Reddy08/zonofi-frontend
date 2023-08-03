import React, { useContext, useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import {
  CfaSelectionModal,
  CommonHeaderButtonDropdown,
  PoorderSearchCard,
  ReturnsAllList,
  ReturnsDraftsList,
  SummaryCardHeader,
} from '@zonofi/commerce-masters-stack';
import {
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
  highlight,
  getFormattedAmount,
  PHARMA_ROUTES,
  PHARMA_ROUTES_VARIABLES,
  PHARMA_CFA_COMMERCE_ROUTES_VARIABLES,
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
  getConfigByTableKey,
  useGetReturnsMutation,
  useGetReturnDetailsMutation,
  getSelectedPrincipalAccount,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { UseTableConfigSelector } from '@zonofi/seller-utilities';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import { ROUTES } from '../../../navigation';
import { useLocation, useNavigate } from 'react-router-dom';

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
  const [sortBy, setSortBy] = useState('orderDate');
  const [openCfaModal, setOpenCfaModal] = useState(false);

  //RTK state Variables
  const searchTerm = useAppSelector(getSearchKey);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const cfaView = selectedPrincipal.isCfa;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const pagination = useAppSelector(getPaginationKey);
  const [fetchReturns, returnsResponse] = useGetReturnsMutation();

  const returnsAllColumnConfig = useAppSelector(getConfigByTableKey('returns'));

  //State Variables Functions
  const onSelectPage = (pageSize: number) => {
    // dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPoPageSize(pageSize);
    setPageNo(1);
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    // handleSearch('keyEnter');
    setIsSearchShow(true);
  };

  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  )?.spaceName;

  const navigateTo = (path: string) => {
    if (!selectedPrincipal?.isCfa) {
      selectedPrincipalName &&
        navigate(
          PHARMA_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
            path
        );
    } else {
      navigate(path, {
        state: { parentPath: location.pathname },
      });
    }
    dispatch(updateHeaderVisible(false));
  };

  const navigatePage = (item) => {
    // navigate(item.filePath)
    console.log('item', item);
    if (item.buttonName === 'Manual Returns') {
      setOpenCfaModal(true);
    }
  };

  const handleNavigate = (id: number) => {
    if (!cfaView) {
      navigate(
        PHARMA_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
          PHARMA_ROUTES_VARIABLES.RETURNS_VIEW_DETAILS(id)
      );
    } else {
      navigate(PHARMA_CFA_COMMERCE_ROUTES_VARIABLES.RETURNS_VIEW_DETAILS(id), {
        state: { selectedTab, pageNo },
      });
    }
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updateHeaderVisible(false));
  };

  // UI rendering Functions
  const renderPoSearchCard = (item: any, searchKey: string) => {
    return (
      <PoorderSearchCard
        id={highlight(item?.number?.toString() ?? '', searchKey)}
        orderNo={item?.number}
        date={moment(item?.uploadedDate).format('DD/MM/YYYY')}
        poNo={item?.number ?? ''}
        status={item?.status}
        // coNo={'-'}
        skuCount={item?.skuCount}
        orderedAmt={item?.total}
        invoiceNo={'-'}
        invoiceAmt={'-'}
        enableDivider={true}
        handleNavigate={() => {}}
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
      filePath: PHARMA_ROUTES.MANUAL_RETURN,
      svg: SVGS.SearchLarge,
    },
    {
      buttonName: 'Upload Returns',
      filePath: ROUTES.SEARCH_AND_ADD_SCREEN,
      svg: SVGS.UploadIcon,
    },
  ];

  const getReturns = () => {
    if (selectedPrincipal.sellerId && pageNo && pageDetails) {
      let filters = {};
      if (selectedTab === 1) {
        filters = { ...filters, status: ['DRAFT'] };
      }

      // const filters = {
      //   status: [
      //     "DRAFT"
      //   ],
      //   importSources: [
      //     "manual"
      //   ],
      //   cfaIds: [],
      //   returnAmountRange: {
      //     "minAmount": 0,
      //     "maxAmounr": 1000
      //   }
      // }
      const body = {
        includeProduct: false,
        includeSummary: true,
        pageNo: pageNo,
        pageSize: pageDetails,
        customerId: selectedPrincipal.inviteId,
        userType: cfaView ? 'CFA' : selectedPrincipal.type !== 'P' ? 'C' : '',
        ...filters,
      };

      fetchReturns({
        workSpaceId: selectedPrincipal.sellerId,
        body: body,
      });
    }
  };

  useEffect(() => {
    getReturns();
  }, [selectedTab]);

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
              ListInputItemOptions.divisions,
              ListInputItemOptions.orderStatus,
            ],
            stringInputItemOptions: [],
          }}
          heading={{ text: 'Returns' }}
          pagination={{
            startRecord:
              selectedTab === 0
                ? returnsResponse?.data?.startRecord ?? 0
                : returnsResponse?.data?.startRecord ?? 0,
            endRecord:
              selectedTab === 0
                ? returnsResponse?.data?.endRecord ?? 0
                : returnsResponse?.data?.endRecord ?? 0,
            totalRecords:
              selectedTab === 0
                ? returnsResponse?.data?.totalRecords ?? 0
                : returnsResponse?.data?.totalRecords ?? 0,
            setPageNo: selectedTab === 0 ? setPageNo : setPoPageNo,
            pageNo: selectedTab === 0 ? pageNo : poPageNo,
            lastPage: Math.ceil(
              selectedTab === 0
                ? returnsResponse?.data?.totalRecords / pageDetails ?? 0
                : returnsResponse?.data?.totalRecords / pageDetails ?? 0
            ),
            pageSize: selectedTab === 0 ? pageDetails : poPageDetails,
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
            renderSearchCard:
              selectedTab === 0 ? renderPoSearchCard : renderPoSearchCard,
            searchData:
              selectedTab === 0
                ? returnsResponse?.data?.returnOrders
                : returnsResponse?.data?.returnOrders,
            handleKeyEnter: handleKeyEnter,
            showSearchCard: showSearchCard,
            // placeholderText:
            //   'Search by Return Order Number, ERP Order Number and CFA Name.',
          }}
        />
        <AppliedSmartFilterView />
        <View style={{ zIndex: -1, flex: 1 }}>
          {selectedTab === 0 ? (
            returnsResponse.isLoading ? (
              <View style={{ height: '100vh' }}>
                <LoadingSpinner size={'large'} />
              </View>
            ) : (
                isSearchShow
                  ? !_.isEmpty(returnsResponse?.data?.returnOrders)
                  : !_.isEmpty(returnsResponse?.data?.returnOrders)
              ) ? (
              <ReturnsAllList
                data={
                  isSearchShow
                    ? returnsResponse.data?.returnOrders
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
          ) : (
              isSearchShow
                ? !_.isEmpty(returnsResponse?.data?.returnOrders)
                : !_.isEmpty(returnsResponse?.data?.returnOrders)
            ) ? (
            <ReturnsDraftsList
              data={
                isSearchShow
                  ? returnsResponse.data?.returnOrders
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
      <CfaSelectionModal
        open={openCfaModal}
        onClose={() => setOpenCfaModal(false)}
        onSubmit={() => {
          navigateTo(PHARMA_ROUTES.MANUAL_RETURN);
          setOpenCfaModal(false);
        }}
      />
    </View>
  );
};
