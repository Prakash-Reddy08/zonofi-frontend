import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
  ProductVariants,
  ComOrderDataLine,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AnimatedSearchBar,
  BottomSheetModalWrapper,
  Toast,
} from '../../common';
import { Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { AddProductToOrderModalType } from '../../types';
import { AddProductToOrderSearchView } from './add-product-to-order-search-view';

interface AddProductToOrderModalProps {
  type: AddProductToOrderModalType;
  orderLines: ComOrderDataLine[];
  onSave: (updatedLine: ComOrderDataLine, isPriceUpdated?: boolean) => void;
  onDelete: (item: ComOrderDataLine) => void;
  onAddNewProduct: (product: ProductVariants) => void;
  onRemapProduct: (product: ProductVariants) => void;
  customerId: string;
  cfaId: string;
}

export const AddProductToOrderModal = forwardRef(
  (props: AddProductToOrderModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      orderLines,
      onSave,
      onDelete,
      onAddNewProduct,
      onRemapProduct,
      customerId,
      type,
      cfaId,
    } = props;
    const snapPoints = React.useMemo(() => ['90%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;

    const onClose = () => {
      ref?.current?.close();
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        index={0}
        hasBlur={true}
        topInset={statusBarHeight}
        activeOffsetY={[-50, 50]}
        onDismiss={onClose}
      >
        <View
          style={[
            { backgroundColor: colors['lightTheme'].white },
            globalStyles.bottomBorderR12,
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
            placeHolderStyle={[
              globalStyles.height47,
              globalStyles.pV0,
              globalStyles.ttHovesMedium14,
            ]}
          />
        </View>
        <AddProductToOrderSearchView
          orderLines={orderLines}
          onSave={onSave}
          onDelete={onDelete}
          onAddNewProduct={onAddNewProduct}
          onRemapProduct={onRemapProduct}
          searchType={type}
          customerId={customerId}
          cfaId={cfaId}
        />
        <Toast />
      </BottomSheetModalWrapper>
    );
  }
);
