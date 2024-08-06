import {
  ACTUAL_WIDTH,
  SVGS,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  Linking,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { QuickLinksStackNavProps } from '../../navigation';

interface HelpCard {
  onPress: () => void;
  Icon: React.ReactElement;
  text: string;
}
const HelpCard: React.FC<HelpCard> = ({ onPress, Icon, text }) => {
  return (
    <TouchableOpacity
      style={[
        globalStyles.flexColAlCenterJcCenter,
        globalStyles.pV20,
        globalStyles.borderRd8,
        globalStyles.borderSolid,
        {
          borderColor: colors['lightTheme'].grey25Opacity,
          width: ACTUAL_WIDTH * 0.4,
        },
      ]}
      onPress={onPress}
    >
      {Icon}
      <Text
        style={[
          globalStyles.mT6,
          globalStyles.poppinMedium16,
          { color: colors['lightTheme'].lightBlack80Opacity },
        ]}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
};

export const HelpScreen: React.FC<QuickLinksStackNavProps<'HelpScreen'>> = ({
  navigation,
}) => {
  const cardData = [
    {
      onPress: () => Linking.openURL(Strings.ZONO_SUPPORT_PHONE_LINK),
      Icon: <SVGS.CALL />,
      text: Strings.CALL_SUPPORT,
    },
    {
      onPress: () => Linking.openURL(Strings.ZONO_SUPPORT_MAIL_LINK),
      Icon: <SVGS.MAIL />,
      text: Strings.EMAIL_US,
    },
    {
      onPress: () => navigation.navigate(ZONOAPPROUTES.FAQ_SCREEN),
      Icon: <SVGS.FAQ />,
      text: Strings.FAQ,
    },
  ];
  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].tertiary },
      ]}
    >
      <View
        style={[
          globalStyles.m16,
          globalStyles.p16,
          globalStyles.borderRd6,
          { backgroundColor: colors['lightTheme'].secondary },
          globalStyles.shadowGrey90Effect,
        ]}
      >
        <Text
          style={[
            globalStyles.poppinSemiBold16,
            { color: colors['lightTheme'].black },
          ]}
        >
          {Strings.HELP_QUERY}
        </Text>
        <Text
          style={[
            globalStyles.poppinRegular12,
            globalStyles.mB4,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {Strings.HELP_QUERY_DETAILS}
        </Text>
        <View
          style={[
            globalStyles.flexRow,
            globalStyles.flexWrap,
            globalStyles.gap6,
            globalStyles.mB6,
            globalStyles.mT16,
          ]}
        >
          {cardData.map((cardProps) => (
            <HelpCard {...cardProps} />
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};
