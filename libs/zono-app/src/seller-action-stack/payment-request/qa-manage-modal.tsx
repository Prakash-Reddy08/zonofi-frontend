import React, { Ref, useMemo } from 'react';
import { View, TouchableOpacity, ActivityIndicator } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { Divider } from 'react-native-paper';
import { BottomSheetModalWrapper, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { Strings } from '../../locales';

interface QRManageSelectionModalProps {
  onClosePress: () => void;
  onRemovePress: () => void;
  onEditPress: () => void;
  onDefaultPress: () => void;
  removeLoader?: boolean;
  defaultLoader?: boolean;
}

export const QRManageSelectionModal = React.forwardRef(
  (
    {
      onClosePress,
      onEditPress,
      onDefaultPress,
      onRemovePress,
      removeLoader = false,
      defaultLoader = false,
    }: QRManageSelectionModalProps,
    ref: Ref<BottomSheetModal>
  ) => {
    const QRManageModalData = [
      // {
      //   leftIcon: <SVGS.EditBlack />,
      //   title: Strings.EDIT_DETAILS,
      //   onPress: onEditPress,
      //   titleColor: colors['lightTheme'].primaryTextBlack,
      //   loading: false,
      // },
      {
        leftIcon: <SVGS.TickBlack />,
        title: Strings.MARK_AS_DEFAULT,
        onPress: onDefaultPress,
        titleColor: colors['lightTheme'].primaryTextBlack,
        loading: defaultLoader,
      },
      {
        leftIcon: <SVGS.RemoveThread />,
        title: Strings.REMOVE_QR,
        onPress: onRemovePress,
        titleColor: colors['lightTheme'].red70Opacity,
        loading: removeLoader,
      },
    ];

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
        //@ts-ignore
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        onBackdropPress={onClosePress}
        hasBlur={true}
        enablePanDownToClose={false}
        handleIndicatorStyle={{
          display: 'none',
        }}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].cloudedPearl,
        }}
      >
        <BottomSheetView
          style={[globalStyles.flex1]}
          onLayout={handleContentLayout}
        >
          <View
            style={[
              globalStyles.flex1,
              { backgroundColor: colors['lightTheme'].cloudedPearl },
            ]}
          >
            <View
              style={[
                globalStyles.flexRow,
                globalStyles.pH20,
                globalStyles.mB16,
              ]}
            >
              <TouchableOpacity activeOpacity={0.7} onPress={onClosePress}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    {
                      color: colors['lightTheme'].brandiesBlue,
                    },
                  ]}
                >
                  {Strings.CLOSE}
                </Text>
              </TouchableOpacity>
              <View style={[globalStyles.centerItem]}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold18,
                    {
                      color: colors['lightTheme'].secondaryBlack,
                    },
                  ]}
                >
                  {Strings.MANAGE_QR}
                </Text>
              </View>
            </View>

            <View
              style={[
                globalStyles.flex1,
                globalStyles.borderRd12,
                globalStyles.mH20,
                globalStyles.mB20,
                {
                  backgroundColor: colors['lightTheme'].white,
                },
              ]}
            >
              {QRManageModalData.map((item, index) => (
                <View>
                  {item.loading ? (
                    <View
                      style={[
                        globalStyles.p16,
                        globalStyles.alignSelfFlexStart,
                      ]}
                    >
                      <ActivityIndicator size="small" color={item.titleColor} />
                    </View>
                  ) : (
                    <TouchableOpacity
                      onPress={item.onPress}
                      key={index}
                      style={[
                        globalStyles.p16,
                        globalStyles.flexRow,
                        globalStyles.gap12,
                        globalStyles.alignItemsCenter,
                      ]}
                    >
                      {item.leftIcon}
                      <Text
                        style={[
                          globalStyles.ttHovesMedium16,
                          { color: item.titleColor },
                        ]}
                      >
                        {item.title}
                      </Text>
                    </TouchableOpacity>
                  )}
                  {index !== 2 && <Divider style={[globalStyles.divider]} />}
                </View>
              ))}
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
