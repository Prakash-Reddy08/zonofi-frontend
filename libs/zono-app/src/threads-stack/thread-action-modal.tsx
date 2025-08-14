import React, { Ref } from 'react';
import { ColorValue, TouchableOpacity, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper, TouchableEvent } from '../common';
import { colors, globalStyles } from '../styles';
import { Divider, Text } from '../common';
import { Strings } from '../constants';
import { TrackEventType } from '@zonofi/seller-rtk-store';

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
  snapPoints?: string[];
}

export const ThreadActionModal = React.forwardRef(
  (props: ThreadActionModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      onBackdropPress,
      onLeftTextPress,
      leftTopText = Strings.CLOSE,
      tittleText,
      threadActionData,
      snapPoints,
    } = props;

    return (
      <BottomSheetModalWrapper
        ref={ref}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].background,
        }}
        onBackdropPress={onBackdropPress}
        snapPoints={snapPoints}
      >
        <BottomSheetView
          style={[{ backgroundColor: colors['lightTheme'].background }]}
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
  },
);
