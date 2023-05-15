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
} from '@zonofi/seller-rtk-store';
import { CustomHeader, Header } from '@zonofi/commerce-design-system';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SmartFilter } from '@zonofi/seller-components';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  ProductsList,
  ProductDetailsDrawer,
} from '@zonofi/commerce-masters-stack';
interface ProductsScreenProps {}

export const ProductsScreen: React.FC<ProductsScreenProps> = () => {
  const [post, submitResponse] = useGetProductsListMutation();
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
  const [pageNo, setPageNo] = useState(1);
  // const pageSize = 20;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [facets, setFacets] = useState<Facets[]>([]);
  const [isOpen, setIsOpen] = React.useState(false);
  const [editableView, setEditableView] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const [checkId, setCheckId] = useState(0);
  const [selectedIds, setSelectedIds] = useState([]);
  const editIcon = selectedPrincipal?.type === 'S';
  const [molecule, setMolecule] = useState([]);
  const createProduct = useAppSelector(getCreateProduct);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchKey = useAppSelector(getSearchKey);
  const [toast, setToast] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [pageDetails, setPageSize] = useState(20);
  const [searchTerm, setSearchTerm] = useState('');

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
  };

  console.log(pageDetails, 'pageSize');
  const getData = (filter: {
    facetValueIds: string[];
    divisionIds: string[];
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
            ...filter,
          },
        });
  };

  useEffect(() => {
    const selectedFilters =
      appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem);
    if (selectedFilters) {
      let temp: any[] = [];
      let selectedDivisions: any[] = [];
      const findDiv = selectedFilters.find((x) => x[0] === 'Product Divisions');
      selectedDivisions = !_.isUndefined(findDiv) ? findDiv[1] : [];
      selectedFilters
        .filter((x) => x[0] !== 'Product Divisions')
        ?.map((x) => (temp = [...temp, ...x[1]]));
      const tempArr = temp?.map((x) => {
        if (x?.selected) {
          // return { facetId: x?.parentId, facetValueId: [x?.id] };
          return x?.id;
        } else {
          return null;
        }
      });

      const filterResult = {
        facetValueIds: tempArr?.filter((x) => !_.isNull(x)),
        divisionIds: selectedDivisions
          .filter((x) => x.selected)
          .map((x) => x.id),
      };
      if (!editableView) {
        getData(filterResult);
      }
    } else {
      if (!editableView) {
        getData({ facetValueIds: [], divisionIds: [] });
      }
    }
  }, [
    selectedPrincipal,
    pageNo,
    appliedFilters,
    editableView,
    // searchKey,
    pageDetails,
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
          },
        });
  }, [searchTerm]);

  useEffect(() => {
    setPageNo(1);
  }, [searchKey, appliedFilters]);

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

  useEffect(() => {
    checkId !== 0 && setSelectedIds([...selectedIds, checkId]);
  }, [checkId]);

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
  return (
    <>
      <LinearGradient
        colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
        style={{
          flex: 1,
          paddingBottom: '3.8%',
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
        <View style={{ marginTop: editIcon ? hp(1) : hp(0), zIndex: 99999 }}>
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
            listInputItemOptions={[ListInputItemOptions.products]}
            onSelect={onSelectPage}
            data={productSearchResponse?.data?.products}
            searchText={searchTerm}
            setSearchText={setSearchTerm}
            // left={
            //   <View>
            //     <Text>{productSearchResponse?.data?.products}</Text>
            //   </View>
            // }
            // right={
            //   <View>
            //     <Text>View Details</Text>
            //   </View>
            // }
          />
        </View>
        <LinearGradientCard
          cardStyle={{
            width: '99%',
            height: editIcon ? '96%' : '97%',
            borderRadius: 10,
            marginHorizontal: 10,
            marginTop: 10,
            position: 'relative',
            zIndex: 0,
          }}
        >
          {submitResponse?.isLoading ? (
            <View style={{ height: '100vh' }}>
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
                  height: selectedPrincipal?.type === 'S' ? '90%' : '94%',
                  zIndex: 0,
                }}
              >
                {/* <ProductsDisplayList
                  facets={facets}
                  data={molecule ?? []}
                  setEditableView={setEditableView}
                  setIsOpen={setIsOpen}
                  setSelectedId={setSelectedId}
                /> */}
                <ProductsList
                  facets={facets}
                  data={molecule ?? []}
                  setEditableView={setEditableView}
                  setIsOpen={setIsOpen}
                  setSelectedId={setSelectedId}
                  selectedIds={selectedIds}
                  setSelectedIds={setSelectedIds}
                  setCheckId={setCheckId}
                />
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
                backgroundColor: 'red',
                marginHorizontal: wp(1),
                justifyContent: 'space-between',
                paddingHorizontal: wp(2),
                position: 'absolute',
                bottom: 20,
                flexDirection: 'row',
                alignItems: 'center',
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
                onPress={() => {}}
                gradientColors={Object.values(theme.gradientButton)}
                textStyle={[
                  styles.buttonText,
                  { fontFamily: theme.fontConfig.semiBold.fontFamily },
                ]}
                style={{
                  paddingVertical: 18,
                  borderRadius: 10,
                  paddingHorizontal: 13,
                }}
              />
              {/* </View> */}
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
