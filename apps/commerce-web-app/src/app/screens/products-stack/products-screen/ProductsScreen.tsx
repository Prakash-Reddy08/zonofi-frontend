import {
  Button,
  colors,
  highlight,
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import _ from 'lodash';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getAppliedFilters,
  ProductVariants,
  useAppSelector,
  useGetProductsListMutation,
  updateCreateProduct,
  ListInputItemOptions,
  StringInputItemOptions,
  getPaginationKey,
  updatePaginationKey,
  getFiltersActive,
  useUpdateActiveOrderItemMutation,
  updateHeaderVisible,
  getHeaderVisibleState,
  getConfigByTableKey,
  ColumnKey,
} from '@zonofi/seller-rtk-store';
import { CustomHeader, EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { View, Text, StyleSheet, ActivityIndicator, Pressable } from 'react-native';
import { AppliedSmartFilterView } from '@zonofi/seller-utilities';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  ProductsList,
  ProductDetailsDrawer,
  ProductSearchCard,
} from '@zonofi/commerce-masters-stack';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import { ROUTES } from '../../../navigation';
import { useNavigate } from 'react-router-dom';

interface ProductsScreenProps { }

export const ProductsScreen: React.FC<ProductsScreenProps> = () => {
  const [post, submitResponse] = useGetProductsListMutation();
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
  const [productSearchEnter, productSearchEnterResponse] = useGetProductsListMutation();
  const [pageNo, setPageNo] = useState(1);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [isOpen, setIsOpen] = React.useState(false);
  const [editableView, setEditableView] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedRows, setSelectedRows] = useState([])
  const editIcon = selectedPrincipal?.type === 'S';
  const [molecule, setMolecule] = useState<ProductVariants[]>([]);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchKey = useAppSelector(getSearchKey);
  const [toast, setToast] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const pagination = useAppSelector(getPaginationKey);
  const [pageDetails, setPageSize] = useState(pagination);
  const [searchTerm, setSearchTerm] = useState('');
  const [skuCode, setSkuCode] = useState('');
  const [compositionKey, setCompositionKey] = useState('')
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [filterEmpty, setFilterEmpty] = useState(false);
  const isFiltersActive = useAppSelector(getFiltersActive);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [postCart, cartResponse] = useUpdateActiveOrderItemMutation()
  const headerVisible = useAppSelector(getHeaderVisibleState)
  const navigate = useNavigate();
  const textStyle = {
    fontSize: 18,
    color: theme.text.primary,
  };

  const columnConfig = useAppSelector(getConfigByTableKey('products'));
  const updateIsAdditional = (key: ColumnKey, value: boolean) => {
    console.log(123);
  };

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
  };

  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    navigate(ROUTES.PRINCIPAL_ORDER_LIST);
  };

  const postAddToCartItems = () => {
    postCart({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      body: {
        customerId: selectedPrincipal?.inviteId,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        lines: selectedRows.map((row) => ({
          productVariantId: row?.id,
          quantity: row?.minOrderQty
        })),
      },
    });
  }

  const getData = (filter: {
    // facetValueIds: string[];
    inventoryFilter: string;
    stockFilter: string;
    divisionIds: string[];
    statusFilter: string;
    collectionIds: string[];
  }) => {
    const checkNewFilters =
      filter?.inventoryFilter === '' && filter?.stockFilter === '';
    if (checkNewFilters) {
      editIcon
        ? post({
          workspaceId: selectedPrincipal?.sellerId,
          params: {
            pageNo: pageNo,
            pageSize: pageDetails,
          },
          body: {
            includeFacets: true,
            includeDivisions: true,
            skuCode: skuCode,
            sortDirection: sortDirection,
            sortBy: sortBy,
            ...filter,
          },
        })
        : post({
          workspaceId: selectedPrincipal?.sellerId,
          params: {
            pageNo: pageNo,
            pageSize: pageDetails,
            customerWorkspaceId: selectedPrincipal?.customerId,
          },
          body: {
            includeFacets: true,
            includeDivisions: true,
            skuCode: skuCode,
            sortDirection: sortDirection,
            sortBy: sortBy,
            ...filter,
          },
        });
    } else {
      setMolecule([]);
    }
  };

  const getProducts = () => {
    const selectedFilters =
      appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem);
    if (selectedFilters) {
      let temp: any[] = [];
      let selectedDivisions: any[] = [];
      let selectedStatus: any;
      let selectedCollections: any;
      let selectedInventories: any[] = [];
      let selectedStocks: any[] = [];
      const findDiv = selectedFilters.find((x) => x[0] === 'Divisions');
      const findStatus = selectedFilters.find((x) => x[0] === 'Status ');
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
      const tempArr = temp?.map((x) => {
        if (x?.selected) {
          // return { facetId: x?.parentId, facetValueId: [x?.id] };
          return x?.id;
        } else {
          return null;
        }
      });

      const collections = selectedCollections
        ?.filter((x) => x.selected)
        ?.map((x) => x.id);
      const finalCollections = collections?.map((x) => x?.toString());
      // let facetFilter = finalArray?.filter((x) => !collections?.includes(x));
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
        // facetValueIds: facetFilter?.filter((x) => !_.isNull(x)),
        divisionIds: selectedDivisions
          .filter((x) => x.selected)
          .map((x) => x.id),
        collectionIds: finalCollections,
      };
      if (!editableView) {
        getData(filterResult);
      }
    } else {
      if (!editableView) {
        getData({
          // facetValueIds: [],
          inventoryFilter: '',
          stockFilter: '',
          divisionIds: [],
          statusFilter: '',
          collectionIds: [],
        });
      }
    }
    if (appliedFilters) {
      const composition = appliedFilters?.stringInputItem
        ? appliedFilters?.stringInputItem[StringInputItemOptions.composition]
        : '';
      setCompositionKey(composition)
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
    editableView,
    pageDetails,
    skuCode,
    sortBy,
    sortDirection,
  ]);

  const getProductSearch = (evenType: string) => {
    const params = {
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        pageNo: 1,
        pageSize: pageDetails,
        customerWorkspaceId: selectedPrincipal?.customerId,
      },
      body: {
        searchKey: searchTerm,
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCFAs: true,
      },
      dispatchDivisionFilter: true,
    }
    if (evenType === 'searchTerm') {
      productSearch(params);
    } else {
      productSearchEnter(params)
    }
   
  };


  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getProductSearch('keyEnter');
  };

  React.useEffect(() => {
    if (searchTerm.length === 0) {
      getProducts();
    }
  }, [searchTerm]);

  useEffect(() => {
    setShowSearchCard(true);
    editIcon
      ? searchKey
        ? getProductSearch('searchTerm')
        : productSearch({
          workspaceId: selectedPrincipal?.sellerId,
          params: {
            pageNo: pageNo,
            pageSize: pageDetails,
          },
          body: {
            searchKey: searchTerm,
            includeFacets: true,
            includeDivisions: true,
            includeCollections: true,
            includeCFAs: true,
          },
          dispatchDivisionFilter: true,
        })
      : productSearch({
        workspaceId: selectedPrincipal?.sellerId,
        params: {
          pageNo: pageNo,
          pageSize: pageDetails,
          customerWorkspaceId: selectedPrincipal?.customerId,
        },
        body: {
          searchKey: searchTerm,
          includeFacets: true,
          includeDivisions: true,
          includeCollections: true,
          includeCFAs: true,
        },
        dispatchDivisionFilter: true,
      });
  }, [searchTerm]);

  useEffect(() => {
    setPageNo(1);
  }, [searchKey, appliedFilters, pageDetails]);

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
        return { ...object, id: object.id };
      });
      setMolecule(data);
    }
  };

  useEffect(() => {
    setResponse(submitResponse);
  }, [submitResponse]);

  useEffect(() => {
    if (productSearchEnterResponse?.data?.products) {
      setResponse(productSearchEnterResponse);
    }
  }, [productSearchEnterResponse]);

  useEffect(() => {
    selectedIds.length > 0 ? setToast(true) : setToast(false);
  }, [selectedIds]);

  useEffect(() => {
    if (submitResponse?.data?.total !== 0) {
      setFilterEmpty(false);
    } else {
      setFilterEmpty(true);
    }
  }, [submitResponse, appliedFilters]);

  useEffect(() => {
    if (!cartResponse?.isLoading) {
      setToast(false)
    }
  }, [cartResponse])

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
      />
    );
  };

  const AddSearchProductsHeader = () => {
    return (
      <View
        style={[
          styles.headerContainer,
          {
            backgroundColor: theme.dropDown.background,
          },
        ]}
      >
        <Pressable onPress={goBack} style={styles.headerNavigation}>
          <Icon
            type="ionicon"
            name="chevron-back"
            color={textStyle.color}
            size={28}
            style={styles.backIconStyle}
          />
          <Text
            style={{
              color: textStyle.color,
              fontSize: textStyle.fontSize,
              fontFamily: theme.fontConfig.light.fontFamily,
            }}
          >
            Create Order / Search & Add Products to Cart
          </Text>
        </Pressable>
      </View>
    )
  }

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
        padding: 8,
        paddingTop: 0,
        overflow: 'hidden',
      }}
    >
      {!headerVisible &&
        <AddSearchProductsHeader />
      }
      <LinearGradientCard
        colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
        cardStyle={{
          borderRadius: 4,
          overflow: 'hidden',
          height: '100%',
        }}
      >
        <View style={{ paddingVertical: 10 }}>
          <CustomHeader
            heading={!headerVisible ? 'Add Products To Cart' : 'Products'}
            includeFilter={true}
            includePagination={true}
            includeSearch={true}
            startRecord={submitResponse?.data?.startRecord ?? 0}
            endRecord={submitResponse?.data?.endRecord ?? 0}
            totalRecords={submitResponse?.data?.total ?? 0}
            setPageNo={setPageNo}
            pageNo={pageNo}
            lastPage={Math.ceil(submitResponse?.data?.total / pageDetails)}
            stringInputItemOptions={[
              StringInputItemOptions.skuCode,
              StringInputItemOptions.composition,
            ]}
            listInputItemOptions={[
              ListInputItemOptions.activeStatus,
              ListInputItemOptions.divisions,
              ListInputItemOptions.collections,
              ListInputItemOptions.activeStatus,
              ListInputItemOptions.cfaInventory,
              ListInputItemOptions.stockLevel,
            ]}
            onSelect={onSelectPage}
            data={productSearchResponse?.data?.products}
            searchText={searchTerm}
            setSearchText={setSearchTerm}
            setSelectedId={setSelectedId}
            sales={editIcon}
            setIsOpen={setIsOpen}
            pageDetails={pageDetails}
            handleKeyEnter={handleKeyEnter}
            renderSearchCard={showSearchCard && renderSearchCard}
            isShowSearchCard={true}
          />
          <AppliedSmartFilterView />
        </View>
        {submitResponse?.isLoading ? (
          <View style={{ height: '100vh' }}>
            <View
              style={{
                borderWidth: 1,
                borderColor: theme.table.highlight,
                backgroundColor: theme.table.highlight,
                marginHorizontal: 10,
              }}
            ></View>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <View
            style={{
              height: '92%',
              zIndex: -1,
            }}
          >
            {molecule?.length > 0 && submitResponse?.data?.total > 0 ? (
              <ProductsList
                data={molecule ?? []}
                setIsOpen={setIsOpen}
                setSelectedId={setSelectedId}
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setSortBy={setSortBy}
                sortDirection={sortDirection}
                setSortDirection={setSortDirection}
                filterApply={Object.keys(appliedFilters)?.length > 0}
                columnConfig={columnConfig}
                setColumnConfig={updateIsAdditional}
              />
            ) : (
              <>
                {filterEmpty ? (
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
              </>
            )}
          </View>
        )}
        {toast && (
          <View
            style={{
              zIndex: 9999,
              width: wp(91),
              height: hp(7),
              borderRadius: 6,
              backgroundColor: theme.feed.background,
              marginHorizontal: wp(1),
              justifyContent: 'space-between',
              paddingHorizontal: wp(0.5),
              position: 'absolute',
              bottom: 20,
              flexDirection: 'row',
              alignItems: 'center',
              borderColor: '#2B355F1A',
              borderWidth: 1,
              shadowColor: '#000000',
              shadowOffset: {
                width: 0,
                height: -2,
              },
              shadowOpacity: 0.2,
              shadowRadius: 2,
              elevation: 2,
            }}
          >
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.bold.fontFamily,
              }}
            >{`${selectedIds.length} Products Selected`}</Text>
            <View
              style={{
                display: 'flex',
                alignItems: 'center',
                flexDirection: 'row',
              }}
            >
              <Button
                variant={'gradient'}
                text={'Add to Cart'}
                onPress={() => { postAddToCartItems() }}
                gradientColors={Object.values(theme.gradientButton)}
                textStyle={[
                  styles.buttonText,
                  { fontFamily: theme.fontConfig.semiBold.fontFamily },
                ]}
                style={{
                  paddingVertical: 10,
                  borderRadius: 10,
                  paddingHorizontal: 15,
                  marginHorizontal: 5,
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
              />
              {cartResponse?.isLoading &&
                <ActivityIndicator color={theme?.text.primary} size={16} />
              }
            </View>
          </View>
        )}
      </LinearGradientCard>
      <ProductDetailsDrawer
        open={isOpen}
        closeDrawer={() => {
          setIsOpen(false);
          setSelectedId(0);
          setEditableView(false);
          dispatch(updateCreateProduct(false));
        }}
        selectedId={selectedId}
        enableIcon={editIcon}
        editableView={editableView}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  headerContainer: {
    marginVertical: 10,
    paddingVertical: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 22,
  },
  button: { paddingHorizontal: '2%', paddingVertical: '1%' },
});
