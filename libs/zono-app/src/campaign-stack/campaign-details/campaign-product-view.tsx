import { ActivityIndicator, FlatList, View } from 'react-native';
import { isEmpty } from 'lodash';
import { Text } from '../../common';
import { getMetricValue } from '../../helpers';
import { colors, globalStyles } from '../../styles';
import { CampaignEmptyView } from './campaign-empty-view';
import LinearGradient from 'react-native-linear-gradient';
import { ProductListItem } from '../../buyer-to-seller-stack';
import { ProductVariantStateData } from '@zonofi/seller-rtk-store';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

interface CampaignProductsViewProps {
  productVariantsData: ProductVariantStateData[];
  pageNo: number;
  isLoading?: boolean;
  isPaging?: boolean;
  productCount: number;
  handleEndReached: () => void;
}

export const CampaignProductsView: React.FC<CampaignProductsViewProps> = ({
  productVariantsData,
  pageNo,
  isLoading = false,
  isPaging = false,
  productCount = 0,
  handleEndReached,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  if (pageNo === 1 && isLoading) {
    return (
      <View style={[globalStyles.mT6]}>
        {Array.from({ length: 6 }).map((_, index) => (
          <ShimmerView
            key={index}
            height={ACTUAL_HEIGHT * 0.14}
            width={ACTUAL_WIDTH * 0.92}
            visible={false}
            shimmerStyle={[
              globalStyles.mT10,
              globalStyles.mL16,
              globalStyles.borderRd12,
            ]}
          />
        ))}
      </View>
    );
  }

  return (
    <>
      <View style={[globalStyles.mT16, globalStyles.mL16]}>
        <ShimmerView
          height={ACTUAL_HEIGHT * 0.02}
          width={ACTUAL_WIDTH * 0.25}
          visible={!isLoading}
          shimmerStyle={[globalStyles.borderRd8]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              globalStyles.mB12,
              { color: colors['lightTheme'].black },
            ]}
          >
            {`${getMetricValue(Number(productCount))} ${
              Number(productCount) > 9 ? Strings.PRODUCTS : Strings.PRODUCT
            }`}
          </Text>
        </ShimmerView>
      </View>
      <FlatList
        data={productVariantsData}
        renderItem={({ item, index }) => {
          return (
            <ProductListItem
              item={item}
              index={index}
              isSelected
              needTextInput={false}
              textContainerStyle={globalStyles.pV12}
            />
          );
        }}
        keyExtractor={(item) => item.id?.toString()}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        contentContainerStyle={[globalStyles.pB50]}
        ListEmptyComponent={() => (
          <CampaignEmptyView
            title={Strings.NO_PRODUCT}
            containerStyle={globalStyles.mH16}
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
    </>
  );
};
