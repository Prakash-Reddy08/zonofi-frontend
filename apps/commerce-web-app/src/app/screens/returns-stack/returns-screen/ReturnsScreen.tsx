import React, { useContext, useState } from 'react'
import { View } from "react-native"
import {
    CommonHeaderButtonDropdown,
    PoorderSearchCard,
    ReturnsAllList,
    ReturnsDraftsList,
    SummaryCardHeader
} from "@zonofi/commerce-masters-stack"
import {
    LinearGradientCard,
    LoadingSpinner,
    ThemeContext,
    highlight,
    getFormattedAmount
} from '@zonofi/shared';
import {
    useAppSelector,
    useListOrdersMutation,
    getPrincipalWorkspaceDetails,
    getPaginationKey,
    dispatch,
    updatePaginationKey,
    useListPoOrdersMutation,
    getConfigByTableKey,
    updateHeaderVisible,
    getAppliedFilters,
    ListInputItemOptions,
    getSearchKey,
    updateColumnToggleState,
    getCartModalState,
    clearAppliedFilter,
    updateSearchKey,
    updateSearchActive,
    useLazyDownloadOrderDetailsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { UseTableConfigSelector } from '@zonofi/seller-utilities';
import { AppliedSmartFilterView, CustomHeader } from "@zonofi/seller-design-system";
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import { ROUTES } from '../../../navigation';
import { useNavigate } from 'react-router-dom';

//JSON responses 
import returnsResponse from '../returnsall.json'
import returnsDraftsResponse from '../returnsDrafts.json'

export const ReturnsScreen = () => {
    //Constant Variables
    const currentTheme = useContext(ThemeContext);
    const navigate = useNavigate();
    const { theme } = currentTheme;
    const tabs = ['All', 'Drafts'];

    console.log("returnsResponse", returnsResponse)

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
    const [filterEmptyDraft, setFilterEmptyDraft] = useState(false)
    const [sortDirection, setSortDirection] = useState('DESC');
    const [sortBy, setSortBy] = useState('orderDate');


    //RTK state Variables
    const searchTerm = useAppSelector(getSearchKey);
    const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
    const appliedFilters = useAppSelector(getAppliedFilters);
    const pagination = useAppSelector(getPaginationKey);
    // const [fetch, response] = useState([]);
    // const [fetchPo, responsePo] = useState([]);

    const responseAll = returnsResponse
    const responseDrafts = returnsDraftsResponse
    const searchResponseAll = returnsResponse
    const searchResponseDrafts = returnsDraftsResponse
    const enterResponseAll = returnsResponse
    const enterResponseDrafts = returnsDraftsResponse

    const returnsAllColumnConfig = UseTableConfigSelector('Returns');
    console.log("returnsAllColumnConfig", returnsAllColumnConfig)
    // const trackPoColumnConfig = useAppSelector(getConfigByTableKey('trackPO'));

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

    const navigatePage = (item) => {
        dispatch(updateHeaderVisible(false));
        navigate(item.filePath)
        // console.log("item", item)
    };

    const handleNavigate = (id: number) => {
        // navigate(
        //     `/admin/${checkRouteType(
        //         selectedPrincipal?.type ?? ''
        //     )}/orderDetails?oid=${id}`,
        //     {
        //         state: { selectedTab: selectedTab },
        //     }
        // );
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
                coNo={'-'}
                skuCount={item?.skuCount}
                orderedAmt={item?.total}
                invoiceNo={'-'}
                invoiceAmt={'-'}
                enableDivider={true}
                handleNavigate={() => { }}
            />
        );
    };



    // const selectedColumnConfig =
    //     selectedTab === 0 ? returnsAllColumnConfig : returnsAllColumnConfig;

    // const additionalColumns = Object.keys(selectedColumnConfig)
    //     .filter((key) => selectedColumnConfig[key].isAdditional)
    //     .map((filteredKey) => ({
    //         ...selectedColumnConfig[filteredKey],
    //         key: filteredKey,
    //     }));

    const summaryData = {
        totalSubmitted:
            selectedTab === 0
                ? responseAll?.data?.summary?.totalSubmitted?.toString() ?? '-'
                : responseDrafts?.data?.summary?.totalSubmitted?.toString() ?? '-',
        pendingToApprove:
            selectedTab === 0 && responseAll?.data?.summary?.pendingToApprove
                ? getFormattedAmount(Number(responseAll?.data?.summary?.pendingToApprove))
                : selectedTab === 1 && responseDrafts?.data?.summary?.pendingToApprove
                    ? getFormattedAmount(Number(responseDrafts?.data?.summary?.pendingToApprove))
                    : '-',
        pendingToReceive:
            selectedTab === 0 && responseAll?.data?.summary?.pendingToReceive
                ? getFormattedAmount(Number(responseAll?.data?.summary?.pendingToReceive))
                : selectedTab === 1 && responseDrafts?.data?.summary?.pendingToReceive
                    ? getFormattedAmount(Number(responseDrafts?.data?.summary?.pendingToReceive))
                    : '-',
        creditReceived:
            selectedTab === 0 && responseAll?.data?.summary?.creditReceived
                ? getFormattedAmount(Number(responseAll?.data?.summary?.creditReceived))
                : selectedTab === 1 && responseDrafts?.data?.summary?.creditReceived
                    ? getFormattedAmount(Number(responseDrafts?.data?.summary?.creditReceived))
                    : '-',
    };

    const cards = [
        {
            heading: 'Total Submitted',
            value: summaryData?.totalSubmitted,
            color: theme.text.primary,
        },
        {
            heading: 'Pending To Approve',
            value: summaryData?.pendingToApprove,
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
            // filePath: ROUTES.PRINCIPAL_ORDER_CREATE_ORDER_MAPPING,
            filePath: ROUTES.PRINCIPAL_RETURNS_SCREEN, // ToDo
            svg: SVGS.SearchLarge
        },
        {
            buttonName: 'Upload Returns',
            filePath: ROUTES.PRINCIPAL_UPLOAD_RETURN,
            svg: SVGS.UploadIcon
        }
    ]
    return (
        <View style={{ padding: 8, paddingTop: 0, height: '100%' }}>
            <SummaryCardHeader
                heading={'Returns'}
                cards={cards}
            />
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
                                ? responseAll?.data?.startRecord ?? 0
                                : responseDrafts?.data?.startRecord ?? 0,
                        endRecord:
                            selectedTab === 0
                                ? responseAll?.data?.endRecord ?? 0
                                : responseDrafts?.data?.endRecord ?? 0,
                        totalRecords:
                            selectedTab === 0
                                ? responseAll?.data?.totalRecords ?? 0
                                : responseDrafts?.data?.totalRecords ?? 0,
                        setPageNo: selectedTab === 0 ? setPageNo : setPoPageNo,
                        pageNo: selectedTab === 0 ? pageNo : poPageNo,
                        lastPage: Math.ceil(
                            selectedTab === 0
                                ? responseAll?.data?.totalRecords / pageDetails ?? 0
                                : responseDrafts?.data?.totalRecords / pageDetails ?? 0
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
                    // columnsFilter={{
                    //     columns: additionalColumns,
                    //     setColumns: (val) => {
                    //         // dispatch(
                    //         //     updateColumnToggleState({
                    //         //         key: selectedTab === 0 ? 'customerOrders' : 'trackPO',
                    //         //         toggleColumn: val.key,
                    //         //     })
                    //         // );
                    //     },
                    // }}
                    extraJSXElements={
                        selectedPrincipal.type === 'P'
                            ?
                            [
                                <CommonHeaderButtonDropdown
                                    title="Create Return"
                                    data={btnsDropDownList}
                                    navigatePage={(item) => { navigatePage(item) }}
                                    isCfa={false}
                                />
                            ]
                            : null
                    }

                    search={{
                        renderSearchCard:
                            selectedTab === 0 ? renderPoSearchCard : renderPoSearchCard,
                        searchData:
                            selectedTab === 0
                                ? searchResponseAll?.data?.returns
                                : searchResponseDrafts?.data?.returns,
                        handleKeyEnter: handleKeyEnter,
                        showSearchCard: showSearchCard,
                        // isLoading: selectedTab === 0
                        //     ? searchResponseAll?.isLoading
                        //     : searchResponseDrafts?.isLoading
                    }}
                    placeholderText={
                        'Search by Return Order Number, ERP Order Number and CFA Name.'
                    }
                    headerType="returns"
                />
                <AppliedSmartFilterView />
                <View style={{ zIndex: -1, flex: 1 }}>
                    {
                        selectedTab === 0 ?
                            false ?
                                <View style={{ height: '100vh' }}>
                                    <LoadingSpinner size={'large'} />
                                </View>
                                :
                                (isSearchShow ? !_.isEmpty(enterResponseAll?.data?.returns) :
                                    !_.isEmpty(responseAll?.data?.returns)) ? (
                                    <>
                                        <ReturnsAllList
                                            data={
                                                isSearchShow
                                                    ? enterResponseAll.data?.returns
                                                    : responseAll.data?.returns
                                            }
                                            setSortBy={setSortBy}
                                            sortDirection={sortDirection}
                                            setSortDirection={setSortDirection}
                                            columnConfig={returnsAllColumnConfig}
                                            handleNavigate={handleNavigate}
                                        />
                                    </>
                                ) : (
                                    <EmptyView
                                        image={SVGS.NoProducts}
                                        header={
                                            isSearchShow ?
                                                'No matching Returns for the applied filter.'
                                                : filterEmpty
                                                    ? 'Sorry, we couldn’t find any returns.'
                                                    : 'No matching returns for the applied filter.'
                                        }
                                        subHeader={''}
                                    />
                                )
                            :
                            false ?
                                <View style={{ height: '100vh' }}>
                                    <LoadingSpinner size={'large'} />
                                </View>
                                :
                                (isSearchShow ? !_.isEmpty(enterResponseDrafts?.data?.returns) :
                                    !_.isEmpty(responseDrafts?.data?.returns)) ? (
                                    <>
                                        <ReturnsDraftsList
                                            data={
                                                isSearchShow
                                                    ? enterResponseDrafts.data?.returns
                                                    : responseDrafts.data?.returns
                                            }
                                            setSortBy={setSortBy}
                                            sortDirection={sortDirection}
                                            setSortDirection={setSortDirection}
                                            columnConfig={returnsAllColumnConfig}
                                            handleNavigate={handleNavigate}
                                        />
                                    </>
                                ) : (
                                    <EmptyView
                                        image={SVGS.NoProducts}
                                        header={
                                            isSearchShow ?
                                            'No matching Drafts for the applied filter.'
                                            : filterEmptyDraft
                                                ? 'Sorry, we couldn’t find any drafts.'
                                                : 'No matching drafts for the applied filter.'
                                        }
                                        subHeader={''}
                                    />
                                )
                    }

                </View>
            </LinearGradientCard >
        </View >
    )
}