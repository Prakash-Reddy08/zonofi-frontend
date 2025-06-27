import React, { Ref, forwardRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import BottomSheet, {
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  getBottomTabBarHeight,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../assets';
import { BlurBackground, Text } from '../common';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { InviteUserType } from '../types';
import { Strings } from '../locales';
import { useGetIsUserPermitted } from '../hooks';

interface MoreOptionBottomSheetModalProps {
  onChange: (index: number) => void;
  activeIndex: number;
  navigation: any;
  backdrop?: boolean;
  onBackDropClick?: () => void;
  onAddCustomerModal?: () => void;
}

export const MoreOptionBottomSheetModal = forwardRef(
  (props: MoreOptionBottomSheetModalProps, ref: Ref<BottomSheet>) => {
    const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
    const bottomInsets = React.useMemo(
      () => bottomTabBarHeight,
      [bottomTabBarHeight]
    );
    const {
      onChange,
      navigation,
      backdrop,
      onBackDropClick,
      onAddCustomerModal,
    } = props;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const Blur = React.useCallback(() => {
      return backdrop && <BlurBackground onPress={onBackDropClick} />;
    }, [backdrop]);

    const loggedInUserType = useGetLoggedInUserType();
    const isNotDistributor = loggedInUserType !== InviteUserType.DISTRIBUTOR;
    const isUserAllowedToAddCustomer = useGetIsUserPermitted([
      'customer_write',
    ]);

    const moreOptions = [
      {
        key: ['sales'],
        name: Strings.ADD_CUSTOMER,
        icon: <SVGS.PlusIconBlack />,
        onPress: () => {
          onBackDropClick?.();
          onAddCustomerModal?.();
        },
        permission: isUserAllowedToAddCustomer,
      },
      // {
      //   key: ['sales', 'distributor'],
      //   name: Strings.CREATE_ORDER,
      //   icon: <SVGS.CreateOrder />,
      //   onPress: () => {
      //     onBackDropClick?.();
      //     navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      //       screen: ZONOAPPROUTES.CREATE_ORDER_FROM_THREAD_SCREEN,
      //     });
      //   },
      //   permission: true,
      // },
      {
        key: ['sales'],
        name: Strings.VIEW_PENDING_INVOICES,
        icon: <SVGS.EditBlack />,
        onPress: () => {
          onBackDropClick?.();
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.INVOICE_SCREEN,
            params: {
              isPending: true,
            },
          });
        },
        permission: true,
      },
      {
        key: ['distributor'],
        name: Strings.VIEW_OFFERS_PROMOTIONS,
        icon: <SVGS.OfferLight />,
        onPress: () => {
          onBackDropClick?.();
          navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
            screen: ZONOAPPROUTES.OFFERS_SCREEN,
            params: {
              isPending: true,
            },
          });
        },
        permission: true,
      },
    ];

    const filteredMoreOptions = moreOptions
      .filter((items) => items?.permission)
      ?.filter((item) =>
        isNotDistributor
          ? item.key.includes('sales')
          : item.key.includes('distributor')
      );

    return (
      <BottomSheet
        ref={ref}
        index={-1}
        //@ts-ignore
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        style={[globalStyles.shadowEffect]}
        bottomInset={bottomInsets}
        onChange={onChange}
        backdropComponent={Blur}
        onClose={onBackDropClick}
        enablePanDownToClose
        handleIndicatorStyle={{ width: 0 }}
        backgroundStyle={{ backgroundColor: colors['lightTheme'].transparent }}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[globalStyles.mB100, globalStyles.alignItemsCenter]}
        >
          <View
            style={[
              [
                globalStyles.flex1,
                globalStyles.flexColAlFlexStartJcCenter,
                globalStyles.borderRd6,
                globalStyles.mB30,
                globalStyles.pV8,
                {
                  backgroundColor: colors['lightTheme'].white,
                  width: ACTUAL_WIDTH * 0.6,
                },
              ],
            ]}
          >
            {filteredMoreOptions.map((item, index) => (
              <View key={index}>
                <Pressable
                  style={[
                    globalStyles.pV8,
                    globalStyles.pH16,
                    globalStyles.flexRowAlCenter,
                  ]}
                  onPress={item.onPress}
                >
                  <View
                    style={[
                      globalStyles.alCentJcCenter,
                      { width: ACTUAL_WIDTH * 0.06 },
                    ]}
                  >
                    {item.icon}
                  </View>
                  <Text style={[styles.text, globalStyles.ttHovesMedium14]}>
                    {item.name}
                  </Text>
                </Pressable>
              </View>
            ))}
          </View>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

const styles = StyleSheet.create({
  text: {
    color: colors['lightTheme'].primaryTextBlack,
    marginLeft: 12,
  },
});
