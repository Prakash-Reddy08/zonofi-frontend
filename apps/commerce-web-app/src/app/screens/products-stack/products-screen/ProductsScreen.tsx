import {
  LinearGradientCard,
  LoadingSpinner,
  Pagination,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import {
  ProductDetailsDrawer,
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
import { Header } from '@zonofi/commerce-design-system';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SmartFilter } from '@zonofi/seller-components';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

interface ProductsScreenProps {}

export const ProductsScreen: React.FC<ProductsScreenProps> = () => {
  const [post, submitResponse] = useGetProductsListMutation();
  const [pageNo, setPageNo] = useState(1);
  const pageSize = 20;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [facets, setFacets] = useState<Facets[]>([]);
  const [isOpen, setIsOpen] = React.useState(false);
  const [editableView, setEditableView] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const editIcon = selectedPrincipal?.type === 'S';
  const [molecule, setMolecule] = useState([]);
  const createProduct = useAppSelector(getCreateProduct);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchKey = useAppSelector(getSearchKey);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const getData = (filter: {
    facetValueIds: string[];
    divisionIds: string[];
  }) => {
    editIcon
      ? post({
          workspaceId: selectedPrincipal?.sellerId,
          params: {
            pageNo: pageNo,
            pageSize: pageSize,
          },
          body: {
            searchKey: searchKey,
            includeFacets: true,
            includeDivisions: true,
            ...filter,
          },
        })
      : post({
          workspaceId: selectedPrincipal?.sellerId,
          params: {
            pageNo: pageNo,
            pageSize: pageSize,
            customerWorksapceId: selectedPrincipal?.customerId,
          },
          body: {
            searchKey: searchKey,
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
  }, [selectedPrincipal, pageNo, appliedFilters, editableView, searchKey]);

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
    if (createProduct) {
      setIsOpen(true);
      setEditableView(true);
      setSelectedId(0);
    }
  }, [createProduct]);

  return (
    <>
      <LinearGradient
        colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
        style={{
          flex: 1,
          // paddingBottom: '0.2%'
        }}
      >
        <View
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
        </View>
        <LinearGradientCard
          cardStyle={{
            width: '99%',
            height: '98%',
            borderRadius: 10,
            marginHorizontal: 10,
            marginTop: editIcon ? 20 : 10,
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
              <div
                style={{
                  height: selectedPrincipal?.type === 'S' ? '78%' : '90%',
                }}
              >
                <ProductsDisplayList
                  facets={facets}
                  data={molecule ?? []}
                  setEditableView={setEditableView}
                  setIsOpen={setIsOpen}
                  setSelectedId={setSelectedId}
                />
              </div>
            </>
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
