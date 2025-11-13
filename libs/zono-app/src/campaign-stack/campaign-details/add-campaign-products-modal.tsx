import { Ref, forwardRef } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { EmptyStateView, ModalWrapper } from '../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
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
import { Strings } from '../../locales';

interface AddCampaignProductsModalProps {
  closeModal: () => void;
  onAddCampaignProuducts: (ids: number[]) => void;
  showLoader: boolean;
  toggleProductIds: number[];
  onProductPress: (id: number) => void;
  onClearAllPress: () => void;
}
export const AddCampaignProductsModal = forwardRef(
  (props: AddCampaignProductsModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      closeModal,
      onAddCampaignProuducts,
      showLoader,
      toggleProductIds,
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
              keyExtractor={(item, index) =>
                item?.productVariantId
                  ? item.productVariantId.toString()
                  : `key-${index}`
              }
              renderItem={({ item }) => (
                <ProductCard
                  key={item.productVariantId}
                  item={item}
                  onProductCardPress={onProductPress}
                  isHideAddToCartOrOrder
                  toggleProductIds={toggleProductIds}
                  showCheckBox
                  isDisabled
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
        rightText={toggleProductIds?.length > 0 ? Strings.CLEAR_ALL : undefined}
        onRightPress={onClearAllPress}
        loading={false}
        requireSearchBar
        requireBottomButton={toggleProductIds?.length > 0}
        bottomRightTitle={Strings.ADD}
        bottomLeftTitle={`${getMetricValue(toggleProductIds?.length)} ${Strings.ADD_PRODUCTS}`}
        bottomButtonLoader={showLoader}
        onCrossIconPress={() => {
          dispatch(updateSearchKey(''));
        }}
        onBottomButtonPress={() => onAddCampaignProuducts(toggleProductIds)}
      />
    );
  }
);
