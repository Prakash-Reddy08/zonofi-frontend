import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import '../price-list.scss';
import {
  ConfigModule,
  CriteriaEnum,
  ListInputItemOptions,
  Pricing,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getConfigByTableKey,
  getPaginationKey,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspaceId,
  updateColumnToggleState,
  updateMultipleColumnsState,
  updatePaginationKey,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
  useLazyGetConfigDetailsQuery,
  useLazyPriceListFiltersQuery,
  usePriceListMutation,
} from '@zonofi/seller-rtk-store';
import {
  CFA_COMMERCE_APP_ROUTES,
  EmptyViewNew,
  LinearGradientCard,
  PricingStrategy,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import Icon from 'react-native-easy-icon';
import {
  PriceListSearchCard,
  PriceListTable,
} from '@zonofi/commerce-price-list-stack';
import { useNavigate } from 'react-router-dom';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import { ZoButton } from '@zonofi/zo-components';
import { isEmpty } from 'lodash';

export const PriceList: React.FC = () => {
  const currentTheme = useContext(ThemeContext); // theme context
  const { theme } = currentTheme;
  const navigate = useNavigate(); // navigation
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [tableData, setTableData] = useState([]);
  const [showWarning, setShowWarning] = useState(true);
  const [columnOptions, setColumnOption] = useState([
    { name: 'Customer', key: 'customer', isVisible: false },
    { name: 'Cfa', key: 'cfa', isVisible: false },
  ]);

  // price list config
  const columnConfig = useAppSelector(getConfigByTableKey('priceListConfig'));

  const selectedPrincipal = useAppSelector(getWorkspaceId);
  const [pirceListFilterReq] = useLazyPriceListFiltersQuery();
  const [priceListReq, priceListResonse] = usePriceListMutation();
  const [configName, setConfigName] = useState('');
  const [getConigDetails, conigDetailsResponse] =
    useLazyGetConfigDetailsQuery();

  const appliedFilters = useAppSelector(getAppliedFilters);

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const searchKey = useAppSelector(getSearchKey);
  const pagination = useAppSelector(getPaginationKey);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);

  const priceListPermission = useGetIsUserPermitted(['price_list_write']);

  useEffect(() => {
    getConigDetails({
      workspaceId: selectedPrincipal,
      module: ConfigModule.CATALOGUE,
      rollback: false,
    });
  }, [selectedPrincipal]);

  useEffect(() => {
    if (conigDetailsResponse.isSuccess) {
      setConfigName(conigDetailsResponse?.data?.config?.pricingStrategy);
    }
  }, [conigDetailsResponse]);

  useEffect(() => {
    if (searchKey?.length === 0) {
      priceListReq({
        priceListRequest: {
          sellerWorkspaceId: selectedPrincipal,
          workspaceId: selectedPrincipal,
          pageNo: pageNo,
          pageSize: pageSize,
          cfaIds: getSelectedIds(ListInputItemOptions.cfa),
          criteria: getSelectedIds(ListInputItemOptions.criteria),
          customerIds: getSelectedIds(ListInputItemOptions.customers),
          status: getSelectedIds(ListInputItemOptions.priceListStatus)[0],
          segments: getSelectedIds(ListInputItemOptions.segment),
        },
      });
    }
  }, [selectedPrincipal, appliedFilters, searchKey, pageNo, pageSize]);

  useEffect(() => {
    if (
      getSelectedIds(ListInputItemOptions.cfa)?.length !== 0 ||
      getSelectedIds(ListInputItemOptions.criteria)?.length !== 0 ||
      getSelectedIds(ListInputItemOptions.customers)?.length !== 0
    ) {
      dispatch(
        updateMultipleColumnsState({
          key: 'priceListConfig',
          toggleColumns: [
            {
              toggleColumn: 'filterby',
              isVisible: true,
            },
          ],
        })
      );
    } else {
      dispatch(
        updateMultipleColumnsState({
          key: 'priceListConfig',
          toggleColumns: [
            {
              toggleColumn: 'filterby',
              isVisible: false,
            },
          ],
        })
      );
    }
  }, [appliedFilters]);

  useEffect(() => {
    if (searchKey?.length >= 3) {
      priceListReq({
        priceListRequest: {
          sellerWorkspaceId: selectedPrincipal,
          workspaceId: selectedPrincipal,
          searchKey: searchKey,
        },
      });
    }
  }, [selectedPrincipal, searchKey]);

  useEffect(() => {
    if (!searchKey?.length && priceListResonse.isSuccess) {
      setTableData(priceListResonse.data.pricing);
    }
  }, [priceListResonse, searchKey]);

  useEffect(() => {
    pirceListFilterReq({
      priceListFilterReq: {
        sellerWorkspaceId: selectedPrincipal,
        workspaceId: selectedPrincipal,
        cfaIds: [],
        customerIds: [],
        criteria: [],
        pageNo: 0,
        pageSize: 0,
        sortBy: 'createdDate',
        sortDirection: 'ASC', // "DESC"
      },
    });
  }, []);

  // const navigateFunctions = useAppSelector(getNavigateFunctions);
  // const goToUploadCfa = () => {
  //   return navigateFunctions.navigateToUploadCfa();
  // };

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const CreatePriceList = () => {
    return (
      <div className="create-price-list">
        <div
          className="dropDownBox"
          onClick={() => navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST_UPLOAD)}
        >
          <div className="dropDownList">
            <img
              alt="add-circle"
              src={SHARED_SVGS.AddCircle}
              width="12px"
              height="12px"
              style={{ marginTop: '2px' }}
            />
            <span
              style={{
                fontSize: '16px',
                lineHeight: '16px',
                ...theme.fontConfig.semiBold,
                color: '#33A7E8',
              }}
            >
              Create Price List
            </span>
          </div>
        </div>
      </div>
    );
  };

  const onChangeColumn = (val) => {
    const temp = columnOptions;
    temp.map(
      (item) => item.key === val.key && (item.isVisible = !item.isVisible)
    );
    setColumnOption(temp);
  };

  useEffect(() => {
    const customerColumn = columnConfig['customer'];
    const cfaColumn = columnConfig['cfa'];

    const temp = columnOptions;
    temp[0].isVisible = customerColumn.isVisible;
    temp[1].isVisible = cfaColumn.isVisible;

    setColumnOption(temp);
  }, []);

  const renderSearchCard = (item: Pricing) => {
    return (
      <PriceListSearchCard
        code={item.code}
        name={item.name}
        type={item.type}
        status={item.status}
        createdOn={item.createdOn}
        criteria={item.criteria}
        configName={getConfigName()}
        onClick={() => {
          dispatch(updateSearchKey(''));
          dispatch(updateSearchActive(false));
          navigate(CFA_COMMERCE_APP_ROUTES.EDIT_PRICE_LIST, {
            state: {
              id: item.priceListId,
            },
          });
        }}
      />
    );
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    dispatch(updateSearchActive(false));
    setTableData(priceListResonse?.data?.pricing);
  };

  const getConfigName = () => {
    switch (configName) {
      case PricingStrategy.PINCODE_CFA_CUSTOMER:
        return CriteriaEnum.PINCODE_CFA_CUSTOMER;
      case PricingStrategy.PINCODE_PRICE:
        return CriteriaEnum.PINCODE;
      case PricingStrategy.PINCODE_CFA:
        return CriteriaEnum.PINCODE_CFA;
      case PricingStrategy.PINCODE_CUSTOMER:
        return CriteriaEnum.PINCODE_CUSTOMER;
      case PricingStrategy.CFA_CUSTOMER_PRICE:
        return CriteriaEnum.CFA_CUSTOMER;
      case PricingStrategy.CFA_PRICE:
        return CriteriaEnum.CFA;
      case PricingStrategy.CUSTOMER:
        return CriteriaEnum.CUSTOMER;
      default:
        return PricingStrategy.BASE_PRICE;
    }
  };

  const priceListApiCall = () => {
    priceListReq({
      priceListRequest: {
        sellerWorkspaceId: selectedPrincipal,
        workspaceId: selectedPrincipal,
      },
    });
  };

  return (
    <LinearGradientCard
      colors={Object.values(theme.table.linearGradient)}
      cardStyle={{
        flex: 1,
        overflow: 'hidden',
        borderRadius: 6,
        marginHorizontal: 10,
        marginBottom: 10,
        marginTop: 10,
      }}
    >
      <div style={{ padding: '0px 16px' }}>
        <CustomHeader
          left={['heading']}
          right={[
            'search',
            'columns',
            'filter',
            'other',
            'break',
            'pagination',
          ]}
          heading={{ text: 'Price List' }}
          pagination={{
            startRecord: priceListResonse?.data?.startRecord ?? 0,
            endRecord: priceListResonse?.data?.endRecord ?? 0,
            totalRecords: priceListResonse.data?.totalRecords ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              priceListResonse?.data?.totalRecords / pageSize
            ),
            setPageSize: onSelectPage,

            pageSize: pageSize,
          }}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.cfa,
              ListInputItemOptions.customers,
              ListInputItemOptions.criteria,
              ListInputItemOptions.priceListStatus,
              ListInputItemOptions.segment,
            ],
          }}
          columnsFilter={{
            columns: columnOptions || [],
            setColumns: (val) => {
              onChangeColumn(val);
              dispatch(
                updateColumnToggleState({
                  key: 'priceListConfig',
                  toggleColumn: val.key,
                })
              );
            },
          }}
          search={{
            handleKeyEnter: handleKeyEnter,
            renderSearchCard: renderSearchCard,
            searchData: priceListResonse?.data?.pricing,
            placeholderText: 'Search by Name, Code',
            showSearchCard: showSearchCard,
            isLoading: priceListResonse?.isLoading,
          }}
          extraJSXElements={priceListPermission ? [<CreatePriceList />] : null}
        />
      </div>

      <AppliedSmartFilterView />
      <div
        style={{
          zIndex: -1,
          flex: 1,
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {(!searchKey && priceListResonse.isLoading) ||
        priceListResonse?.isUninitialized ? (
          <div style={{ height: '100vh', display: 'flex' }}>
            <TableSkeleton columnCount={5} />
          </div>
        ) : tableData?.length > 0 ? (
          <PriceListTable
            priceListApiCall={priceListApiCall}
            configName={getConfigName()}
            priceListData={tableData}
            columnConFig={columnConfig}
          />
        ) : !searchKey ? (
          appliedFilters &&
          !isEmpty(
            Object.entries(appliedFilters).filter(
              ([key]) => key !== 'sortField'
            )
          ) ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoFilteredResults}
              heading={'No Filter Results Found'}
              text={'Adjust the filters to view relevant pricelist.'}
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
              imageUrl={SHARED_PNGS.NoPriceListsImage}
              heading={'No Price List Available'}
              text={
                'You haven’t added any price lists yet. Price lists help manage product-specific rates for different customer groups or channels'
              }
              button={
                priceListPermission ? (
                  <ZoButton
                    onClick={() =>
                      navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST_UPLOAD)
                    }
                    label={'Create Price List'}
                    startIcon={
                      <img src={SHARED_SVGS.IconPlus} width={20} height={20} />
                    }
                    style={{
                      width: 'fit-content',
                      color: '#ffffff',
                      fontSize: '14px',
                    }}
                  />
                ) : null
              }
              textContainerStyles={{
                width: '630px',
              }}
            />
          )
        ) : (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoSearchResultsImage}
            heading={'No Search Results Found'}
            text={
              'We couldn’t find any price list matching your search. Try a different keyword.'
            }
            textContainerStyles={{
              width: '320px',
            }}
          />
        )}
      </div>
    </LinearGradientCard>
  );
};
