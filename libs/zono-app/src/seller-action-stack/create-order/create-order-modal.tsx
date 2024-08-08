import React, { Ref } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  BottomSheetModalWrapper,
  SVGS,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import Divider from '../../common/divider';
import {
  dispatch,
  getCurrentChannel,
  updateIsDistributorFlow,
  updateSelectedPrincipal,
  updatefromSellerAction,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';

interface CreateOrderModalProps {
  ref: React.ForwardedRef<BottomSheetModalMethods>;
  onClose: () => void;
}

export const CreateOrderModal = React.forwardRef(
  (props: CreateOrderModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose } = props;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const navigation = useNavigation();
    const channel = useAppSelector(getCurrentChannel);

    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const createOrderActions = [
      {
        icon: <SVGS.PhotoBlack />,
        text: 'Choose from device',
        onPress: () => {},
      },
      {
        icon: <SVGS.CameraBlack />,
        text: Strings.TAKE_PHOTO,
        onPress: () => {},
      },
      {
        icon: <SVGS.CSVfile />,
        text: 'Upload CSV File',
        onPress: () => {},
      },
      {
        icon: <SVGS.Catalogue />,
        text: 'Browse catalogue & order',
        onPress: () => {
          dispatch(updateIsDistributorFlow(true));
          dispatch(updatefromSellerAction(true));
          dispatch(
            updateSelectedPrincipal({
              customerName: '',
              id: channel.id,
              inviteId: channel.customerId,
              principalWorkspaceId: channel.sellerWorkspaceId,
              spaceName: '',
              workspaceId: channel.workspaceId,
              profilePic: '',
              customerCode: '',
            })
          );
          //@ts-ignore
          ref.current?.dismiss();
          setTimeout(() => {
            //@ts-ignore
            navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
              screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
            });
          }, 500);
        },
      },
    ];

    return (
      <BottomSheetModalWrapper
        ref={ref}
        enableDynamicSizing
        //@ts-ignore
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].background,
        }}
        handleIndicatorStyle={{
          display: 'none',
        }}
        onBackdropPress={onClose}
        onDismiss={onClose}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View style={[globalStyles.pH16, globalStyles.mB16]}>
            <TouchableOpacity onPress={onClose}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  globalStyles.alignSelfFlexStart,
                  globalStyles.pH10,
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
                  globalStyles.textAlignCenter,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {Strings.CREATE_ORDER}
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
            {createOrderActions.map((item, index) => (
              <View>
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
                  {item.icon}
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      { color: colors['lightTheme'].primaryTextBlack },
                    ]}
                  >
                    {item.text}
                  </Text>
                </TouchableOpacity>
                {index !== createOrderActions.length - 1 && (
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
