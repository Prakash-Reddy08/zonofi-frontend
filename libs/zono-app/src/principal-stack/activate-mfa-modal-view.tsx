import React from 'react';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { globalStyles } from '../styles';
import PagerView from 'react-native-pager-view';
import { InvitationView } from './invitation-view';
import { VerifyMobileNumberView } from './verify-mobile-number-view';
import { LoginScreenView, OtpScreenView } from '../auth-stack';
import { View } from 'react-native';
import { InviteModalDetails } from '../types';
import { LOTTIE } from '../assets';
import LottieView from 'lottie-react-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { Text } from '../common';

interface ActivateMfaModalViewProps {
  selectedInviteDetails: InviteModalDetails;
  navigation: any;
  bottomSheetRef: React.MutableRefObject<BottomSheetModal>;
  handleContentLayout: ({
    nativeEvent: {
      layout: { height },
    },
  }: {
    nativeEvent: {
      layout: {
        height: number;
      };
    };
  }) => void;
}

export const ActivateMfaModalView: React.FC<ActivateMfaModalViewProps> = ({
  navigation,
  selectedInviteDetails,
  bottomSheetRef,
  handleContentLayout,
}) => {
  const pagerViewRef = React.useRef<PagerView>();
  const lottieViewHeight = ACTUAL_HEIGHT * 0.18;
  const [otpProps, setOtpProps] = React.useState({
    isMobile: true,
    mfaStatus: false,
  });
  return (
    <BottomSheetView
      onLayout={handleContentLayout}
      style={[globalStyles.flex1]}
    >
      <PagerView ref={pagerViewRef} style={[globalStyles.flex1]}>
        {selectedInviteDetails.numberVerified ? (
          <InvitationView
            key={1}
            selectedInviteDetails={selectedInviteDetails}
            bottomSheetRef={bottomSheetRef}
          />
        ) : (
          <VerifyMobileNumberView
            key={1}
            pagerViewRef={pagerViewRef}
            selectedInviteDetails={selectedInviteDetails}
          />
        )}
        <LoginScreenView
          key={2}
          navigation={navigation}
          onOtpSuccessCustomNavigation={(isMobile, mfaStatus) => {
            setOtpProps({
              isMobile,
              mfaStatus,
            });
            setTimeout(() => {
              pagerViewRef?.current?.setPage(2);
            }, 500);
          }}
          route={{
            params: {
              mobileNumber: selectedInviteDetails.mobileNumber,
            },
          }}
        />
        <OtpScreenView
          key={3}
          navigation={navigation}
          route={{
            params: {
              inputValue: selectedInviteDetails?.mobileNumber.replace(
                '091',
                ''
              ),
              isMobile: otpProps.isMobile,
              mfaStatus: otpProps.mfaStatus,
            },
          }}
          onVerifyOtpSuccessCustomNavigation={() => {
            pagerViewRef.current.setPage(3);
          }}
          forPrincipalInvite={true}
        />
        <View
          key={4}
          style={[globalStyles.flex1, globalStyles.flexColAlCenterJcCenter]}
        >
          <LottieView
            source={LOTTIE.SuccessTick}
            autoPlay
            loop={false}
            style={{ height: lottieViewHeight, width: ACTUAL_WIDTH }}
            // onAnimationFinish={() => {
            //   pagerViewRef.current.setPage(4);
            // }}
          />
          <View>
            <Text
              style={[
                globalStyles.ttHovesRegular18,
                globalStyles.alignSelfCenter,
              ]}
            >
              {Strings.THANK_YOU}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                globalStyles.mB16,
                globalStyles.mT8,
              ]}
            >
              {Strings.MOB_NUM_SUCC_VER}
            </Text>
          </View>
        </View>
        <InvitationView
          selectedInviteDetails={selectedInviteDetails}
          bottomSheetRef={bottomSheetRef}
        />
      </PagerView>
    </BottomSheetView>
  );
};
