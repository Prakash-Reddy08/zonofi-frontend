import React, { Ref } from 'react';
import { ColorValue, TouchableOpacity, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper, TouchableEvent } from '../common';
import { colors, globalStyles } from '../styles';
import { Divider, Text } from '../common';
import { Strings } from '../constants';
import { TrackEventType } from '@zonofi/seller-rtk-store';
import { isIos } from '@zonofi/common';

interface ThreadActionModalProps {
  onBackdropPress: () => void;
  onLeftTextPress: () => void;
  leftTopText?: string;
  tittleText: string;
  threadActionData: {
    showLoader?: boolean;
    icon: React.ReactNode;
    text: string;
    onPress: () => void;
    eventType?: TrackEventType;
    titleColor?: ColorValue;
  }[];
}

export const ThreadActionModal = React.forwardRef(
  (props: ThreadActionModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      onBackdropPress,
      onLeftTextPress,
      leftTopText = Strings.CLOSE,
      tittleText,
      threadActionData,
    } = props;

    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        //@ts-ignore
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].background,
        }}
        onBackdropPress={onBackdropPress}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            isIos() && globalStyles.pB20,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.pH12,
              globalStyles.mB20,
              globalStyles.mT4,
            ]}
          >
            <TouchableOpacity
              onPress={onLeftTextPress}
              hitSlop={globalStyles.hitSlopStyle}
              style={[globalStyles.alignSelfFlexStart, globalStyles.p6]}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {leftTopText}
              </Text>
            </TouchableOpacity>
            <View style={globalStyles.centerItem}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold18,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {tittleText}
              </Text>
            </View>
          </View>

          <View
            style={[
              globalStyles.flex1,
              globalStyles.borderRd12,
              globalStyles.mH20,
              globalStyles.mB20,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            {threadActionData.map((item, index) => (
              <View key={index}>
                {item?.showLoader ? (
                  <View
                    style={[
                      globalStyles.p16,
                      globalStyles.flexRow,
                      globalStyles.gap12,
                      globalStyles.alignItemsCenter,
                    ]}
                  >
                    <ActivityIndicator
                      size={'small'}
                      color={colors['lightTheme'].secondaryBlack}
                    />
                  </View>
                ) : (
                  <TouchableEvent
                    activeOpacity={0.7}
                    onPress={item?.onPress}
                    eventType={item?.eventType}
                    style={[
                      globalStyles.p16,
                      globalStyles.flexRow,
                      globalStyles.gap12,
                      globalStyles.alignItemsCenter,
                    ]}
                  >
                    {item?.icon}
                    <Text
                      style={[
                        globalStyles.ttHovesMedium16,
                        {
                          color:
                            item.titleColor ||
                            colors['lightTheme'].primaryTextBlack,
                        },
                      ]}
                    >
                      {item?.text}
                    </Text>
                  </TouchableEvent>
                )}
                {index !== threadActionData.length - 1 && (
                  <Divider style={[globalStyles.divider]} />
                )}
              </View>
            ))}
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
