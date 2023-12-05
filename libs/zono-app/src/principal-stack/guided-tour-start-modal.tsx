import React, {
  MutableRefObject,
  forwardRef,
  useImperativeHandle,
} from 'react';
import {
  BottomSheetModal,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { BlurBackground, GradientButton } from '../common';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../styles';
import { Text, View } from 'react-native';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { useCopilot } from 'react-native-copilot';
import { ForwardedModalMethods } from '../types';
import { Strings } from '../constants';

interface GuidedTourStartModalProps {}

export const GuidedTourStartModal: React.FC<GuidedTourStartModalProps> =
  forwardRef(({}, ref: MutableRefObject<ForwardedModalMethods>) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const { start } = useCopilot();
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    const backdropComponent = React.useCallback(() => <BlurBackground />, []);

    const bottomSheetRef = React.useRef<BottomSheetModal>();

    useImperativeHandle(ref, () => ({
      open: () => bottomSheetRef?.current?.present(),
      close: () => bottomSheetRef?.current?.close(),
    }));

    return (
      <BottomSheetModal
        ref={bottomSheetRef} // Use forwardedRef instead of ref
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        backdropComponent={backdropComponent}
        handleIndicatorStyle={{ display: 'none' }}
        handleComponent={null}
        enablePanDownToClose={false}
      >
        <LinearGradient
          style={[
            globalStyles.flexColumnJcSpaceArnd,
            globalStyles.topBorderR16,
            globalStyles.pH30,
            globalStyles.pV30,
          ]}
          colors={[
            colors['lightTheme'].lavenderBlue,
            colors['lightTheme'].white,
          ]}
          onLayout={handleContentLayout}
        >
          <View style={[globalStyles.alignSelfCenter]}>
            <SVGS.GuidedTourGirl />
          </View>

          <View
            style={[globalStyles.flexColAlFlexStartJcCenter, globalStyles.pV30]}
          >
            <View
              style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.pB8]}
            >
              <Icon
                type="material-community"
                name="clock-time-seven-outline"
                color={colors['lightTheme'].spanishGray}
                size={18}
              />
              <Text
                style={[
                  globalStyles.poppinRegular14,
                  { color: colors['lightTheme'].spanishGray },
                  globalStyles.mL8,
                ]}
              >
                {Strings.SECONDS_GUIDED_TOUR}
              </Text>
            </View>

            <Text
              style={[
                globalStyles.poppinMedium24,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.STARTED_PHARMCONNECT_2}
            </Text>
          </View>
          <GradientButton
            onPress={() => {
              start();
              bottomSheetRef?.current?.close();
            }}
            text={Strings.START_TOUR}
          />
        </LinearGradient>
      </BottomSheetModal>
    );
  });
