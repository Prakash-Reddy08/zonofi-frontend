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
import { Linking, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../assets';
import { Avatar, BlurBackground } from '../common';
import { colors, fonts, globalStyles } from '../styles';
import { getFormattedName } from '../helpers';
import { Strings, ZONOAPPROUTES } from '../constants';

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
    console.log('props------>', props);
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
    console.log('!!!companyName----->', !!!companyName);

    const openWhatsApp = () => {
      Linking.openURL(
        `whatsapp://send?phone=${teamMember?.mobile || ''}&text=Hi`
      );
    };

    const onPressMessage = () => {
      navigation.navigate(
        ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK,
        { screen: ZONOAPPROUTES.THREAD_SCREEN }
      );
      onBackDropClick();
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
                  fonts.ttHovesDemiBold,
                  globalStyles.mB3,
                  {
                    color: colors['lightTheme'].primaryTextBlack,
                    fontSize: 20,
                  },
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
                  fonts.ttHovesRegular,
                  { color: '#626F86', fontSize: 14 },
                ]}
              >
                {!!companyName
                  ? `${getFormattedName(companyName)}`
                  : `Sales Rep · ${getFormattedName(
                      selectedPrincipal?.spaceName || ''
                    )}`}
              </Text>
            </View>
            <View
              style={[
                { width: '80%', flex: 1 },
                !!companyName
                  ? globalStyles.flexRowAlCenterJcCenter
                  : globalStyles.flexRowAlCenterJcSpaceBetn,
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
              {!!!companyName && (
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
