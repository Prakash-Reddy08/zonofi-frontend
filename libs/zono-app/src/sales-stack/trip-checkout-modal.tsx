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
import { ACTUAL_WIDTH } from '../constants';
import {
  CustomerVisitStatus,
  dispatch,
  ErrorVariants,
  getCheckinCustomer,
  getCurrentTrip,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  showToast,
  updateCurrentTrip,
  updateTodayVisitedCustomers,
  useAppSelector,
  useTripCheckoutMutation,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../locales';
interface Props {
  type: CheckoutModalType;
  onSuccess: () => void;
}
const IMAGE_HEIGHT = 228;
const IMAGE_WIDTH = 135;

export const TripCheckoutModal = React.forwardRef<BottomSheetModal, Props>(
  ({ type, onSuccess }, ref) => {
    const onClose = () => ref?.current?.dismiss();
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedSnapPoints,
      handleContentLayout,
      animatedContentHeight,
      animatedHandleHeight,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    //api
    const [checkout, checkoutResponse] = useTripCheckoutMutation();
    //redux-state
    const workspaceId = useAppSelector(getWorkspaceId);
    const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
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
        dispatch(updateCurrentTrip({ visitId: '' }));
        dispatch(
          updateTodayVisitedCustomers({
            customerId: selectedPrincipal?.inviteId || '',
            visitStatus: CustomerVisitStatus.CHECKED_OUT,
          })
        );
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
              checkoutResponse?.error?.data?.message?.message ||
              Strings.SOMETHING_WENT_WRONG,
            responseStatus: '',
            type: ErrorVariants.DANGER,
          })
        );
      }
      onClose();
    }, [checkoutResponse]);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={[
          globalStyles.mB12,
          {
            backgroundColor: colors['lightTheme'].silverSand,
            width: ACTUAL_WIDTH * 0.28,
          },
        ]}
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
          <View style={[globalStyles.alignItemsCenter, globalStyles.gap24]}>
            <Image
              source={PNGS.Danger as ImageSourcePropType}
              width={IMAGE_WIDTH}
              height={IMAGE_HEIGHT}
            />
            <View style={[globalStyles.alignItemsCenter, globalStyles.gap12]}>
              <Text style={[globalStyles.ttHovesMedium20]}>
                {Strings.CHECK_OUT}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesRegular16,
                  globalStyles.textAlignCenter,
                ]}
              >
                {Strings.CHECKOUT_PROMPT}
              </Text>
            </View>
            <GradientButton
              gradientColor={Array(2).fill(colors['lightTheme'].black)}
              containerStyle={[
                globalStyles.mB16,
                globalStyles.p16,
                globalStyles.alCentJcCenter,
                globalStyles.borderRd12,
              ]}
              onPress={onCheckout}
              isLoading={checkoutResponse.isLoading}
              disabled={checkoutResponse.isLoading}
              text={Strings.CHECK_OUT}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
