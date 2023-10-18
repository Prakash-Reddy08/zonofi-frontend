import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { SortDirection, Strings, ZONOAPPROUTES } from '../constants';
import {
  ProductVariants,
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
  useGetProductsList,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { AnimatedSearchBar, BlurBackground, SearchView } from '../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ProductsInfoCard } from '../quick-links-stack';

interface SearchBottomSheetModalProps {}

export const SearchBottomSheetModal = forwardRef(
  (props: SearchBottomSheetModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['97%'], []);
    const closeSearchModal = () => {
      ref?.current?.close();
    };

    const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
    const { productsData } = useGetProductsList({
      fetchProducts,
      fetchProductsResponse,
      pageNo: 1,
      sortBy: '',
      sortDirection: SortDirection.ASCENDING,
      resetPageNo: () => {},
    });

    return (
      <BottomSheetModal
        index={0}
        ref={ref}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        backdropComponent={() => <BlurBackground />}
        handleComponent={null}
      >
        <View
          style={[
            { backgroundColor: colors['lightTheme'].midnightBlue },
            globalStyles.bottomBorderR12,
            globalStyles.pT10,
          ]}
        >
          <AnimatedSearchBar
            recentSearchType={RecentSearchTypes.CART}
            onPress={() => {
              dispatch(updateSearchKey(''));
              closeSearchModal();
            }}
            placeholder={Strings.SEARCH_BY_PO_SKU_PRODUCT}
          />
        </View>
        <SearchView<ProductVariants>
          recentSearchType={RecentSearchTypes.CART}
          searchedResponseItems={productsData}
          isLoading={false}
          searchListElement={(item) => {
            return (
              <ProductsInfoCard
                onPress={(id) => {
                  //@ts-ignore
                  navigation.navigate(ZONOAPPROUTES.CART_STACK, {
                    screen: ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
                    params: { id: item.id },
                  });
                }}
                item={item}
              />
            );
          }}
        />
      </BottomSheetModal>
    );
  }
);
