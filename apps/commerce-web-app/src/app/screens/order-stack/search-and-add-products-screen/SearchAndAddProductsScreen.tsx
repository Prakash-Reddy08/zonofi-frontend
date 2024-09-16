/* eslint-disable prefer-const */
import {
  ProductVariants,
  dispatch,
  getAppliedFilters,
  getConfigByTableKey,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getSelectedCustomerDetails,
  updateHeaderVisible,
  updatePaginationKey,
  useAppSelector,
  useGetProductsListMutation,
  useGetCfaProductsListMutation,
  useUpdateActiveOrderItemMutation,
  getActivePOOrderLines,
  POLineData,
  useCartSummaryMutation,
  getCartSummary,
  useLazyListCartQuery,
  useGetLoggedInUserType,
  ListInputItemOptions,
  StringInputItemOptions,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  TableSkeleton,
  ThemeContext,
  colors,
  highlight,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from 'react-native-easy-icon';
import { CustomFooter, EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import {
  AppliedSmartFilterView,
  CartButton,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  ProductDetailsDrawer,
  ProductSearchCard,
  ProductsList,
} from '@zonofi/commerce-products-stack';

export const SearchAndAddProductsScreen: React.FC = () => {
  const navigate = useNavigate();

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const cfaView =
    selectedPrincipal.isCfa || useGetLoggedInUserType() === 'sales';

  let [post, productsResponse] = useGetProductsListMutation();
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
  const [productSearchEnter, productSearchEnterResponse] =
    useGetProductsListMutation();

  const [cfaPost, cfaProductsResponse] = useGetCfaProductsListMutation();
  const [cfaProductSearch, cfaProductSearchResponse] =
    useGetCfaProductsListMutation();
  const [cfaproductSearchEnter, cfaProductSearchEnterResponse] =
    useGetCfaProductsListMutation();

  const [listCart] = useLazyListCartQuery();

  const pagination = useAppSelector(getPaginationKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchKey = useAppSelector(getSearchKey);
  const columnConfig = useAppSelector(getConfigByTableKey('customerProducts'));
  const [postCart, cartResponse] = useUpdateActiveOrderItemMutation();

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);
  const [skuCode, setSkuCode] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [productsData, setProductsData] = useState<ProductVariants[]>([]);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const [filterEmpty, setFilterEmpty] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [fetch, response] = useCartSummaryMutation();
  const [toast, setToast] = useState(false);
  const orderLines = useAppSelector(getActivePOOrderLines);
  const cartSummary = useAppSelector(getCartSummary);

  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  useEffect(() => {
    fetch({
      sellerWorkspaceId: principalWorkspaceDetails.sellerId,
      customerId: principalWorkspaceDetails.inviteId || selectedCustomer?.id,
    });
  }, [principalWorkspaceDetails]);

  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    navigate(-1);
  };

  const getData = (filter: {
    inventoryFilter: string;
    stockFilter: string;
    divisionIds: string[];
    statusFilter: string;
    collectionIds: string[];
    cfaIds: string[];
  }) => {
    const checkNewFilters =
      filter?.inventoryFilter === '' && filter?.stockFilter === '';
    if (checkNewFilters) {
      const postFunc = cfaView ? cfaPost : post;
      postFunc({
        workspaceId: selectedPrincipal?.sellerId,
        params: {
          pageNo: pageNo,
          pageSize: pageSize,
          customerId: selectedCustomer?.id || selectedPrincipal?.inviteId,
        },
        body: {
          includeFacets: true,
          includeDivisions: true,
          includeCfas: true,
          skuCode: skuCode,
          sortDirection: sortDirection,
          sortBy: sortBy,
          ...filter,
          ...(cfaView ? { customerId: selectedCustomer?.id } : {}),
        },
        dispatchFilter:
          _.isEmpty(filter?.divisionIds) && _.isEmpty(filter?.cfaIds),
      });
    } else {
      setProductsData([]);
    }
  };

  const getProducts = () => {
    const selectedFilters =
      appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem);
    if (selectedFilters) {
      let temp: any[] = [];
      let selectedDivisions: any[] = [];
      let selectedCFAs: any[] = [];
      let selectedStatus: any;
      let selectedCollections: any;
      let selectedInventories: any[] = [];
      let selectedStocks: any[] = [];
      const findDiv = selectedFilters.find((x) => x[0] === 'Divisions');
      const findStatus = selectedFilters.find((x) => x[0] === 'Status ');
      const findCFA = selectedFilters.find((x) => x[0] === 'CFAs');

      const findCollections = selectedFilters.find((x) => x[0] === 'Category');
      const findInventories = selectedFilters.find(
        (x) => x[0] === 'CFA Inventory'
      );
      const findStocks = selectedFilters.find((x) => x[0] === 'Stock Level');
      selectedDivisions = !_.isUndefined(findDiv) ? findDiv[1] : [];
      selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];
      selectedCollections = !_.isUndefined(findCollections)
        ? findCollections[1]
        : [];
      selectedInventories = !_.isUndefined(findInventories)
        ? findInventories[1]
        : [];
      selectedStocks = !_.isUndefined(findStocks) ? findStocks[1] : [];
      selectedCFAs = !_.isUndefined(findCFA) ? findCFA[1] : [];

      selectedFilters
        .filter(
          (x) =>
            x[0] !== 'Divisions' &&
            'Status ' &&
            'Category' &&
            'CFA Inventory' &&
            'Stock Level'
        )
        ?.map((x) => (temp = [...temp, ...x[1]]));
      const collections = selectedCollections
        ?.filter((x) => x.selected)
        ?.map((x) => x.id);
      const finalCollections = collections?.map((x) => x?.toString());
      const filterResult = {
        statusFilter: selectedStatus
          .filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        inventoryFilter: selectedInventories
          .filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        stockFilter: selectedStocks
          .filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        divisionIds: selectedDivisions
          .filter((x) => x.selected)
          .map((x) => x.id),
        cfaIds: selectedCFAs?.filter((x) => x.selected).map((x) => x.id),
        collectionIds: finalCollections,
      };
      getData(filterResult);
    } else {
      getData({
        inventoryFilter: '',
        stockFilter: '',
        divisionIds: [],
        cfaIds: [],
        statusFilter: '',
        collectionIds: [],
      });
    }
    if (appliedFilters) {
      const skuCode = appliedFilters?.stringInputItem
        ? appliedFilters?.stringInputItem[StringInputItemOptions.skuCode]
        : '';
      setSkuCode(skuCode);
    }
  };

  useEffect(() => {
    getProducts();
  }, [
    selectedPrincipal,
    pageNo,
    appliedFilters,
    pageSize,
    skuCode,
    sortBy,
    sortDirection,
  ]);

  const getProductSearch = (eventType: string) => {
    const params = {
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        pageNo: 1,
        pageSize: pageSize,
        customerId: selectedPrincipal?.inviteId || selectedCustomer?.id,
      },
      body: {
        searchKey: searchKey,
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCFAs: true,
        ...(cfaView ? { customerId: selectedCustomer?.id } : {}),
      },
      dispatchFilter: true,
    };
    if (eventType === 'searchTerm') {
      const productSearchFunc: any = cfaView ? cfaProductSearch : productSearch;
      productSearchFunc(params);
    } else {
      const productSearchEnterFunc: any = cfaView
        ? cfaproductSearchEnter
        : productSearchEnter;
      productSearchEnterFunc(params);
    }
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getProductSearch('keyEnter');
  };

  React.useEffect(() => {
    if (searchKey.length === 0) {
      getProducts();
    } else {
      getProductSearch('searchTerm');
    }
  }, [searchKey]);

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <ProductSearchCard
        name={highlight(item?.productVariants[0]?.name, searchKey)}
        sku={highlight(item?.productVariants[0]?.sku, searchKey)}
        item={item?.productVariants[0]}
        pts={(item?.productVariants[0]?.price / 100 ?? 0)?.toFixed(2)}
        moq={item?.productVariants[0]?.minOrderQty}
        currentStock={item?.productVariants[0]?.stock}
        collections={[
          ...(item?.productVariants[0]?.promotions ?? []),
          ...(item?.productVariants[0]?.collections ?? []),
        ]}
        setSelectedId={setSelectedId}
        selectedId={item?.productVariants[0]?.id}
        setIsOpen={setIsOpen}
        data={item?.productVariants[0]}
        searchAndAdd={true}
      />
    );
  };

  const postAddToCartItems = () => {
    postCart({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      body: {
        customerId: selectedPrincipal?.inviteId || selectedCustomer.id,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        lines: selectedRows.map((row) => ({
          productVariantId: row?.id,
          quantity: row?.minOrderQty,
        })),
      },
    });
  };

  useEffect(() => {
    setResponse(productsResponse);
  }, [productsResponse]);

  useEffect(() => {
    setResponse(cfaProductsResponse);
  }, [cfaProductsResponse]);

  useEffect(() => {
    if (productSearchEnterResponse?.data?.products) {
      setResponse(productSearchEnterResponse);
    }
  }, [productSearchEnterResponse]);

  useEffect(() => {
    if (cfaProductSearchEnterResponse?.data?.products) {
      setResponse(cfaProductSearchEnterResponse);
    }
  }, [cfaProductSearchEnterResponse]);

  const setResponse = (res) => {
    if (res?.data && res?.data?.products) {
      let temp: ProductVariants[] = [];
      res?.data?.products.map((item) => {
        temp = [...temp, ...item.productVariants];
      });
      const productVariantData = temp;
      const stateList = _.isArray(res?.data?.products)
        ? productVariantData
        : [];

      const data = stateList?.map((object) => {
        const productInCart =
          orderLines.find(
            (x: POLineData) =>
              x?.productVariantId === (object?.id || object?.productVariantId)
          )?.quantity || 0;
        return { ...object, id: object.id, productInCart };
      });
      setProductsData(data);
    }
  };

  if (cfaView) {
    productsResponse = cfaProductsResponse;
  }

  useEffect(() => {
    selectedIds.length > 0 ? setToast(true) : setToast(false);
  }, [selectedIds]);

  useEffect(() => {
    if (!cartResponse?.isLoading) {
      setToast(false);
      setSelectedIds([]);
      setSelectedRows([]);
    }
  }, [cartResponse]);

  const onOpenDrawer = (id: number) => {
    setIsOpen(true);
    setSelectedId(id);
  };

  const onCloseDrawer = () => {
    setIsOpen(false);
    setSelectedId(0);
  };

  useEffect(() => {
    listCart({
      workspaceId: principalWorkspaceDetails?.sellerId,
      body: {
        customerId: principalWorkspaceDetails.inviteId || selectedCustomer?.id,
        includeActiveOrders: true,
        includeSummary: true,
      },
    });
  }, []);

  return (
    <div
      style={{
        flex: '1',
        margin: '8px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          borderRadius: '6px',
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          padding: '15px 10px',
          backgroundColor: theme.dropDown.background,
        }}
      >
        <div
          onClick={goBack}
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            fontSize: '22px',
          }}
        >
          <Icon
            type="ionicon"
            name="chevron-back"
            color={theme.text.primary}
            size={22}
            style={{ alignItems: 'center', justifyContent: 'center' }}
          />
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '18px',
              color: theme.text.primary,
            }}
          >
            {[selectedCustomer.name, 'Search & Add Products to Cart']
              .filter(Boolean)
              .join(' / ')}
          </span>
        </div>
        <CartButton
          isHeader={true}
          summary={cartSummary}
          isLoading={response?.isLoading}
        />
      </div>
      <div
        style={{
          borderRadius: '6px',
          overflow: 'hidden',
          flex: 1,
          backgroundColor: 'white',
          display: 'flex',
          flexDirection: 'column',
          zIndex: '1',
        }}
      >
        <CustomHeader
          left={['heading']}
          right={['search', 'filter', 'break', 'pagination']}
          heading={{ text: 'Add Products To Cart', fontSize: 18 }}
          pagination={{
            startRecord: productsResponse?.data?.startRecord ?? 0,
            endRecord: productsResponse?.data?.endRecord ?? 0,
            totalRecords: productsResponse?.data?.total ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(productsResponse?.data?.total / pageSize),
            setPageSize: onSelectPage,
            pageSize: pageSize,
          }}
          filter={{
            stringInputItemOptions: [StringInputItemOptions.skuCode],
            listInputItemOptions: [
              ListInputItemOptions.activeStatus,
              ListInputItemOptions.divisions,
              // ListInputItemOptions.collections,
              ListInputItemOptions.activeStatus,
              ListInputItemOptions.cfaInventory,
              ListInputItemOptions.stockLevel,
              ListInputItemOptions.cfa,
            ],
          }}
          search={{
            searchData: cfaView
              ? cfaProductSearchResponse?.data?.products
              : productSearchResponse?.data?.products,
            handleKeyEnter: handleKeyEnter,
            renderSearchCard: renderSearchCard,
            showSearchCard: showSearchCard,
            isLoading: cfaView
              ? cfaProductSearchResponse?.isLoading
              : productSearchResponse?.isLoading,
          }}
          iconViewColor={theme.table.linearGradient.primary}
        />
        <AppliedSmartFilterView />

        {productsResponse?.isLoading ? (
          <div style={{ height: '100vh', display: 'flex' }}>
            <TableSkeleton columnCount={5} />
          </div>
        ) : productsData?.length > 0 && productsResponse?.data?.total > 0 ? (
          <ProductsList
            data={productsData ?? []}
            onOpenDrawer={onOpenDrawer}
            selectedIds={selectedIds}
            setSelectedIds={setSelectedIds}
            setSortBy={setSortBy}
            sortDirection={sortDirection}
            setSortDirection={setSortDirection}
            columnConfig={columnConfig}
            selectedRows={selectedRows}
            setSelectedRows={setSelectedRows}
          />
        ) : filterEmpty ? (
          <EmptyView
            image={SVGS.NoProducts}
            header={'No products available.'}
            subHeader={
              'Kindly contact your Principal or support team to enable product catalogue.'
            }
          />
        ) : (
          <EmptyView
            image={SVGS.NoProducts}
            header={'No filtered products available.'}
            subHeader={
              'Kindly contact your Principal or support team to enable product catalogue.'
            }
          />
        )}
      </div>

      {toast && (
        <CustomFooter
          left={
            <span
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.bold.fontFamily,
              }}
            >{`${selectedIds.length} Products Selected`}</span>
          }
          right={
            <Button
              variant={'gradient'}
              text={'Add to Cart'}
              onPress={postAddToCartItems}
              gradientColors={Object.values(theme.gradientButton)}
              textStyle={{
                color: colors.white.color,
                fontSize: 16,
                textAlign: 'center',
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
              style={{
                paddingVertical: 10,
                borderRadius: 10,
                paddingHorizontal: 15,
              }}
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
      <ProductDetailsDrawer
        open={isOpen}
        closeDrawer={onCloseDrawer}
        selectedId={selectedId}
      />
    </div>
  );
};
