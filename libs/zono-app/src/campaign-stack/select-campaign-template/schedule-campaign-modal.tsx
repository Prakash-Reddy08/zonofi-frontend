import { Ref, forwardRef, useMemo } from 'react';
import { View } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  BottomSheetModalWrapper,
  Divider,
  GradientButton,
  Text,
} from '../../common';
import { colors, globalStyles } from '../../styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Strings } from '../../constants';

interface ScheduleCampaignModalProps {
  onBackdropPress: () => void;
}

export const ScheduleCampaignModal = forwardRef(
  (props: ScheduleCampaignModalProps, ref: Ref<BottomSheetModal>) => {
    const { onBackdropPress } = props;
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];

    const snapPoints = useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        //@ts-ignore
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        onBackdropPress={onBackdropPress}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={true}
        handleIndicatorStyle={{
          width: 100,
          backgroundColor: colors['lightTheme'].silverSand,
        }}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View
            style={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
          >
            <View
              style={[
                globalStyles.pH16,
                globalStyles.pB20,
                globalStyles.flexRowAlCenter,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {Strings.CLOSE}
              </Text>

              <View style={[globalStyles.centerItem, globalStyles.pB20]}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {'Schedule Campaign'}
                </Text>
              </View>
            </View>
            <Divider
              style={{ backgroundColor: colors['lightTheme'].mistGray }}
            />
            <View style={[globalStyles.pV31]}>
                  

            </View>
            <View style={[globalStyles.pH16, globalStyles.pV24]}>
              <GradientButton
                onPress={() => {}}
                text={'Schedule'}
                gradientColor={Object.values(
                  colors.lightTheme.secondaryGradient
                )}
              />
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
