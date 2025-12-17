import React, { useContext, useEffect, useState } from 'react';
import {
  SchemesList,
  SchemeDetailsDrawer,
  SchemesSearchCard,
  SchemeAddDrawer,
} from '@zonofi/commerce-schemes-stack';
import {
  clearAppliedFilter,
  dispatch,
  findCfaId,
  getActionToastData,
  getCurrentTooltipId,
  getCurrentTooltipIndex,
  getIsJTBDTourActive,
  getWorkspaceId,
  updateActionToastDataVisibility,
  updateIsSchemesEmpty,
  useCreateTrailSchemeMutation,
  useUpdateProductSchemeMutation,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  CFA_COMMERCE_APP_ROUTES,
  CFA_COMMERCE_ROUTES_VARIABLES,
  colors,
  CustomBeacon,
  CustomPopUp,
  CustomSvg,
  EmptyViewNew,
  Environment,
  highlight,
  KeyboardItemMetaData,
  LinearGradientCard,
  SHARED_PNGS,
  SHARED_SVGS,
  SuccessModal,
  TableSkeleton,
  ThemeContext,
  WarningModal,
} from '@zonofi/shared';
import { CustomFooter, EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  getToken,
  useAppSelector,
  useGetAllSchemesMutation,
  getAppliedFilters,
  getSearchKey,
  getSearchActive,
  useUpdateActiveOrderItemMutation,
  SchemeTypes,
  POLineData,
  getActiveManualPOOrderLines,
  getNavigateFunctions,
  getSelectedFilterIds,
  ListInputItemOptions,
  StringInputItemOptions,
  isOpenDrawerProps,
  useGetLoggedInUserType,
  useLazyGetSchemeQuery,
  getConfigByTableKey,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { View, Text, Pressable } from 'react-native';
import { UseTableConfigSelector } from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';
import {
  AppliedSmartFilterView,
  CustomHeader,
  HeaderFeatures,
  MultiToast,
} from '@zonofi/seller-design-system';
import _, { isEmpty } from 'lodash';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getConfigValue } from '@zonofi/common';
import { Hoverable } from 'react-native-web-hover';
import { ZoButton } from '@zonofi/zo-components';
import { useNavigate } from 'react-router-dom';
import { TurnoverSchemesScreen } from '../turnover-schemes-screen/TurnoverSchemesScreen';

export const SchemesScreen: React.FC = () => {
  // State Hooks
  const [selectedTab, setSelectedTab] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const [isFilterSelected, setIsFilterSelected] = useState(false);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [popup, setPopup] = useState(false);
  const [open, setOpen] = useState(false);
  const [openCalender, setOpenCalender] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const [pageDetails, setPageSize] = useState(20);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const searchTerm = useAppSelector(getSearchKey);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [skuCode, setSkuCode] = useState('');
  const isSearched = useAppSelector(getSearchActive);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [toast, setToast] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [schemesData, setSchemesData] = useState([]);
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;
  const [isOpenDrawer, setIsOpenDrawer] = useState<isOpenDrawerProps>({
    open: false,
    type: 'new',
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const navigate = useNavigate();

  // Redux Selector
  const tokenValue = useAppSelector(getToken);
  const workspaceId = useAppSelector(getWorkspaceId);
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  const sellerWorkspaceId = pricipalWorkspaceDetails?.sellerId;
  const loggedInUserType = useGetLoggedInUserType();
  const cfaId = useAppSelector(findCfaId);

  // Custom Hooks
  const [fetch, response] = useGetAllSchemesMutation();
  const [fetchSearchSchemes, searchSchemesResponse] =
    useGetAllSchemesMutation();
  const [fetchSearchEnter, searchEnterResponse] = useGetAllSchemesMutation();
  const [schemeDetailsAPI, schemeDetailsAPIResponse] = useLazyGetSchemeQuery();
  const [schemeUpdateApi, schemeUpdateAPIResponse] =
    useUpdateProductSchemeMutation();
  const [createTrailSchemeReq, createTrailSchemeRes] =
    useCreateTrailSchemeMutation();
  const [postCart, cartResponse] = useUpdateActiveOrderItemMutation();
  const orderLines = useAppSelector(getActiveManualPOOrderLines);

  // Other Variables
  const currentTheme = useContext(ThemeContext);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const editIcon = pricipalWorkspaceDetails?.type === 'S';
  const { theme } = currentTheme;
  const hasPromotions = response?.data?.promotions.length > 0;
  const [showSearchCard, setShowSearchCard] = useState(true);

  const columnConfig = UseTableConfigSelector('Schemes');
  const principalColumnConfig = useAppSelector(
    getConfigByTableKey('principalSchemes')
  );
  const isJTBDTourActive = useAppSelector(getIsJTBDTourActive);
  const currentTooltipIndex = useAppSelector(getCurrentTooltipIndex);
  const currentTooltipId = useAppSelector(getCurrentTooltipId);

  const actionToastData = useAppSelector(getActionToastData);

  const onClickEdit = (selectedSchemeId: number) => {
    navigate(
      `${CFA_COMMERCE_ROUTES_VARIABLES.SCHEME_VIEW_DETAILS(selectedSchemeId)}`
    );
  };

  React.useEffect(() => {
    if (searchTerm.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchTerm]);

  const onOpenDrawer = (id: number) => {
    setOpen(true);
    setSelectedId(id);
  };
  const onCloseDrawer = () => {
    setOpen(false);
    setSelectedId(0);
  };
  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  React.useEffect(() => {
    const selectedDateFilters = appliedFilters?.calendarInputItem
      ? Object.entries(appliedFilters.calendarInputItem).flat(1)
      : [''];
    if (selectedDateFilters[0]?.length === 0) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  const updateSchemeDetails = (
    shouldDelete = false,
    isActive = false,
    promotionCode = ''
  ) => {
    const schemeObj = {
      promotionCode: promotionCode,
    };
    if (shouldDelete) {
      schemeObj['isDeleted'] = true;
      schemeObj['enabled'] = isActive;
    } else {
      schemeObj['enabled'] = !isActive;
    }
    schemeUpdateApi({
      workspaceId: workspaceId,
      payload: schemeObj,
    });
  };

  const getData = (
    filter: {
      promotionType: string;
      status: string;
    },
    divisionFilter: string[],
    cfaFilter: string[],
    dispatchFilters?: boolean,
    startDate?: Date | string,
    endDate?: Date | string
  ) => {
    if (sortBy === 'freeQty') {
      filter.promotionType = 'buy_x_get_y_free';
    } else if (sortBy === 'discount') {
      filter.promotionType = 'product_discount';
    }
    fetch({
      principalWorkspaceId: sellerWorkspaceId,
      params: {
        pageNo: pageNo,
        pageSize: pageDetails,
        skuCode: skuCode,
        sortDirection: sortBy ? sortDirection : '',
        sortBy: sortBy,
        includeCFA: true,
        includeProducts: true,
        startDate: startDate
          ? moment(startDate?.toString()).format('YYYY-MM-DD')
          : '',
        endDate: endDate
          ? moment(endDate?.toString()).format('YYYY-MM-DD')
          : '',
        dispatchFilters:
          Object.keys(appliedFilters)?.length === 0 ? true : false,
        body: {
          cfaFilter: cfaFilter ?? [],
          divisionFilter: divisionFilter ?? [],
        },
        ...filter,
      },
    });
  };

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const setSchemeFilters = () => {
    const { listInputItem, calendarInputItem, stringInputItem } =
      appliedFilters || {};
    const selectedDateFilters = calendarInputItem
      ? Object.values(calendarInputItem).reduce(
          (acc, curr) => acc.concat(curr),
          []
        )
      : [];
    const startDate = selectedDateFilters?.[0]
      ? dateSelectionRange?.startDate
      : '';
    const endDate = selectedDateFilters?.[0] ? dateSelectionRange?.endDate : '';

    const selectedDivisions = getSelectedIds(ListInputItemOptions.divisions);
    const selectedCFAs = getSelectedIds(ListInputItemOptions.cfa);
    const selectedStatus = getSelectedIds(
      ListInputItemOptions.schemeActiveStatus
    );
    const selectedSchemeType = getSelectedIds(ListInputItemOptions.schemeType);

    const filterResult = {
      status: selectedStatus.length ? selectedStatus[0] : '',
      promotionType: selectedSchemeType.length ? selectedSchemeType[0] : '',
    };
    if (!listInputItem || (!stringInputItem && !appliedFilters?.['SKU Code'])) {
      getData(filterResult, [], [], true, startDate, endDate);
    } else {
      getData(
        filterResult,
        selectedDivisions || [],
        selectedCFAs || [],
        true,
        startDate,
        endDate
      );
    }

    setIsFilterSelected(true);

    const skuCode = stringInputItem?.[StringInputItemOptions.skuCode] || '';
    setSkuCode(skuCode);
  };

  useEffect(() => {
    setPageNo(1);
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

  useEffect(
    () => {
      if (searchTerm?.length > 2) {
        setShowSearchCard(true);
        handleSearch('searchTerm');
      }
      if (searchTerm.length === 0 || schemeUpdateAPIResponse?.isSuccess) {
        setSchemeFilters();
      }
    },
    [
      pricipalWorkspaceDetails.sellerId,
      pageNo,
      Object.keys(appliedFilters)?.length && appliedFilters,
      pageDetails,
      skuCode,
      sortBy,
      sortDirection,
      editIcon,
      tokenValue,
      searchTerm,
      schemeUpdateAPIResponse,
    ] // dependencies
  );

  const handleSearch = async (eventType: string) => {
    const { calendarInputItem } = appliedFilters || {};
    const selectedDateFilters = calendarInputItem
      ? Object.values(calendarInputItem).reduce(
          (acc, curr) => acc.concat(curr),
          []
        )
      : [];
    const params = {
      principalWorkspaceId: sellerWorkspaceId,
      params: {
        pageNo: 1,
        pageSize: pageDetails,
        searchKey: searchTerm,
        startDate: selectedDateFilters?.[0]
          ? moment(dateSelectionRange?.startDate).format('YYYY-MM-DD')
          : '',
        endDate: selectedDateFilters?.[0]
          ? moment(dateSelectionRange?.endDate).format('YYYY-MM-DD')
          : '',
      },
    };

    try {
      if (searchTerm) {
        if (eventType === 'searchTerm') {
          await fetchSearchSchemes(params);
        } else {
          const res = await fetchSearchEnter(params).unwrap();
          if (res) {
            setIsSearchShow(true);
          }
        }
      }
    } catch (error) {
      // Handle any errors that occur during the search
      console.error('Error occurred during search:', error);
    }
  };

  useEffect(() => {
    if (searchEnterResponse?.data?.promotions) {
      setIsSearchShow(true);
    }
  }, [searchEnterResponse]);

  useEffect(() => {
    setPageNo(1);
  }, [isSearched, appliedFilters]);

  const renderSearchCard = (
    item: any,
    searchKey: string,
    keyboardItemMetaData?: KeyboardItemMetaData
  ) => {
    return (
      <SchemesSearchCard
        name={highlight(item?.name, searchKey)}
        productTitle={highlight(item?.title, searchKey)}
        item={item}
        pts={item?.pts ?? 0}
        minQty={item?.minimumQty}
        maxQty={item?.maximumQty}
        enableDivider={true}
        keyboardItemMetaData={keyboardItemMetaData}
      />
    );
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    handleSearch('keyEnter');
  };

  useEffect(() => {
    selectedIds.length > 0 ? setToast(true) : setToast(false);
  }, [selectedIds]);

  useEffect(() => {
    setSelectedIds([]);
    setSelectedRows([]);
  }, [pageNo]);

  useEffect(() => {
    if (!cartResponse?.isLoading) {
      setToast(false);
      setSelectedIds([]);
      setSelectedRows([]);
    }
  }, [cartResponse]);

  const setResponse = (res) => {
    if (res?.data?.promotions) {
      const stateList = _.isArray(res?.data?.promotions)
        ? res?.data?.promotions
        : [];
      const data = stateList?.map((obj) => {
        const productInCart =
          orderLines.find((x: POLineData) => Number(x?.promotionId) === obj?.id)
            ?.quantity || 0;
        return { ...obj, id: obj.id, productInCart };
      });
      setSchemesData(data);
    }
  };

  useEffect(() => {
    if (response || searchEnterResponse) {
      setResponse(isSearchShow ? searchEnterResponse : response);
    }
    const tempSelectedIds = selectedIds.filter((promotionId) => {
      const productInCart = orderLines.find(
        (x: POLineData) => Number(x?.promotionId) === promotionId
      )?.quantity;
      return !productInCart;
    });

    const tempSelectedRows = selectedRows.filter((row) =>
      tempSelectedIds.includes(row.id)
    );
    setSelectedIds(tempSelectedIds);
    setSelectedRows(tempSelectedRows);
  }, [response, searchEnterResponse, isSearchShow, orderLines]);

  const postAddToCartItems = () => {
    const lines = selectedRows.map((item) => {
      const promotionType = item.promotionType;
      const isBuyXGetY =
        promotionType === SchemeTypes.BUYXGETY ||
        promotionType === 'buy_x_get_y';
      return {
        productVariantId: Number(
          JSON.parse(
            isBuyXGetY
              ? (item.variantIdsX ?? '[0]')
              : (item.productVariantIds ?? '[0]')
          )[0]
        ),
        quantity: item?.minimumQty,
      };
    });
    postCart({
      sellerWorkspaceId: sellerWorkspaceId,
      body: {
        customerId:
          pricipalWorkspaceDetails?.inviteId || pricipalWorkspaceDetails?.id,
        sellerWorkspaceId: sellerWorkspaceId,
        lines: lines,
      },
    });
  };

  // const isUserPermittedToCreateSchemes = loggedInUserType === 'principal';
  const isUserPermittedToCreateSchemes = useGetIsUserPermitted([
    'promotion_write',
  ]);

  const headerRight: HeaderFeatures[] =
    loggedInUserType === 'cfa'
      ? ['search', 'filter', 'calendar', 'pagination']
      : [
          'search',
          'filter',
          'calendar',
          'break',
          'other',
          'break',
          'pagination',
        ];

  const navigateFunctions = useAppSelector(getNavigateFunctions);

  const goToUploadScheme = () => {
    return navigateFunctions.navigateToUploadSchemes();
  };

  const CreateSchemeDropdown = () => {
    return (
      <Hoverable>
        {({ hovered }) => (
          <CustomPopUp
            open={popup}
            // onOpen={() => setPopup(true)}
            // onClose={() => setPopup(false)}
            onOpen={() => navigate(CFA_COMMERCE_APP_ROUTES.CREATE_SCHEME_VIEW)}
            icon={
              <View
                style={[
                  {
                    flexDirection: 'row',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: 38,
                    borderWidth: 1.2,
                    borderRadius: 4,
                    borderStyle: 'solid',
                    width: 'auto',
                    // backgroundColor:
                    //   hovered || popup ? '#e8f4fb' : 'transparent',
                    // borderColor: hovered || popup ? '#78c4ef' : 'transparent',
                    backgroundColor: '#e8f4fb',
                    borderColor: hovered || popup ? '#78c4ef' : 'transparent',
                    gap: 8,
                    paddingHorizontal: 15,
                    paddingVertical: 5,
                  },
                ]}
              >
                <SHARED_SVGS.AddCircleUnfilled
                  color="#33a7e8"
                  width={18}
                  height={18}
                />
                {currentTooltipIndex === 0 &&
                  currentTooltipId === 'add-schemes' &&
                  isJTBDTourActive &&
                  !isEmpty(schemesData) && (
                    <CustomBeacon style={{ top: '30%', left: '80%' }} />
                  )}
                <Text
                  style={{
                    color: '#33A7E8',
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    fontSize: 16,
                  }}
                >
                  Add Scheme
                </Text>
              </View>
            }
            iconStyles={{
              padding: 10,
              marginHorizontal: 2,
              marginVertical: 4,
              fontFamily: theme.fontConfig.bold.fontFamily,
              color: colors.steelBlue.color,
              cursor: 'pointer',
              flexDirection: 'row',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              borderRadius: 4,
              backgroundColor: 'inherit',
            }}
            event="click"
            arrow={false}
            position={['bottom left', 'bottom right']}
            content={
              <View
                style={{
                  backgroundColor: theme.dropDown.background,
                  borderWidth: 1,
                  borderColor: colors.chineseWhite.primary,
                  borderRadius: 6,
                  borderStyle: 'solid',
                }}
              >
                <Pressable
                  onPress={() => {
                    navigate(CFA_COMMERCE_APP_ROUTES.CREATE_SCHEME_VIEW);
                    setPopup(false);
                  }}
                  style={[
                    {
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                      alignItems: 'center',
                      flexDirection: 'row',
                    },
                  ]}
                >
                  <Icon
                    type={'feather'}
                    name={'plus-circle'}
                    size={18}
                    style={{ marginTop: 2, marginLeft: 3, fontWeight: 'bold' }}
                  />
                  <Text
                    style={[
                      {
                        paddingLeft: 8,
                        fontSize: 16,
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      },
                    ]}
                  >
                    Add Scheme
                  </Text>
                </Pressable>
                {/* <Pressable onPress={goToUploadScheme} style={[]}>
              <View
                style={[
                  {
                    paddingHorizontal: 14,
                    paddingVertical: 10,
                    alignItems: 'center',
                    flexDirection: 'row',
                  },
                ]}
              >
                <CustomSvg
                  svg={SVGS.UploadIcon}
                  colors={{ fill: theme.text.primary }}
                />
                <Text
                  style={[
                    {
                      paddingLeft: 8,
                      fontSize: 16,
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    },
                  ]}
                >
                  Bulk Upload
                </Text>
              </View>
            </Pressable> */}
              </View>
            }
          />
        )}
      </Hoverable>
    );
  };

  useEffect(() => {
    if (isEmpty(schemesData)) {
      dispatch(updateIsSchemesEmpty(true));
    }
  }, [schemesData]);

  useEffect(() => {
    if (createTrailSchemeRes?.isSuccess && createTrailSchemeRes?.data) {
      setSchemeFilters();
    }
  }, [createTrailSchemeRes]);

  return (
    <>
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
              borderBottom: `${selectedTab === 0 ? '2px solid #2C9AD9' : ''}`,
            }}
          >
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '16px',
                color: selectedTab === 0 ? '#2C9AD9' : '#626F86',
              }}
            >
              Schemes
            </span>
          </div>
          <div
            className="invoice-tab"
            onClick={() => setSelectedTab(1)}
            style={{
              borderBottom: `${selectedTab === 1 ? '2px solid #2C9AD9' : ''}`,
              marginBottom: `${selectedTab === 1 && '0px'}`,
            }}
          >
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '16px',
                color: selectedTab === 1 ? '#2C9AD9' : '#626F86',
              }}
            >
              Turnover Schemes
            </span>
          </div>
        </div>
        {selectedTab === 0 ? (
          <LinearGradientCard
            colors={Object.values(theme.table.linearGradient)}
            cardStyle={{
              borderRadius: 4,
              overflow: 'hidden',
              flex: 1,
              margin: 8,
              paddingTop: 0,
              height: '100%',
            }}
          >
            <View
              style={{
                paddingVertical: 8,
                paddingHorizontal: 12,
                paddingLeft: 16,
              }}
            >
              <CustomHeader
                left={['heading']}
                right={headerRight}
                heading={{ text: 'Schemes' }}
                pagination={{
                  startRecord: response?.data?.startRecord ?? 0,
                  endRecord: response?.data?.endRecord ?? 0,
                  totalRecords: response.data?.totalRecords ?? 0,
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage: Math.ceil(
                    response?.data?.totalRecords / pageDetails
                  ),
                  setPageSize: onSelectPage,
                  pageSize: pageDetails,
                }}
                filter={
                  !response?.isLoading && {
                    listInputItemOptions: [
                      ListInputItemOptions.schemeActiveStatus,
                      ListInputItemOptions.schemeType,
                      ListInputItemOptions.cfa,
                      response?.data?.division?.length > 0
                        ? ListInputItemOptions.divisions
                        : null,
                      // ListInputItemOptions.cfa,
                    ],
                    stringInputItemOptions: [StringInputItemOptions.skuCode],
                  }
                }
                calendar={{
                  dateSelectionRange: dateSelectionRange,
                  setDateSelectionRange: setDateSelectionRange,
                  open: openCalender,
                  setOpen: setOpenCalender,
                }}
                search={{
                  searchData: searchSchemesResponse?.data?.promotions,
                  handleKeyEnter: handleKeyEnter,
                  renderSearchCard: renderSearchCard,
                  showSearchCard: showSearchCard,
                  isLoading: searchSchemesResponse?.isLoading,
                  placeholderText: 'Search by SKU Code, Title',
                  searchKeyboardHandler: true,
                }}
                extraJSXElements={
                  isUserPermittedToCreateSchemes
                    ? [
                        <div
                          className={`${
                            !isEmpty(schemesData)
                              ? 'jtbd-add-trail-schemes-button'
                              : ''
                          }`}
                        >
                          <CreateSchemeDropdown />
                        </div>,
                      ]
                    : []
                }
                iconViewColor={theme.table.linearGradient.primary}
              />
              <AppliedSmartFilterView />
            </View>
            <LinearGradientCard
              cardStyle={{
                flex: 1,
                borderRadius: 4,
                zIndex: -1,
              }}
            >
              {response?.isUninitialized || response?.isLoading ? (
                <View
                  // @ts-ignore
                  style={{ height: '82vh' }}
                >
                  <TableSkeleton
                    // columnCount={Object?.keys(columnConfig)?.length}
                    columnCount={5}
                  />
                </View>
              ) : hasPromotions && !_.isEmpty(schemesData) ? (
                <SchemesList
                  schemes={schemesData}
                  onOpenDrawer={onOpenDrawer}
                  setSelectedId={setSelectedId}
                  selectedIds={selectedIds}
                  setSelectedIds={setSelectedIds}
                  setSelectedRows={setSelectedRows}
                  isFilterSelected={isFilterSelected}
                  updateSchemeDetails={updateSchemeDetails}
                  selectedRows={selectedRows}
                  sortDirection={sortDirection}
                  setSortBy={setSortBy}
                  setSortDirection={setSortDirection}
                  columnConfig={
                    loggedInUserType !== 'distributor' &&
                    isUserPermittedToCreateSchemes
                      ? principalColumnConfig
                      : columnConfig
                  }
                  onClickEdit={onClickEdit}
                />
              ) : isSearchShow ? (
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.NoSearchResultsImage}
                  heading={'No Search Results Found'}
                  text={
                    'We couldn’t find any schemes matching your search. Try a different keyword.'
                  }
                  textContainerStyles={{
                    width: '320px',
                  }}
                />
              ) : !isEmpty(
                  Object.entries(appliedFilters).filter(
                    ([key]) => key !== 'sortField'
                  )
                ) ? (
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.NoFilteredResults}
                  heading={'No Filter Results Found'}
                  text={'Adjust the filters to view relevant schemes.'}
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
              ) : (
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.NoSchemesImage}
                  heading={'No Schemes Available'}
                  text={
                    'No schemes created yet. Schemes help promote products with offers, discounts, or free units'
                  }
                  button={
                    <div
                      className="schemes-empty-view-buttons"
                      style={{
                        display: 'flex',
                        gap: '16px',
                        alignItems: 'center',
                      }}
                    >
                      <div
                        style={{
                          position: 'relative',
                          cursor: 'pointer',
                        }}
                        className="jtbd-add-trail-schemes-button"
                        onClick={() => {
                          createTrailSchemeReq({ workspaceId: workspaceId });
                        }}
                      >
                        <span
                          className="primary-font-regular"
                          style={{
                            display: 'flex',
                            gap: '8px',
                            color: '#ffffff',
                            fontSize: '14px',
                            position: 'absolute',
                            top: '11px',
                            left: '16px',
                            zIndex: 9,
                          }}
                        >
                          <img
                            alt=""
                            src={SHARED_SVGS.BulbWithSettings}
                            width={20}
                            height={20}
                          />
                          Add Trial Schemes
                        </span>
                        <ZoButton
                          onClick={() => {
                            navigate(
                              CFA_COMMERCE_APP_ROUTES.CREATE_SCHEME_VIEW
                            );
                          }}
                          label={'Add Trial Schemes'}
                          startIcon={
                            <img
                              alt=""
                              src={SHARED_SVGS.BulbWithSettings}
                              width={20}
                              height={20}
                            />
                          }
                          style={{
                            borderRadius: '50px',
                            background:
                              'conic-gradient(from 90deg at 50% 50%, var(--Web-Colours-Secoundary-Purple-p-p6, #8C3CFF) 56.18286967277527deg, var(--Web-Colours-Primary-Cyan-p-prim-c6, #32A7E8) 135.17964363098145deg, var(--Web-Colours-Secoundary-Green-p-g6, #2ABB7F) 203.57414960861206deg, var(--Web-Colours-Primary-Blue-p-blu6, #0067FF) 269.7537088394165deg, var(--Web-Colours-Text-black9, #262626) 344.45024728775024deg)',
                            filter: 'blur(4px)',
                            width: 'fit-content',
                            height: 'fit-content',
                          }}
                        />
                      </div>
                      <span className="">or</span>
                      <ZoButton
                        onClick={() => {
                          navigate(CFA_COMMERCE_APP_ROUTES.CREATE_SCHEME_VIEW);
                        }}
                        label={'Add Scheme'}
                        startIcon={
                          <img
                            src={SHARED_SVGS.IconPlus}
                            width={20}
                            height={20}
                          />
                        }
                        style={{
                          width: '140px',
                          color: '#ffffff',
                          fontSize: '14px',
                        }}
                      />
                    </div>
                  }
                />
              )}
            </LinearGradientCard>
            {toast && (
              <CustomFooter
                left={
                  <Text
                    style={{
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.bold.fontFamily,
                    }}
                  >{`${selectedIds.length} Schemes Selected`}</Text>
                }
                right={
                  <Button
                    variant={'gradient'}
                    text={'Add to Cart'}
                    onPress={postAddToCartItems}
                    gradientColors={Object.values(theme.gradientButton)}
                    textStyle={[
                      styles.buttonText,
                      { fontFamily: theme.fontConfig.semiBold.fontFamily },
                    ]}
                    style={styles.button}
                    icon={
                      <Icon
                        type={'font-awesome'}
                        name={'arrow-circle-right'}
                        color={'white'}
                        size={16}
                        style={{ marginLeft: 8, marginTop: 3 }}
                      />
                    }
                    isLoading={cartResponse?.isLoading}
                  />
                }
              />
            )}
          </LinearGradientCard>
        ) : (
          <TurnoverSchemesScreen />
        )}
      </div>
      <SchemeDetailsDrawer
        open={open}
        onClose={onCloseDrawer}
        schemeId={selectedId}
        onClickEdit={onClickEdit}
      />
      <SchemeAddDrawer
        isOpenDrawer={isOpenDrawer}
        setIsOpenDrawer={setIsOpenDrawer}
        refreshList={() => {
          setSchemeFilters();
          setShowSuccessModal(true);
        }}
        schemeDetailsResponseData={schemeDetailsAPIResponse?.data}
        schemeDetailsResponseIsLoading={schemeDetailsAPIResponse?.isFetching}
        schemeDetailsResponseIsError={schemeDetailsAPIResponse?.isError}
      />
      <SuccessModal
        open={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        heading={
          schemeDetailsAPIResponse?.data?.id
            ? 'Scheme Updated!'
            : 'Scheme Created!'
        }
        content={
          schemeDetailsAPIResponse?.data?.id
            ? 'The scheme has been successfully updated'
            : 'The scheme has been successfully created'
        }
        primaryButton={{
          text: 'Done',
          onPress: () => setShowSuccessModal(false),
        }}
      />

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
    </>
  );
};

const styles = EStyleSheet.create({
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
});
