import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { isEmpty } from 'lodash';
import { colors, globalStyles } from '../../styles';
import { CampaignEmptyView } from './campaign-empty-view';
import LinearGradient from 'react-native-linear-gradient';
import {
  ListFilterKeys,
  MobileSiftScreen,
  ProductVariants,
} from '@zonofi/seller-rtk-store';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { ProductCard } from '../../quick-links-stack';
import { CommonSearchCard } from './common-search-card';
import { getMetricValue } from '../../helpers';
import { ChipFilter } from '../../smart-filter';

interface CampaignProductsViewProps {
  productVariantsData: ProductVariants[];
  pageNo: number;
  isLoading?: boolean;
  isPaging?: boolean;
  productCount: number;
  handleEndReached: () => void;
  onAddPress?: () => void;
  needSearchIcon?: boolean;
  isEdit?: boolean;
  onRemovePress?: (id: number) => void;
  removeLoader?: boolean;
  screen?: string;
  onProductItemPress?: (item: number) => void;
  checkMode?: string;
  selectedProductIds?: number[];
}

export const CampaignProductsView: React.FC<CampaignProductsViewProps> = ({
  productVariantsData,
  pageNo,
  isLoading = false,
  isPaging = false,
  productCount = 0,
  handleEndReached,
  onAddPress,
  needSearchIcon = true,
  isEdit = false,
  onRemovePress,
  removeLoader,
  screen = '',
  onProductItemPress,
  checkMode = '',
  selectedProductIds = [],
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);
  const [showSearch, setShowSearch] = useState<boolean>(false);

  const onSearchPress = () => setShowSearch(!showSearch);

  return (
    <View style={[globalStyles.flex1, globalStyles.pB50]}>
      {!isEdit && (
        <ChipFilter
          screen={MobileSiftScreen.CAMPAIGN_PRODUCTS}
          filterKey={ListFilterKeys.CampaignProductCategories}
        />
      )}

      <CommonSearchCard
        needSearchIcon={needSearchIcon}
        seachSelectedState={showSearch}
        onSearchPress={onSearchPress}
        isLoading={isLoading}
        placeholderText={Strings.SEARCH_PRODUCTS}
        metricLabel={`${getMetricValue(Number(productCount))} ${
          Number(productCount) > 9 ? Strings.PRODUCTS : Strings.PRODUCT
        }`}
        parentStyle={{ marginHorizontal: 16, marginTop: 10, borderRadius: 12 }}
        childStyle={{
          paddingTop: isEdit ? 15 : 10,
        }}
        onAddPress={onAddPress}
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
                // <ProductsInfoCard
                //   onProductItemPress={onProductItemPress}
                //   checkMode={checkMode}
                //   localSelectedIds={selectedProductIds}
                // />
                <ProductCard
                  key={item.productVariantId}
                  item={item}
                  onProductCardPress={() => {}}
                  isHideAddToCartOrOrder
                  showRemove={isEdit}
                  onRemovePress={onRemovePress}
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
                  size={'small'}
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
    </View>
  );
};
