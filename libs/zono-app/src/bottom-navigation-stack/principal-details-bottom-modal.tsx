import BottomSheet, {
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  getBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { Pressable, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../assets';
import { Avatar, BlurBackground } from '../common';
import { Strings, ZONOAPPROUTES } from '../constants';
import { colors, fonts, globalStyles } from '../styles';

interface PrincipalDetailsBottomSheetModalProps {
  onChange: (index: number) => void;
  activeIndex: number;
  navigation: any;
  backdrop?: boolean;
  onBackDropClick?: () => void;
  selectedPrincipal?: any;
}

export const PrincipalDetailsBottomSheetModal = forwardRef(
  (props: PrincipalDetailsBottomSheetModalProps, ref: Ref<BottomSheet>) => {
    const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
    console.log('bottomTabBarHeight', bottomTabBarHeight);
    const bottomInsets = React.useMemo(() => 0, [bottomTabBarHeight]);
    const {
      onChange,
      activeIndex,
      navigation,
      backdrop,
      onBackDropClick,
      selectedPrincipal,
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
                title={'Jagadeesh'}
                profileUrl={selectedPrincipal?.profilePic ?? ''}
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
                {selectedPrincipal?.principalName ?? 'Jagadeesh'}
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
                {`Sales Rep · ${selectedPrincipal?.spaceName ?? 'Suruchi'}`}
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
                    borderRadius: 20,
                    backgroundColor: colors.lightTheme.black,
                    padding: 7,
                    paddingHorizontal: 28,
                    marginLeft: 10,
                  },
                ]}
              >
                <View>
                  <SVGS.ThreadsWhite />
                </View>
                <Text style={{ color: colors.lightTheme.white }}>Message</Text>
              </Pressable>
            </View>
          </View>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);
