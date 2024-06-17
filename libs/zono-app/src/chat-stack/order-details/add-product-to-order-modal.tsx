import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
  ProductVariants,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AnimatedSearchBar, BottomSheetModalWrapper } from '../../common';
import { Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { AddProductToOrderModalType, OrderDataLine } from '../../types';
import { AddProductToOrderSearchView } from './add-product-to-order-search-view';

interface AddProductToOrderModalProps {
  type: AddProductToOrderModalType;
  orderLines: OrderDataLine[];
  onSave: (updatedLine: OrderDataLine, isPriceUpdated?: boolean) => void;
  onDelete: (item: OrderDataLine) => void;
  onAddNewProduct: (product: ProductVariants) => void;
  onRemapProduct: (product: ProductVariants) => void;
}

export const AddProductToOrderModal = forwardRef(
  (props: AddProductToOrderModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      orderLines,
      onSave,
      onDelete,
      onAddNewProduct,
      onRemapProduct,
      type,
    } = props;
    const snapPoints = React.useMemo(() => ['100%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;

    const onClose = () => {
      ref?.current?.close();
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleComponent={null}
        topInset={statusBarHeight}
        activeOffsetY={[-300, 300]}
        hasBlur={false}
        containerStyle={globalStyles.blurBackgroundStyle}
      >
        <View
          style={[
            { backgroundColor: colors['lightTheme'].white },
            globalStyles.bottomBorderR12,
            globalStyles.pT10,
          ]}
        >
          <AnimatedSearchBar
            onPress={() => {
              dispatch(updateSearchKey(''));
              onClose();
            }}
            recentSearchType={RecentSearchTypes.PRODUCTS}
            placeholder={
              Strings.REPLACE_WITH
                ? Strings.SEARCH_PRODUCTS
                : Strings.SEARCH_BY_SKU_OR_PRODUCT
            }
            showTag={type === AddProductToOrderModalType.REMAP_PRODUCT}
            tagText={Strings.REPLACE_WITH}
          />
        </View>
        <AddProductToOrderSearchView
          orderLines={orderLines}
          onSave={onSave}
          onDelete={onDelete}
          onAddNewProduct={onAddNewProduct}
          onRemapProduct={onRemapProduct}
          searchType={type}
        />
      </BottomSheetModalWrapper>
    );
  }
);
