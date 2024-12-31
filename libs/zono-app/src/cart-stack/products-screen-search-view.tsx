import React, { useEffect, useState } from 'react';
import { SearchView, Text } from '../common';
import {
  CatalogueView,
  ProductVariants,
  RecentSearchTypes,
  dispatch,
  getCatalogConfig,
  getImageSearchKey,
  getSearchKey,
  updateAllSelectedItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ProductsInfoCard } from '../quick-links-stack';
import { ZONOAPPROUTES } from '../constants';
import { useGetImageSearchProductList, useGetProductsList } from '../hooks';
import { usePagination } from '../helpers';
import { isEmpty } from 'lodash';
import { colors, globalStyles } from '../styles';
import { View } from 'react-native';

interface ProductsScreenSearchViewProps {
  navigation?: any;
  route?: any;
  closeSearch?: () => void;
  fromCart?: boolean;
  screen?: string;
  isShowInitialData?: boolean;
}
export const ProductsScreenSearchView: React.FC<
  ProductsScreenSearchViewProps
> = ({
  navigation,
  route,
  closeSearch,
  fromCart = false,
  screen = '',
  isShowInitialData = true,
}) => {
  const searchKey = useAppSelector(getSearchKey);
  const imageSearchKey = useAppSelector(getImageSearchKey);
  const catalogueConfg = useAppSelector(getCatalogConfig);
  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const [productSearchWithImage, setProductSearchWithImage] = useState<
    ProductVariants[]
  >([]);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const [lastPageNo, setLastPageNo] = useState<number | null>(null);

  const { productsResponse } = useGetProductsList({
    pageNo: pageNo,
    resetPageNo: resetPageNo,
    searchKey,
    isSearchPaginated: true,
  });

  const { response: imageSearchRes, isLoading: imageSearchLoading, isError: imageSearchError } =
  useGetImageSearchProductList();

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      productsResponse.data?.products
    ) {
      const currentPageNo = productsResponse?.originalArgs?.params?.pageNo;
      setProductsList((prevData) => {
        if (currentPageNo === 1) {
          return productsResponse.data?.products || [];
        } else {
          if (currentPageNo !== lastPageNo) {
            return [...prevData, ...(productsResponse.data?.products || [])];
          } else {
            return prevData;
          }
        }
      });
      setLastPageNo(Number(currentPageNo));
    }
  }, [productsResponse, config]);

  const handleEndReached = () => {
    if (!isEmpty(productsResponse?.data?.products)) {
      nextPage();
    }
  };

  useEffect(() => {
    paginate(productsResponse, productsResponse?.data?.products, () => {});
  }, [productsResponse]);

  return (
    <SearchView<ProductVariants>
      recentSearchType={
        fromCart ? RecentSearchTypes.CART : RecentSearchTypes.PRODUCTS
      }
      searchedResponseItems={imageSearchKey ? imageSearchRes: productsList}
      isLoading={imageSearchKey ? imageSearchLoading : config?.loading}
      recordsFound={imageSearchKey ? productsResponse?.data?.total: }
      searchListElement={(item) => (
        <ProductsInfoCard
          onProductCardPress={
            screen !== 'product'
              ? (id) => {
                  closeSearch();
                  if (!fromCart)
                    navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
                      screen: ZONOAPPROUTES.ADD_PRODUCT_SCREEN,
                      params: { id: id },
                    });
                }
              : () => {}
          }
          item={item}
          isHideAddToCartOrOrder={route?.params?.isHideAddToCartOrOrder}
          onProductItemPress={
            screen === 'product'
              ? (item: ProductVariants) => dispatch(updateAllSelectedItem(item))
              : () => {}
          }
          isShowImg={catalogueConfg === CatalogueView.ListWithImagesView}
          screen={screen}
        />
      )}
      isShowInitialData={false}
      isSearchListHeaderPresent={!!imageSearchKey}
      searchListHeader={(item) =>{
        // e.g. '2 Result Found For “Chilly Powder”';
        // Extract parts of the text
        const normalText = item.split('“')[0]; // Text before the first quote
        const italicText = item.match(/“(.*?)”/)?.[1] // Text inside quotes
      
        return (
          <View style={[globalStyles.flexRowAlCenter]}>
            <Text style={[globalStyles.ttHovesDemiBold12, {
              color: colors['lightTheme'].black,
            }]}>
              {normalText}
              {!!italicText && <Text style={[globalStyles.ttHovesDemiBold10, {
                fontStyle: 'italic',
              }]}>“{italicText}”</Text>}
            </Text>
          </View>)
      }}
      onEndReached={handleEndReached}
    />
  );
};
