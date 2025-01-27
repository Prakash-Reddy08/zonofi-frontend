import { useRef, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { isEmpty } from 'lodash';
import { colors, globalStyles } from '../../styles';
import { CampaignEmptyView } from './campaign-empty-view';
import LinearGradient from 'react-native-linear-gradient';
import { ProductVariants } from '@zonofi/seller-rtk-store';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { ProductsInfoCard } from '../../quick-links-stack';
import { CommonSearchCard } from './common-search-card';
import { getMetricValue } from '../../helpers';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { AddCampaignProductsModal } from './add-campaign-products-modal';
import { ChipItem } from '../../types';
import { ChipsFilterView } from '../../common';

interface CampaignProductsViewProps {
  productVariantsData: ProductVariants[];
  pageNo: number;
  isLoading?: boolean;
  isPaging?: boolean;
  productCount: number;
  handleEndReached: () => void;
  productCategories: ChipItem[];
  selectedCategoryIds: string[];
  setSelectedCategoryIds: React.Dispatch<React.SetStateAction<string[]>>;
  resetPageNo: () => void;
}

export const CampaignProductsView: React.FC<CampaignProductsViewProps> = ({
  productVariantsData,
  pageNo,
  isLoading = false,
  isPaging = false,
  productCount = 0,
  handleEndReached,
  productCategories = [],
  setSelectedCategoryIds,
  selectedCategoryIds,
  resetPageNo,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);
  const [showSearch, setShowSearch] = useState<boolean>(false);
  const addProductModalRef = useRef<BottomSheetModal>(null);

  const onSearchPress = () => setShowSearch(!showSearch);
  const onAddPress = () => addProductModalRef.current?.present();

  const handleChipPress = (item: ChipItem) => {
    setSelectedCategoryIds(Array.isArray(item.id) ? item.id : [item.id]);
    setShowSearch(false);
    resetPageNo();
  };

  return (
    <View style={[globalStyles.flex1, globalStyles.pB50]}>
      {productCategories?.length > 0 && (
        <ChipsFilterView
          selectedIds={selectedCategoryIds}
          onPress={handleChipPress}
          chipsList={productCategories}
        />
      )}

      <CommonSearchCard
        showSearch={showSearch}
        onSearchPress={onSearchPress}
        isLoading={isLoading}
        placeholderText={Strings.SEARCH_PRODUCTS}
        metricLabel={`${getMetricValue(Number(productCount))} ${
          Number(productCount) > 9 ? Strings.PRODUCTS : Strings.PRODUCT
        }`}
        parentStyle={{ marginHorizontal: 16, marginTop: 12, borderRadius: 12 }}
        childStyle={{ paddingTop: productCategories?.length === 0 ? 16 : 10 }}
      />
      {pageNo === 1 && isLoading ? (
        Array.from({ length: 6 }).map((_, index) => (
          <ShimmerView
            key={index}
            height={ACTUAL_HEIGHT * 0.14}
            width={ACTUAL_WIDTH * 0.92}
            visible={false}
            shimmerStyle={[
              globalStyles.mT10,
              globalStyles.mL16,
              globalStyles.borderRd8,
            ]}
          />
        ))
      ) : (
        <View style={[globalStyles.pH16]}>
          <FlatList
            data={productVariantsData}
            renderItem={({ item, index }) => {
              return (
                <ProductsInfoCard
                  item={item}
                  key={index}
                  isHideAddToCartOrOrder
                />
              );
            }}
            keyExtractor={(item) => item.id?.toString()}
            onEndReached={handleEndReached}
            onEndReachedThreshold={0.5}
            contentContainerStyle={[globalStyles.pB100]}
            ListEmptyComponent={() => (
              <CampaignEmptyView
                title={Strings.NO_PRODUCT}
                emptyViewHeight={ACTUAL_HEIGHT * 0.65}
              />
            )}
            showsVerticalScrollIndicator={false}
            ListFooterComponent={
              !isEmpty(productVariantsData) && isPaging ? (
                <ActivityIndicator
                  size={'large'}
                  color={colors['lightTheme'].secondaryBlack}
                />
              ) : null
            }
            initialNumToRender={20}
            maxToRenderPerBatch={10}
            windowSize={5}
          />
        </View>
      )}
      <AddCampaignProductsModal
        ref={addProductModalRef}
        closeModal={() => addProductModalRef.current?.close()}
        onAddCampaignProuducts={(id) =>
          console.log('onAddProductCustomer----<>>', id)
        }
      />
    </View>
  );
};
