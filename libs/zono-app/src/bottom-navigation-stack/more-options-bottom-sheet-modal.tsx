import BottomSheet, {
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  getBottomTabBarHeight,
  getUserData,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SVGS } from '../assets';
import { BlurBackground } from '../common';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { Divider } from 'react-native-paper';
import { InviteUserType } from '../types';

interface MoreOptionBottomSheetModalProps {
  onChange: (index: number) => void;
  activeIndex: number;
  navigation: any;
  backdrop?: boolean;
  onBackDropClick?: () => void;
}

export const MoreOptionBottomSheetModal = forwardRef(
  (props: MoreOptionBottomSheetModalProps, ref: Ref<BottomSheet>) => {
    const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
    const bottomInsets = React.useMemo(
      () => bottomTabBarHeight,
      [bottomTabBarHeight]
    );
    const { onChange, activeIndex, navigation, backdrop, onBackDropClick } =
      props;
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

    const userData = useAppSelector(getUserData);
    // const isSalesRoleEnabled = userData.inviteUserType === InviteUserType.SALES;
    const loggedInUserType = useGetLoggedInUserType();
    const isSalesOrPricipal = loggedInUserType !== InviteUserType.DISTRIBUTOR;

    const moreOptions = [
      {
        key: ['sales'],
        name: Strings.VIEW_PENDING_INVOICES,
        icon: <SVGS.PlaceOrderLight />,
        onPress: () => {
          onBackDropClick();
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.INVOICE_SCREEN,
            params: {
              isPending: true,
            },
          });
        },
      },
      {
        key: ['distributor'],
        name: Strings.VIEW_OFFERS_PROMOTIONS,
        icon: <SVGS.OfferLight />,
        onPress: () => {
          onBackDropClick();
          navigation.navigate(
            ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK,
            {
              screen: ZONOAPPROUTES.OFFERS_SCREEN,
              params: {
                isPending: true,
              },
            }
          );
        },
      },
      {
        key: ['distributor'],
        name: Strings.PLACE_ORDER,
        icon: <SVGS.PlaceOrderLight />,
        onPress: () => {
          onBackDropClick();
          navigation.navigate(
            ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK,
            {
              screen: ZONOAPPROUTES.ZONO_DISTRIBUTOR_PRINCIPAL_SELECTION_SCREEN,
            }
          );
        },
      },
    ];

    const filteredMoreOptions = moreOptions.filter((item) =>
      isSalesOrPricipal
        ? item.key.includes('sales')
        : item.key.includes('distributor')
    );
    return (
      <BottomSheet
        ref={ref}
        index={-1}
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
        backgroundStyle={{ backgroundColor: 'transparent' }}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[{ marginBottom: 100, alignItems: 'center' }]}
        >
          <View
            style={[
              [
                globalStyles.flex1,
                globalStyles.flexColAlFlexStartJcCenter,
                globalStyles.borderRd10,
                globalStyles.mB30,
                {
                  backgroundColor: colors['lightTheme'].white,
                  width: ACTUAL_WIDTH * 0.7,
                },
              ],
            ]}
          >
            {filteredMoreOptions.map((item, index) => (
              <View key={index}>
                <Pressable
                  style={[
                    globalStyles.p18,
                    globalStyles.flexRowAlCenterJcFlexStart,
                  ]}
                  onPress={item.onPress}
                >
                  {item.icon}
                  <Text style={[styles.text, globalStyles.ttHovesMedium16]}>
                    {item.name}
                  </Text>
                </Pressable>
                <Divider style={globalStyles.divider} />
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
    marginLeft: 10,
  },
});
