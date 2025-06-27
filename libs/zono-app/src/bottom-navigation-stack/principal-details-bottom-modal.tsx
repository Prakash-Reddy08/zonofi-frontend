import BottomSheet, {
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  Principal,
  getBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { Linking, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../assets';
import { Avatar, BlurBackground, Text } from '../common';
import { colors, globalStyles } from '../styles';
import { getFormattedName } from '../helpers';
import { ZONOAPPROUTES } from '../constants';
import { Strings } from '../locales';

interface PrincipalDetailsBottomSheetModalProps {
  onChange: (index: number) => void;
  activeIndex: number;
  navigation: any;
  backdrop?: boolean;
  onBackDropClick?: () => void;
  selectedPrincipal?: Principal;
  companyName?: string;
  teamMember: { name: string; mobile: string; profilePic: string };
}

export const PrincipalDetailsBottomSheetModal = forwardRef(
  (props: PrincipalDetailsBottomSheetModalProps, ref: Ref<BottomSheet>) => {
    const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
    const bottomInsets = React.useMemo(() => 0, [bottomTabBarHeight]);
    const {
      onChange,
      activeIndex,
      navigation,
      backdrop,
      onBackDropClick,
      selectedPrincipal,
      teamMember,
      companyName = '',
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

    const openDailPaid = () => {
      Linking.openURL(`tel:${teamMember?.mobile?.slice(3) || ''}`);
    };

    const openWhatsApp = () => {
      Linking.openURL(
        `whatsapp://send?phone=${teamMember?.mobile || ''}&text=Hi`
      );
    };

    const onPressMessage = () => {
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
        screen: ZONOAPPROUTES.THREAD_SCREEN,
      });
      onBackDropClick?.();
    };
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
      >
        <BottomSheetView onLayout={handleContentLayout}>
          <View
            style={[
              globalStyles.pB20,
              globalStyles.pT16,
              globalStyles.flexColAlCenterJcCenter,
            ]}
          >
            <View
              style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.mB10]}
            >
              <Avatar
                title={teamMember?.name || ''}
                profileUrl={teamMember?.profilePic ?? ''}
                styles={[
                  {
                    marginHorizontal: 0,
                    width: 100,
                    height: 100,
                    borderRadius: 50,
                  },
                ]}
                labelStyles={[globalStyles.ttHovesMedium24]}
              />
            </View>
            <View>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold20,
                  globalStyles.mB3,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {getFormattedName(teamMember?.name || '')}
              </Text>
            </View>
            <View
              style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.mB40]}
            >
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  { color: colors['lightTheme'].darkGrey },
                ]}
              >
                {companyName
                  ? `${getFormattedName(companyName)}`
                  : `${Strings.SALES_REP} · ${getFormattedName(
                      selectedPrincipal?.spaceName || ''
                    )}`}
              </Text>
            </View>
            <View
              style={[
                companyName
                  ? globalStyles.flexRowAlCenterJcCenter
                  : globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.flex1,
                globalStyles.width80,
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  globalStyles.flexRowAlCenterJcCenter,
                  globalStyles.borderRd10,
                  globalStyles.pH20,
                  globalStyles.pV6,
                  {
                    backgroundColor: colors['lightTheme'].brandiesBlue,
                  },
                ]}
                onPress={openDailPaid}
              >
                <View>
                  <SVGS.PhoneLight />
                </View>
                <Text style={{ color: colors.lightTheme.white }}>
                  {Strings.MAKE_A_CALL}
                </Text>
              </TouchableOpacity>
              {!companyName && (
                <TouchableOpacity
                  activeOpacity={0.7}
                  style={[
                    globalStyles.flexRowAlCenterJcCenter,
                    {
                      backgroundColor: colors.lightTheme.black,
                    },
                    globalStyles.mL10,
                    globalStyles.pH28,
                    globalStyles.p7,
                    globalStyles.borderRd20,
                  ]}
                  onPress={onPressMessage}
                >
                  <View>
                    <SVGS.ThreadsWhite />
                  </View>
                  <Text
                    style={{ color: colors.lightTheme.white, paddingTop: 2 }}
                  >
                    {Strings.MESSAGE}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);
