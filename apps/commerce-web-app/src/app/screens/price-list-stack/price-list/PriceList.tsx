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
  addEditPriceListDetails,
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
  LinearGradientCard,
  PricingStrategy,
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
  const priceListPermission = useGetIsUserPermitted(['price_list_write'])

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
    if (searchKey.length === 0) {
      priceListReq({
        priceListRequest: {
          sellerWorkspaceId: selectedPrincipal,
          workspaceId: selectedPrincipal,
          pageNo: pageNo,
          pageSize: pageSize,
          cfaIds: getSelectedIds(ListInputItemOptions.cfa),
          criteria: getSelectedIds(ListInputItemOptions.criteria),
          customerIds: getSelectedIds(ListInputItemOptions.customers),
          status: getSelectedIds(ListInputItemOptions.priceListStatus)[0]
        },
      });
    }
  }, [selectedPrincipal, appliedFilters, searchKey, pageNo, pageSize]);

  useEffect(() => {
    if (
      getSelectedIds(ListInputItemOptions.cfa).length !== 0 ||
      getSelectedIds(ListInputItemOptions.criteria).length !== 0 ||
      getSelectedIds(ListInputItemOptions.customers).length !== 0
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
    if (searchKey.length >= 3) {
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
    if (!searchKey.length && priceListResonse.isSuccess) {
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

    dispatch(
      addEditPriceListDetails({
        priceList: [],
        getPriceListProducts: [],
      })
    );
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
              style={{marginTop:'2px'}}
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
          extraJSXElements={ priceListPermission? [<CreatePriceList />] : null}
        />
      </div>
      {showWarning && (
        <div className="highlight-con">
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <img
              alt="warning"
              src={SHARED_SVGS.Warning}
              width="15px"
              height="15px"
            />
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '14px',
                color: '#664400',
              }}
            >
              The activated `{getConfigName()}` pricing fails to completely
              satisfy the defined configuration criteria.
            </span>
          </div>
          <div onClick={() => setShowWarning(false)}>
            <Icon type={'antdesign'} name={'close'} color="#664400" size={15} />
          </div>
        </div>
      )}
      <AppliedSmartFilterView />
      <div style={{ zIndex: -1, flex: 1, overflow: 'auto' }}>
        {!searchKey && priceListResonse.isLoading ? (
          <div style={{ height: '100vh', display: 'flex' }}>
            <TableSkeleton columnCount={5} />
          </div>
        ) : (
          <PriceListTable
            priceListApiCall={priceListApiCall}
            configName={getConfigName()}
            priceListData={tableData}
            columnConFig={columnConfig}
          />
        )}
      </div>
    </LinearGradientCard>
  );
};
