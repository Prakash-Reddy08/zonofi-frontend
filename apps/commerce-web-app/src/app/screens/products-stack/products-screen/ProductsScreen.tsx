import {
  Button,
  colors,
  LinearGradientCard,
  LoadingSpinner,
  Pagination,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import {
  // ProductDetailsDrawer,
  ProductsDisplayList,
  ProductsHeader,
} from '@zonofi/commerce-products-stack';
import _ from 'lodash';
import {
  addFacetData,
  dispatch,
  Facets,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getAppliedFilters,
  ProductFacet,
  // ProductFacetFilter,
  ProductVariants,
  useAppSelector,
  useGetProductsListMutation,
  getCreateProduct,
  updateCreateProduct,
  ListInputItemOptions,
  StringInputItemOptions,
  getPaginationKey,
  updatePaginationKey,
} from '@zonofi/seller-rtk-store';
import {
  CustomHeader,
  Header,
  EmptyView,
  SVGS,
} from '@zonofi/commerce-design-system';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AppliedSmartFilterView } from '@zonofi/seller-utilities';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  ProductsList,
  ProductDetailsDrawer,
} from '@zonofi/commerce-masters-stack';
import Icon from 'react-native-easy-icon';
interface ProductsScreenProps { }

export const ProductsScreen: React.FC<ProductsScreenProps> = () => {
  const [post, submitResponse] = useGetProductsListMutation();
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
  const [pageNo, setPageNo] = useState(1);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [facets, setFacets] = useState<Facets[]>([]);
  const [isOpen, setIsOpen] = React.useState(false);
  const [editableView, setEditableView] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  // const [checkId, setCheckId] = useState(0);
  const [selectedIds, setSelectedIds] = useState([]);
  const editIcon = selectedPrincipal?.type === 'S';
  const [molecule, setMolecule] = useState([]);
  const createProduct = useAppSelector(getCreateProduct);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchKey = useAppSelector(getSearchKey);
  const [toast, setToast] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const pagination = useAppSelector(getPaginationKey);
  const [pageDetails, setPageSize] = useState(pagination);
  const [searchTerm, setSearchTerm] = useState('');
  const [skuCode, setSkuCode] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [filterEmpty, setFilterEmpty] = useState(false);

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    console.log(pageDetails, 'pageDetails');
  };

  const getData = (filter: {
    // facetValueIds: string[];
    divisionIds: string[];
    statusFilter: string;
    collectionIds: string[];
  }) => {
    editIcon
      ? post({
        workspaceId: selectedPrincipal?.sellerId,
        params: {
          pageNo: pageNo,
          pageSize: pageDetails,
        },
        body: {
          // searchKey: searchKey,
          includeFacets: true,
          includeDivisions: true,
          // includeCFAs: true,
          // includeCollections: true,
          skuCode: skuCode,
          sortDirection: sortDirection,
          sortBy: sortBy,
          // statusFilter: status,
          ...filter,
        },
      })
      : post({
        workspaceId: selectedPrincipal?.sellerId,
        params: {
          pageNo: pageNo,
          pageSize: pageDetails,
          customerWorksapceId: selectedPrincipal?.customerId,
        },
        body: {
          // searchKey: searchKey,
          includeFacets: true,
          includeDivisions: true,
          // includeCFAs: true,
          // includeCollections: true,
          skuCode: skuCode,
          sortDirection: sortDirection,
          sortBy: sortBy,
          // statusFilter: status,
          ...filter,
        },
      });
  };

  useEffect(() => {
    const selectedFilters =
      appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem);
    console.log(selectedFilters, 'selectedFilters');
    if (selectedFilters) {
      let temp: any[] = [];
      let selectedDivisions: any[] = [];
      let selectedStatus: any;
      let selectedCollections: any;
      const findDiv = selectedFilters.find((x) => x[0] === 'Divisions');
      const findStatus = selectedFilters.find((x) => x[0] === 'Active_Status');
      const findCollections = selectedFilters.find((x) => x[0] === 'Category');
      selectedDivisions = !_.isUndefined(findDiv) ? findDiv[1] : [];
      selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];
      selectedCollections = !_.isUndefined(findCollections)
        ? findCollections[1]
        : [];

      selectedFilters
        .filter((x) => x[0] !== 'Divisions' && 'Active_Status' && 'Category')
        ?.map((x) => (temp = [...temp, ...x[1]]));
      const tempArr = temp?.map((x) => {
        if (x?.selected) {
          // return { facetId: x?.parentId, facetValueId: [x?.id] };
          return x?.id;
        } else {
          return null;
        }
      });
      let finalArray = tempArr.filter(
        (x) => x !== 'ACTIVE' && x !== 'INACTIVE'
      );

      let collections = selectedCollections
        ?.filter((x) => x.selected)
        ?.map((x) => x.id);
      let finalCollections = collections?.map((x) => x?.toString());
      // let facetFilter = finalArray?.filter((x) => !collections?.includes(x));
      // console.log(facetFilter, 'facetFilter');
      const filterResult = {
        statusFilter: selectedStatus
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
          divisionIds: [],
          statusFilter: '',
          collectionIds: [],
        });
      }
    }
    if (appliedFilters) {
      const skuCode = appliedFilters?.stringInputItem
        ? appliedFilters?.stringInputItem[StringInputItemOptions.skuCode]
        : '';
      setSkuCode(skuCode);
    }
  }, [
    selectedPrincipal,
    pageNo,
    appliedFilters,
    editableView,
    // searchKey,
    pageDetails,
    skuCode,
    sortBy,
    sortDirection,
  ]);

  useEffect(() => {
    editIcon
      ? productSearch({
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
      })
      : productSearch({
        workspaceId: selectedPrincipal?.sellerId,
        params: {
          pageNo: pageNo,
          pageSize: pageDetails,
          customerWorksapceId: selectedPrincipal?.customerId,
        },
        body: {
          searchKey: searchTerm,
          includeFacets: true,
          includeDivisions: true,
          includeCollections: true,
          includeCFAs: true,
        },
      });
  }, [searchTerm]);

  useEffect(() => {
    setPageNo(1);
  }, [searchKey, appliedFilters, pageDetails]);

  useEffect(() => {
    if (submitResponse?.data && submitResponse?.data?.products) {
      let temp: ProductVariants[] = [];
      submitResponse?.data?.products.map((item) => {
        temp = [...temp, ...item.productVariants];
      });
      const productVariantData = temp;
      const stateList = _.isArray(submitResponse?.data?.products)
        ? productVariantData
        : [];

      const data = stateList?.map((object) => {
        return { ...object, id: object.id };
      });
      const resp = data?.map((item) => {
        const facet1 = item?.facets.find((x) => x.id === facets[0]?.id);
        return !_.isUndefined(facet1)
          ? {
            ...item,
            facet1: facet1.values
              .map((x: { facetValue: any }) => {
                return x.facetValue;
              })
              .join(', '),
          }
          : { ...item, facet1: '-' };
      });
      const molecule = resp?.map((item) => {
        const facet2 = item?.facets.find((x) => x.id === facets[1]?.id);
        return !_.isUndefined(facet2)
          ? {
            ...item,
            facet2: facet2.values
              .map((x: { facetValue: any }) => {
                return x.facetValue;
              })
              .join(','),
          }
          : { ...item, facet2: '-' };
      });
      setMolecule(molecule);
    }
  }, [submitResponse, facets]);
  useEffect(() => {
    if (submitResponse?.data && submitResponse?.data?.facets) {
      setFacets(submitResponse?.data?.facets);
      dispatch(addFacetData(submitResponse?.data?.facets));
    }
  }, [submitResponse]);

  // useEffect(() => {
  //   checkId !== 0 && setSelectedIds([...selectedIds, checkId]);
  // }, [checkId]);

  useEffect(() => {
    if (createProduct) {
      setIsOpen(true);
      setEditableView(true);
      setSelectedId(0);
    }
  }, [createProduct]);

  useEffect(() => {
    selectedIds.length > 0 ? setToast(true) : setToast(false);
  }, [selectedIds]);

  useEffect(() => {
    if (submitResponse?.data?.total !== 0) {
      console.log("filter empty", submitResponse?.data?.total !== 0)
      setFilterEmpty(false);
    } else {
      setFilterEmpty(true);
      console.log("filter empty...", submitResponse?.data?.total !== 0)
    }
  }, [submitResponse, appliedFilters]);
  console.log("appliedFilters", appliedFilters)
  return (
    <>
      <LinearGradient
        colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
        style={{
          flex: 1,
          marginTop: 20,
          // paddingBottom: '2%',
        }}
      >
        {/* <View
          style={{
            flexDirection: 'row',
            // zIndex: 9999,
            // height: '4%',
            // backgroundColor: 'red',
            marginTop: hp(2),
            marginBottom: hp(1),
            alignItems: 'center',
            marginHorizontal: 10,
            justifyContent: 'space-between',
          }}
        >
          <Text
            style={{
              fontFamily: theme.fontConfig.bold.fontFamily,
              fontSize: 24,
              color: theme.text.primary,
            }}
          >
            Customers
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <SmartFilter
              listInputItemOptions={[ListInputItemOptions.products]}
              salesPage={true}
            />
            <Pagination
              startRecord={submitResponse?.data?.startRecord ?? 0}
              endRecord={submitResponse?.data?.endRecord ?? 0}
              totalRecords={submitResponse?.data?.total ?? 0}
              setPageNo={setPageNo}
              pageNo={pageNo}
              lastPage={Math.ceil(submitResponse?.data?.total / pageSize)}
              enable={true}
            />
          </View>
        </View> */}

        {/* <View
          style={{
            marginTop: editIcon ? hp(1) : hp(0),
            width: '99%',
            zIndex: 99999,
            marginHorizontal: 10,
            marginBottom: 0,
            backgroundColor: 'white',
          }}
        >
          <CustomHeader
            heading={'Products'}
            includeFilter={submitResponse?.data?.total > 0}
            includePagination={submitResponse?.data?.total > 0}
            includeSearch={submitResponse?.data?.total > 0}
            startRecord={submitResponse?.data?.startRecord ?? 0}
            endRecord={submitResponse?.data?.endRecord ?? 0}
            totalRecords={submitResponse?.data?.total ?? 0}
            setPageNo={setPageNo}
            pageNo={pageNo}
            lastPage={Math.ceil(submitResponse?.data?.total / pageDetails)}
            stringInputItemOptions={[StringInputItemOptions.skuCode]}
            listInputItemOptions={[
              // ListInputItemOptions.products,
              ListInputItemOptions.activeStatus,
              ListInputItemOptions.divisions,
              ListInputItemOptions.collections,
            ]}
            onSelect={onSelectPage}
            data={productSearchResponse?.data?.products}
            searchText={searchTerm}
            setSearchText={setSearchTerm}
            setSelectedId={setSelectedId}
            sales={editIcon}
            setIsOpen={setIsOpen}
          />
        </View> */}
        {/* <AppliedSmartFilterView /> */}
        <>
          <LinearGradientCard
            cardStyle={{
              width: '99%',
              height: editIcon ? '96%' : '97%',
              // borderBottomLeftRadius: 4,
              // borderBottomRightRadius: 4,
              borderRadius: 4,
              marginHorizontal: 10,
              // marginTop: appliedFilters ? 0 : 10,
              position: 'relative',
              zIndex: 0,
              // marginTop: editIcon ? hp(2) : hp(1),
              marginTop: editIcon ? 5 : 5,
            }}
          >
            {/* <View
              style={{
                zIndex: 99999,
              }}
            > */}
            <CustomHeader
              heading={'Products'}
              includeFilter={true}
              includePagination={true}
              includeSearch={true}
              startRecord={submitResponse?.data?.startRecord ?? 0}
              endRecord={submitResponse?.data?.endRecord ?? 0}
              totalRecords={submitResponse?.data?.total ?? 0}
              setPageNo={setPageNo}
              pageNo={pageNo}
              lastPage={Math.ceil(submitResponse?.data?.total / pageDetails)}
              stringInputItemOptions={[StringInputItemOptions.skuCode]}
              listInputItemOptions={[
                // ListInputItemOptions.products,
                ListInputItemOptions.activeStatus,
                ListInputItemOptions.divisions,
                ListInputItemOptions.collections,
                ListInputItemOptions.activeStatus,
              ]}
              onSelect={onSelectPage}
              data={productSearchResponse?.data?.products}
              searchText={searchTerm}
              setSearchText={setSearchTerm}
              setSelectedId={setSelectedId}
              sales={editIcon}
              setIsOpen={setIsOpen}
              pageDetails={pageDetails}
            />
            {/* </View> */}
            <AppliedSmartFilterView />
            {submitResponse?.isLoading ? (
              <View style={{ height: '100vh' }}>
                <View
                  style={{
                    borderWidth: 1,
                    borderColor: theme.table.highlight,
                    backgroundColor: theme.table.highlight,
                    marginHorizontal: 10,
                    // marginLeft: 10,
                    // marginRight: 10,
                  }}
                ></View>
                <LoadingSpinner size={'large'} />
              </View>
            ) : (
              <>
                {/* {editIcon ? (
              <ProductsHeader
                startRecord={submitResponse?.data?.startRecord ?? 0}
                endRecord={submitResponse?.data?.endRecord ?? 0}
                totalRecords={submitResponse?.data?.total ?? 0}
                setPageNo={setPageNo}
                pageNo={pageNo}
                lastPage={Math.ceil(submitResponse?.data?.total / pageSize)}
                totalActive={submitResponse?.data?.totalActive ?? 0}
                totalInactive={submitResponse?.data?.totalInactive ?? 0}
                totalUnderPromotions={
                  submitResponse?.data?.totalUnderPromotions ?? 0
                }
              />
            ) : (
              <View style={{ margin: 10 }}>
                <Header
                  title={'Products View'}
                  allowSearch={false}
                  totalRecords={submitResponse.data?.total ?? 0}
                  pageNo={pageNo}
                  setPageNo={setPageNo}
                  startRecord={submitResponse?.data?.startRecord ?? 0}
                  endRecord={submitResponse?.data?.endRecord ?? 0}
                  lastPage={Math.ceil(submitResponse?.data?.total / pageSize)}
                  allowDateFilter={false}
                  allowFilter={false}
                />
              </View>
            )} */}

                <View
                  style={{
                    height: selectedPrincipal?.type === 'S' ? '90%' : '85%',
                    zIndex: -1,
                  }}
                >
                  {/* <ProductsDisplayList
                  facets={facets}
                  data={molecule ?? []}
                  setEditableView={setEditableView}
                  setIsOpen={setIsOpen}
                  setSelectedId={setSelectedId}
                /> */}
                  {submitResponse?.data?.total > 0 ? (
                    <ProductsList
                      facets={facets}
                      data={molecule ?? []}
                      setIsOpen={setIsOpen}
                      setSelectedId={setSelectedId}
                      selectedIds={selectedIds}
                      setSelectedIds={setSelectedIds}
                      // setCheckId={setCheckId}
                      setSortBy={setSortBy}
                      sortDirection={sortDirection}
                      setSortDirection={setSortDirection}
                      filterApply={Object.keys(appliedFilters)?.length > 0}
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
              </>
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
                {/* <View style={styles.button}> */}
                <Button
                  variant={'gradient'}
                  text={'Add to Cart'}
                  onPress={() => { }}
                  gradientColors={Object.values(theme.gradientButton)}
                  textStyle={[
                    styles.buttonText,
                    { fontFamily: theme.fontConfig.semiBold.fontFamily },
                  ]}
                  style={{
                    paddingVertical: 10,
                    borderRadius: 10,
                    paddingHorizontal: 15,
                  }}
                  Icon={
                    <Icon
                      type={'font-awesome'}
                      name={'arrow-circle-right'}
                      color={'white'}
                      size={16}
                      style={{ marginLeft: 8, marginTop: 3 }}
                    />
                  }
                />
              </View>
            )}
          </LinearGradientCard>
        </>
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
          createProduct={createProduct}
        />
      </LinearGradient>
    </>
  );
};

const styles = StyleSheet.create({
  buttonText: {
    // ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: { paddingHorizontal: '2%', paddingVertical: '1%' },
});
