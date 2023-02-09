import {
  LinearGradientCard,
  SharedDataContext,
  LoadingSpinner,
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
  FilterInputs,
  getPrincipalWorkspaceDetails,
  getSelectedFilters,
  ProductFacet,
  ProductFacetFilter,
  ProductVariants,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { ROUTES } from '../../../navigation';
import { Header } from '@zonofi/commerce-design-system';
import { View } from 'react-native';

interface ProductsScreenProps {}

export const ProductsScreen: React.FC<ProductsScreenProps> = () => {
  const [post, submitResponse] = useGetProductsListMutation();
  // const [searchKey, setSearchKey] = useState('');
  const [pageNo, setPageNo] = useState(1);
  const pageSize = 20;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [facets, setFacets] = useState<Facets[]>([]);
  const [isOpen, setIsOpen] = React.useState(false);
  const [editableView, setEditableView] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const editIcon = useAppSelector(getPrincipalWorkspaceDetails)?.type === 'S';
  const { sharedContext, setSharedContext } = useContext(SharedDataContext);
  const [molecule, setMolecule] = useState([]);
  // const appliedFilters: FilterInputs = sharedContext?.productFilter;
  const appliedFilters = useAppSelector(getSelectedFilters);
  const searchKey = sharedContext?.productSearchKey;
  const getData = (facetFilter: ProductFacetFilter[]) => {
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
            facetFilter: facetFilter,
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
            facetFilter: facetFilter,
          },
        });
  };

  useEffect(() => {
    let temp: ProductFacet[] = [];
    appliedFilters?.listInputItem &&
      Object.values(appliedFilters?.listInputItem)?.map(
        (x) => (temp = [...temp, ...x])
      );
    const tempArr = temp?.map((x) => {
      if (x?.selected) {
        return { facetId: x?.parentId, facetValueId: [x?.id] };
      } else {
        return null;
      }
    });

    const filterResult = tempArr?.filter((x) => !_.isNull(x));
    getData(filterResult);
  }, [selectedPrincipal, searchKey, pageNo, isOpen, appliedFilters]);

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
                .map((x: { facetValueCode: any }) => {
                  return x.facetValueCode;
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
                .map((x: { facetValueCode: any }) => {
                  return x.facetValueCode;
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
    setSharedContext &&
      setSharedContext({
        ...sharedContext,
        route: ROUTES.PRODUCTS_SCREEN,
      });
  }, []);

  useEffect(() => {
    if (sharedContext?.createProduct) {
      setIsOpen(true);
      setEditableView(true);
      setSelectedId(0);
    }
  }, [sharedContext]);
  return (
    <>
      <LinearGradientCard
        cardStyle={{
          width: '100%',
          height: '100%',
        }}
      >
        {submitResponse?.isLoading ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <>
            {editIcon ? (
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
            )}
            <div style={{ height: '80%' }}>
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
        }}
        selectedId={selectedId}
        enableIcon={editIcon}
        editableView={editableView}
        createProduct={sharedContext?.createProduct}
      />
    </>
  );
};
