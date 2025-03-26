import React, { Ref, forwardRef } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { BottomSheetModalWrapper, GradientButton, Text } from '../common';
import Icon from 'react-native-easy-icon';

interface ChannelMemberInviteModalProps {
  onClose: () => void;
  channelName: string;
  handleInviteAccept: () => void;
  isLoading: boolean;
}

export const ChannelMemberInviteModal = forwardRef(
  (props: ChannelMemberInviteModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose, channelName = '', handleInviteAccept, isLoading } = props;

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        hasBlur={true}
        enablePanDownToClose={false}
        onBackAction={() => true}
        handleIndicatorStyle={{ width: 0 }}
      >
        <BottomSheetView style={[globalStyles.pH20]}>
          <View
            style={[
              globalStyles.flex1,
              globalStyles.mV10,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold20,
                  {
                    color: colors['lightTheme'].secondaryBlack,
                  },
                ]}
              >
                {Strings.ACCEPT_Invitation}
              </Text>
              <TouchableOpacity activeOpacity={0.7} onPress={onClose}>
                <Icon
                  type={'antdesign'}
                  name={'close'}
                  size={24}
                  color={colors['lightTheme'].secondaryBlack}
                />
              </TouchableOpacity>
            </View>
            <Text
              style={[
                globalStyles.ttHovesRegular16,
                globalStyles.mT20,
                {
                  color: colors['lightTheme'].tertiaryTextBlack,
                },
              ]}
            >
              {Strings.CONGO_UR_INVITED}
              <Text
                style={[globalStyles.ttHovesDemiBold16]}
              >{`${channelName}`}</Text>
              {Strings.CHANNEL_CLICK}
              <Text
                style={[globalStyles.ttHovesDemiBold16]}
              >{`"${Strings.ACCEPT_}"`}</Text>
              {Strings.CHANNEL_WELCOME}
            </Text>
            <View style={[globalStyles.mV25]}>
              <GradientButton
                onPress={handleInviteAccept}
                text={Strings.ACCEPT_}
                gradientColor={Object.values(
                  colors['lightTheme'].secondaryGradient
                )}
                isLoading={isLoading}
              />
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
