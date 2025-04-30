import {
  ACTUAL_WIDTH,
  SVGS,
  ScreenWrapper,
  Strings,
  Text,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { Linking, TouchableOpacity, View } from 'react-native';
import { QuickLinksStackNavProps } from '@zonofi/zono-app';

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
          globalStyles.ttHovesMedium16,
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
  ];
  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].tertiary }]}
    >
      <TopHeader
        headerText={Strings.HELP}
        onGoBack={() => {
          navigation.canGoBack() && navigation.goBack();
        }}
      />
      <View
        style={[
          globalStyles.m16,
          globalStyles.p16,
          globalStyles.borderRd6,
          { backgroundColor: colors['lightTheme'].secondary },
          globalStyles.shadowEffect,
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].black },
          ]}
        >
          {Strings.HELP_QUERY}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesRegular10,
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
    </ScreenWrapper>
  );
};
