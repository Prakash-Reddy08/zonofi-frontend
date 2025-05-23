import { Ref, forwardRef } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { EmptyStateView, ModalWrapper } from '../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { getMetricValue } from '../../helpers';
import { dispatch, updateSearchKey } from '@zonofi/seller-rtk-store';
import { FlatList, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { colors, globalStyles } from '../../styles';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { ProductCard } from '../../quick-links-stack';
import { SVGS } from '../../assets';
import { useAllPaginatedProductList } from '../campiagn-hooks';

interface AddCampaignProductsModalProps {
  closeModal: () => void;
  onAddCampaignProuducts: (ids: number[]) => void;
  showLoader: boolean;
  selectedProductIds: number[];
  onProductPress: (id: number) => void;
  onClearAllPress: () => void;
}
export const AddCampaignProductsModal = forwardRef(
  (props: AddCampaignProductsModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      closeModal,
      onAddCampaignProuducts,
      showLoader,
      selectedProductIds,
      onProductPress,
      onClearAllPress,
    } = props;
    const ShimmerView = createShimmerPlaceholder(LinearGradient);
    const { productsList, isLoading, isPaginatedLoading, handleEndReached } =
      useAllPaginatedProductList(false);

    const renderContent = () => {
      return (
        <View
          style={[
            globalStyles.flex1,
            globalStyles.pH16,
            globalStyles.pT16,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        >
          {isLoading ? (
            Array(8)
              .fill(0)
              .map((_, index) => (
                <ShimmerView
                  key={index}
                  height={ACTUAL_HEIGHT * 0.13}
                  width={ACTUAL_WIDTH * 0.92}
                  visible={false}
                  shimmerStyle={[globalStyles.borderRd8, globalStyles.mT10]}
                />
              ))
          ) : (
            <FlatList
              data={productsList}
              keyExtractor={(item) => item?.id?.toString()}
              renderItem={({ item, index }) => (
                // <ProductsInfoCard
                //   onProductItemPress={onProductPress}
                //   isDisabled
                //   localSelectedIds={selectedProductIds}
                // />
                <ProductCard
                  key={item.productVariantId}
                  item={item}
                  onProductCardPress={() => {}}
                  isHideAddToCartOrOrder
                />
              )}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                isPaginatedLoading ? (
                  <ActivityIndicator
                    size={'small'}
                    color={colors['lightTheme'].secondaryBlack}
                  />
                ) : null
              }
              contentContainerStyle={[globalStyles.pB100]}
              ListEmptyComponent={() => (
                <EmptyStateView
                  icon={<SVGS.NoProduct />}
                  headerText={Strings.NO_PRODUCT}
                />
              )}
              onEndReachedThreshold={0.3}
              onEndReached={handleEndReached}
              keyboardShouldPersistTaps="handled"
            />
          )}
        </View>
      );
    };

    return (
      <ModalWrapper
        ref={ref}
        title={Strings.ADD_PRODUCTS}
        leftText={Strings.CLOSE}
        onLeftPress={() => closeModal()}
        onBackdropPress={closeModal}
        content={renderContent()}
        onActionPress={() => closeModal()}
        rightText={
          selectedProductIds?.length > 0 ? Strings.CLEAR_ALL : undefined
        }
        onRightPress={onClearAllPress}
        loading={false}
        requireSearchBar
        requireBottomButton={selectedProductIds?.length > 0}
        bottomRightTitle={Strings.ADD}
        bottomLeftTitle={`${getMetricValue(selectedProductIds?.length)} ${
          Strings.ADD_PRODUCTS
        }`}
        bottomButtonLoader={showLoader}
        onCrossIconPress={() => {
          dispatch(updateSearchKey(''));
        }}
        onBottomButtonPress={() => onAddCampaignProuducts(selectedProductIds)}
      />
    );
  }
);
