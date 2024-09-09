import React, {
  MutableRefObject,
  forwardRef,
  useImperativeHandle,
} from 'react';
import {
  BottomSheetModal,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper, GradientButton, Text } from '../common';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../styles';
import { View } from 'react-native';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { useCopilot } from 'react-native-copilot';
import { AppName, AsyncStorageKeys, ForwardedModalMethods } from '../types';
import { Strings } from '../constants';
import UltimateConfig from 'react-native-ultimate-config';
import { storeDataInAsyncStorage } from '../helpers';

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

    const bottomSheetRef = React.useRef<BottomSheetModal>();

    useImperativeHandle(ref, () => ({
      open: () => bottomSheetRef?.current?.present(),
      close: () => bottomSheetRef?.current?.close(),
    }));

    return (
      <BottomSheetModalWrapper
        ref={bottomSheetRef} // Use forwardedRef instead of ref
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ display: 'none' }}
        handleComponent={null}
        enablePanDownToClose={false}
        onBackAction={async () => {
          await storeDataInAsyncStorage(
            'true',
            AsyncStorageKeys.GUIDEDTOURSKIPPED
          );
        }}
        onChange={(index) => {
          if (index === -1) {
            bottomSheetRef?.current?.close();
          }
        }}
      >
        <LinearGradient
          style={[
            globalStyles.flexColumnJcSpaceArnd,
            globalStyles.topBorderR16,
            globalStyles.pH30,
            globalStyles.pV30,
          ]}
          colors={Object.values(colors['lightTheme'].guidedToursGraidientColor)}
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
                  globalStyles.ttHovesRegular14,
                  { color: colors['lightTheme'].spanishGray },
                  globalStyles.mL8,
                ]}
              >
                {Strings.SECONDS_GUIDED_TOUR}
              </Text>
            </View>

            <Text
              style={[
                globalStyles.ttHovesMedium24,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {UltimateConfig.APP === AppName.PHARMCONNECT
                ? Strings.STARTED_PHARMCONNECT_2
                : Strings.STARTED_ZONODIGITAL_2}
            </Text>
          </View>
          <GradientButton
            onPress={() => {
              start();
              bottomSheetRef?.current?.close();
            }}
            text={Strings.START_TOUR}
            gradientColor={Object.values(
              colors['lightTheme'].secondaryGradient
            )}
          />
        </LinearGradient>
      </BottomSheetModalWrapper>
    );
  });
