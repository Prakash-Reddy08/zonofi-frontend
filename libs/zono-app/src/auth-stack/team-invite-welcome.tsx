import { TouchableOpacity, View, Text, Image } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { BottomSheetModalWrapper } from '../common';
import { PNGS } from '../assets';

interface TeamInviteWelcomeModalProps {
  ref: React.ForwardedRef<BottomSheetModalMethods>;
  snapPoints: string[];
  userName: string;
  workspaceName: string;
  onOkayPress: () => void;
}
export const TeamInviteWelcomeModal = forwardRef(
  (props: TeamInviteWelcomeModalProps, ref: Ref<BottomSheetModal>) => {
    const { snapPoints, userName, workspaceName, onOkayPress } = props;
    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        index={0}
        hasBlur={false}
        enablePanDownToClose={false}
        containerStyle={[globalStyles.blurBackgroundStyle]}
        onBackAction={() => true}
      >
        <BottomSheetView style={[globalStyles.flex1]}>
          <View
            style={[
              globalStyles.flex1,
              globalStyles.alCentJcCenter,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            <View style={[globalStyles.alCentJcCenter, globalStyles.mT20]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold24,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {Strings.WELCOME}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold24,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {userName}
              </Text>
            </View>
            <Image
              style={[globalStyles.welcomeInviteImage]}
              source={PNGS.TeamWelcome}
            />
            <Text
              style={[
                globalStyles.ttHovesMedium17,
                globalStyles.pH40,
                {
                  color: colors['lightTheme'].secondaryBlack,
                  textAlign: 'center',
                },
              ]}
            >{`${Strings.YOU_ARE_ADDED} ${workspaceName}`}</Text>
            <TouchableOpacity
              onPress={onOkayPress}
              style={[
                globalStyles.width90,
                globalStyles.pV16,
                globalStyles.borderRd16,
                globalStyles.alignItemsCenter,
                globalStyles.mV25,
                {
                  backgroundColor: colors['lightTheme'].black,
                },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  {
                    color: colors['lightTheme'].white,
                  },
                ]}
              >
                {Strings.OKAY}
              </Text>
            </TouchableOpacity>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);