import BottomSheet, {
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  TeamMember,
  getBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { Linking, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../assets';
import { Avatar, BlurBackground } from '../common';
import { Strings, ZONOAPPROUTES } from '../constants';
import { colors, fonts, globalStyles } from '../styles';
import { getFormattedName } from '../helpers';

interface PrincipalDetailsBottomSheetModalProps {
  onChange: (index: number) => void;
  activeIndex: number;
  navigation: any;
  backdrop?: boolean;
  onBackDropClick?: () => void;
  selectedPrincipal?: any;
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
              />
            </View>
            <View>
              <Text
                style={[
                  fonts.ttHovesDemiBold,
                  globalStyles.mB3,
                  { color: '#091E42', fontSize: 20 },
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
                {`Sales Rep · ${getFormattedName(teamMember?.name || '')}`}
              </Text>
            </View>
            <View
              style={[
                { width: '80%' },
                globalStyles.flexRowAlCenterJcSpaceBetn,
              ]}
            >
              <Pressable
                style={[
                  globalStyles.flexRowAlCenterJcCenter,
                  {
                    borderRadius: 20,
                    backgroundColor: '#0067FF',
                    padding: 7,
                    paddingHorizontal: 20,
                  },
                ]}
                onPress={openDailPaid}
              >
                <View>
                  <SVGS.PhoneLight />
                </View>
                <Text style={{ color: colors.lightTheme.white }}>
                  Make a call
                </Text>
              </Pressable>
              <Pressable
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
                onPress={() => null}
              >
                <View
                  style={[
                    {
                      backgroundColor: colors['lightTheme'].grey25Opacity,
                      position: 'absolute',
                      top: 0.1,
                      right: 9,
                    },
                    globalStyles.borderRd10,
                  ]}
                >
                  <Text
                    style={[
                      globalStyles.padding1,
                      globalStyles.pH2,
                      {
                        fontSize: 8,
                        ...fonts.ttHovesDemiBold,
                        color: '#172B4D',
                      },
                    ]}
                  >
                    COMING SOON
                  </Text>
                </View>
                <View>
                  <SVGS.ThreadsWhite />
                </View>
                <Text style={{ color: colors.lightTheme.white, paddingTop: 2 }}>
                  Message
                </Text>
              </Pressable>
            </View>
          </View>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);
