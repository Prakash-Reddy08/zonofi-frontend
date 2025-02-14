import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React from 'react';
import { ImageSourcePropType, View } from 'react-native';
import { Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheetModalWrapper, GradientButton, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { PNGS } from '../../assets';
import { Strings } from '../../constants';
import {
  dispatch,
  ErrorVariants,
  getCurrentTrip,
  getWorkspaceId,
  showToast,
  StockProductItem,
  useAppSelector,
  useTripStockCreateMutation,
} from '@zonofi/seller-rtk-store';

interface Props {
  onSuccess: () => void;
  stockProductList: StockProductItem[];
}
export const StockConfirmModal = React.forwardRef<BottomSheetModal, Props>(
  ({ onSuccess, stockProductList }, ref) => {
    const bottomInset = useSafeAreaInsets().bottom;
    //api
    const [createTripStock, createTripStockResponse] =
      useTripStockCreateMutation();
    //redux
    const workspaceId = useAppSelector(getWorkspaceId);
    const tripId = useAppSelector(getCurrentTrip)?.tripId;
    // dynamict layout
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(['CONTENT_HEIGHT']);

    const onClose = () => {
      ref?.current?.dismiss();
    };
    const onCreateTripStock = () => {
      createTripStock({
        tripId: tripId || '',
        sellerWorkspaceId: workspaceId,
        productList: stockProductList,
      });
    };
    React.useEffect(() => {
      if (createTripStockResponse.isSuccess) {
        onClose();
        onSuccess();
      }

      if (createTripStockResponse.isError) {
        onClose();
        dispatch(
          showToast({
            canDisplay: true,
            message:
              createTripStockResponse.error?.data?.message?.message ||
              Strings.SOMETHING_WENT_WRONG,
            type: ErrorVariants.DANGER,
            responseStatus: '',
          })
        );
      }
    }, [createTripStockResponse]);
    return (
      <BottomSheetModalWrapper
        ref={ref}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        snapPoints={animatedSnapPoints}
        bottomInset={bottomInset}
        onBackdropPress={onClose}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            globalStyles.p16,
            globalStyles.alignItemsCenter,
            globalStyles.gap16,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <Image source={PNGS.StockConfirm as ImageSourcePropType} />
          <View style={[globalStyles.gap12, globalStyles.alignItemsCenter]}>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                globalStyles.textAlignCenter,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {Strings.STOCK_CONFIRMATION_TEXT}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesRegular16,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {Strings.PROCEED_TEXT}
            </Text>
          </View>
          <GradientButton
            text={Strings.I_CONFIRM}
            isLoading={createTripStockResponse.isLoading}
            disabled={createTripStockResponse.isLoading}
            gradientColor={Array(2).fill(colors['lightTheme'].black)}
            containerStyle={[
              globalStyles.p16,
              globalStyles.alCentJcCenter,
              globalStyles.mB16,
              globalStyles.borderRd12,
            ]}
            onPress={onCreateTripStock}
          />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
