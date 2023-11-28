import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import { QuickLinksStackNavProps } from '../../navigation';
import { colors, globalStyles, AvatarView, SVGS } from '@zonofi/zono-app';
import React from 'react';

interface TopTab {
  Icon: React.ReactElement;
  text: string;
  onPress: () => void;
}
const TopTab: React.FC<TopTab> = ({ Icon, text, onPress }) => {
  return (
    <TouchableOpacity style={[globalStyles.flexRow]} onPress={() => {}}>
      <View style={[globalStyles.flexRow, globalStyles.flex90Percent]}>
        <View style={[globalStyles.mH16]}>
          {Icon}
        </View>
        <Text
          style={[
            globalStyles.poppinRegular16,
            { color: colors['lightTheme'].lightBlack80Opacity },
          ]}
        >
          {text}
        </Text>
      </View>
      <SVGS.GreyLeftArrow />
    </TouchableOpacity>
  );
};
export const AccountScreen: React.FC<
  QuickLinksStackNavProps<'AccountScreen'>
> = () => {
  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        // globalStyles.alignItemsCenter,
        { backgroundColor: colors['lightTheme'].tertiary },
      ]}
    >
      <AvatarView />
      <View style={globalStyles.mT24}>
        <TopTab Icon={<SVGS.BlueAvatarIcon />} text={'Personal Details'} onPress={() => {}} />
        <TopTab Icon={<SVGS.FirmIcon />} text={'Firm Details'} onPress={() => {}} />
        <TopTab Icon={<SVGS.BellStraight />} text={'Notification Settings'} onPress={() => {}} />
      </View>
    </SafeAreaView>
  );
};
