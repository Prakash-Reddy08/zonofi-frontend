import React from 'react';
import { CheckoutModalType } from '../types';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper, GradientButton, Text } from '../common';
import { colors, globalStyles } from '../styles';
import { ImageSourcePropType, View } from 'react-native';
import { Image } from 'react-native';
import { PNGS } from '../assets';
import { Strings } from '../constants';
import {
  dispatch,
  ErrorVariants,
  getCheckinCustomer,
  getCurrentTrip,
  getUserData,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useTripCheckoutMutation,
} from '@zonofi/seller-rtk-store';
interface Props {
  type: CheckoutModalType;
  onSuccess: () => void;
}
const IMAGE_HEIGHT = 228;
const IMAGE_WIDTH = 135;

export const TripCheckoutModal = React.forwardRef<BottomSheetModal, Props>(
  ({ type, onSuccess }, ref) => {
    const onClose = () => ref?.current?.dismiss();
    const {
      animatedSnapPoints,
      handleContentLayout,
      animatedContentHeight,
      animatedHandleHeight,
    } = useBottomSheetDynamicSnapPoints(['CONTENT_HEIGHT']);
    //api
    const [checkout, checkoutResponse] = useTripCheckoutMutation();
    //redux-state
    const workspaceId = useAppSelector(getWorkspaceId);
    const teamMemberId = useAppSelector(getUserData)?.inviteId;
    const checkinCustomer = useAppSelector(getCheckinCustomer);
    const currentTrip = useAppSelector(getCurrentTrip);
    const onCheckout = () => {
      checkout({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          teamMemberId: teamMemberId || '',
          customer_Id: checkinCustomer?.id || '',
          visitId: currentTrip.visitId!,
        },
      });
    };

    React.useEffect(() => {
      if (checkoutResponse.isSuccess) {
        onSuccess();
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.CHECKOUT_SUCCESS,
            responseStatus: '',
            type: ErrorVariants.SUCCESS,
          })
        );
      }
      if (checkoutResponse.isError) {
        dispatch(
          showToast({
            canDisplay: true,
            message:
              checkoutResponse?.error?.data?.message ||
              Strings.SOMETHING_WENT_WRONG,
            responseStatus: '',
            type: ErrorVariants.DANGER,
          })
        );
        onClose();
      }
    }, [checkoutResponse]);

    <BottomSheetModalWrapper
      ref={ref}
      snapPoints={animatedSnapPoints}
      handleHeight={animatedHandleHeight}
      contentHeight={animatedContentHeight}
    >
      <BottomSheetView
        onLayout={handleContentLayout}
        style={[
          globalStyles.flex1,
          globalStyles.alignItemsCenter,
          globalStyles.pH16,
          globalStyles.gap24,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <View style={[globalStyles.gap24]}>
          <Image
            source={PNGS.Danger as ImageSourcePropType}
            width={IMAGE_WIDTH}
            height={IMAGE_HEIGHT}
          />
          <View style={[globalStyles.gap12]}>
            <Text style={[globalStyles.ttHovesMedium20]}>
              {Strings.CHECK_OUT}
            </Text>
            <Text style={[globalStyles.ttHovesRegular16]}>
              {Strings.CHECKOUT_PROMPT}
            </Text>
          </View>
          <GradientButton
            containerStyle={[
              globalStyles.mB16,
              globalStyles.p16,
              globalStyles.alCentJcCenter,
            ]}
            onPress={onCheckout}
            text={Strings.CHECK_OUT}
          />
        </View>
      </BottomSheetView>
    </BottomSheetModalWrapper>;
  }
);
