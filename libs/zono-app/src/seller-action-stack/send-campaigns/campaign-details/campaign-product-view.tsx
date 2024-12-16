import {
  ProductVariantStateData,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetCampaignProductsMutation,
} from '@zonofi/seller-rtk-store';
import { getMetricValue, usePagination } from '../../../helpers';
import { useEffect, useState } from 'react';
import { isEmpty } from 'lodash';
import { transformCampaignProducts } from './transform-campaign-products';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { ProductListItem } from '../../../buyer-to-seller-stack';
import { colors, globalStyles } from '../../../styles';
import { Text } from '../../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { CampaignEmptyView } from './campaign-empty-view';

interface CampaignProductsViewProps {
  campaignId: string;
  selectedHeaderOptionId: number;
}

export const CampaignProductsView: React.FC<CampaignProductsViewProps> = ({
  campaignId,
  selectedHeaderOptionId,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const [fetchCampaignProduct, campaignProductsResponse] =
    useGetCampaignProductsMutation();
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const [productVariantsData, setProductVariantsData] = useState<
    ProductVariantStateData[]
  >([]);

  useEffect(() => {
    resetPageNo();
  }, []);

  useEffect(() => {
    if (campaignId && selectedHeaderOptionId === 2) {
      fetchCampaignProduct({
        campaignId,
        workspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: 20,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
      });
    }
  }, [campaignId, selectedHeaderOptionId]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      campaignProductsResponse?.data?.data?.products
    ) {
      const transformedData = transformCampaignProducts(
        campaignProductsResponse?.data?.data?.products || []
      );
      const newVariants = transformedData.flatMap(
        (product) => product.productVariants
      );

      setProductVariantsData((prevData) => {
        if (pageNo === 1) {
          return newVariants ?? [];
        } else {
          return [...prevData, ...(newVariants ?? [])];
        }
      });
    }
  }, [campaignProductsResponse, config]);

  useEffect(() => {
    paginate(
      campaignProductsResponse,
      campaignProductsResponse?.data?.data?.products,
      () => {}
    );
  }, [campaignProductsResponse]);

  const handleEndReached = () => {
    if (!isEmpty(campaignProductsResponse?.data?.data?.products)) {
      nextPage();
    }
  };

  if (pageNo === 1 && config.loading) {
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
    <View>
      <View style={[globalStyles.mT16, globalStyles.mL16]}>
        <ShimmerView
          height={ACTUAL_HEIGHT * 0.02}
          width={ACTUAL_WIDTH * 0.25}
          visible={!config.loading}
          shimmerStyle={[globalStyles.borderRd8]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              { color: colors['lightTheme'].black },
            ]}
          >
            {`${getMetricValue(
              Number(campaignProductsResponse?.data?.data?.total ?? 0)
            )} ${
              Number(campaignProductsResponse?.data?.data?.total) > 9
                ? Strings.PRODUCTS
                : Strings.PRODUCT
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
              onPriceChange={() => {}}
              needTextInput={false}
            />
          );
        }}
        keyExtractor={(item) => item.id?.toString()}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        contentContainerStyle={[globalStyles.pB100, globalStyles.mT12]}
        ListEmptyComponent={() => (
          <CampaignEmptyView
            title={Strings.NO_PRODUCT}
            containerStyle={globalStyles.mH16}
          />
        )}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          !isEmpty(productVariantsData) && config.paginatedLoading ? (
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
  );
};
