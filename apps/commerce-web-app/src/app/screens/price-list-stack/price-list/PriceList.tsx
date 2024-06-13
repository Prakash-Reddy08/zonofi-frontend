import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import '../price-list.scss';
import {
  ListInputItemOptions,
  dispatch,
  getAppliedFilters,
  getConfigByTableKey,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getSelectedFilterIds,
  updateColumnToggleState,
  updatePaginationKey,
  useAppSelector,
  useLazyPriceListFiltersQuery,
  usePriceListMutation,
} from '@zonofi/seller-rtk-store';
import {
  CFA_COMMERCE_APP_ROUTES,
  LinearGradientCard,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import Icon from 'react-native-easy-icon';
import { PriceListTable } from '@zonofi/commerce-price-list-stack';
import { useNavigate } from 'react-router-dom';

export const PriceList: React.FC = () => {
  const currentTheme = useContext(ThemeContext); // theme context
  const { theme } = currentTheme;
  const navigate = useNavigate(); // navigation
  const [showSearchCard, setShowSearchCard] = useState(true);

  const [columnOptions, setColumnOption] = useState([
    { name: 'Customer', key: 'customer', isVisible: false },
    { name: 'Cfa', key: 'cfa', isVisible: false },
  ]);

  // price list config
  const columnConfig = useAppSelector(getConfigByTableKey('priceListConfig'));

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [pirceListFilterReq] = useLazyPriceListFiltersQuery();
  const [priceListReq, PriceListResonse] = usePriceListMutation();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const searchKey = useAppSelector(getSearchKey);
  const pagination = useAppSelector(getPaginationKey);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  useEffect(() => {
    priceListReq({
      priceListRequest: {
        sellerWorkspaceId: selectedPrincipal.sellerId,
        workspaceId: selectedPrincipal.sellerId,
        searchKey: searchKey,
        cfaIds: getSelectedIds(ListInputItemOptions.cfa),
        criteria: getSelectedIds(ListInputItemOptions.criteria),
        customerIds: getSelectedIds(ListInputItemOptions.customers),
      },
    });
  }, [priceListReq, selectedPrincipal.sellerId, appliedFilters, searchKey]);

  useEffect(() => {
    pirceListFilterReq({
      priceListFilterReq: {
        sellerWorkspaceId: selectedPrincipal.sellerId,
        workspaceId: selectedPrincipal.sellerId,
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
      <div style={{ position: 'relative' }}>
        <div
          className="dropDownBox"
          onClick={() => navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST_UPLOAD)}
        >
          <div className="dropDownList">
            <Icon
              type={'entypo'}
              name={'circle-with-plus'}
              size={14}
              style={{ marginTop: 2 }}
              color="#33A7E8"
            />
            <span
              style={{
                fontSize: '16px',
                lineHeight: '16px',
                ...theme.fontConfig.medium,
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
            startRecord: PriceListResonse?.data?.startRecord ?? 0,
            endRecord: PriceListResonse?.data?.endRecord ?? 0,
            totalRecords: PriceListResonse.data?.totalRecords ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              PriceListResonse?.data?.totalRecords / pageSize
            ),
            setPageSize: onSelectPage,
            pageSize: pageSize,
          }}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.cfa,
              ListInputItemOptions.customers,
              ListInputItemOptions.criteria,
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
            handleKeyEnter: () => {},
            // renderSearchCard: renderSearchCard,
            // searchData: SearchResponse?.data?.cfas,
            placeholderText: 'Search by Name, Code',
            showSearchCard: showSearchCard,
            // isLoading: {false},
          }}
          extraJSXElements={[<CreatePriceList />]}
        />
      </div>
      <AppliedSmartFilterView />
      <PriceListTable
        priceListData={PriceListResonse?.data?.Pricing}
        columnConFig={columnConfig}
      />
    </LinearGradientCard>
  );
};
