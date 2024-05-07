import { useNavigation } from '@react-navigation/native';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  Avatar,
  Strings,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { Text, TextInput, View } from 'react-native';
import Icon from 'react-native-easy-icon';

export const ConversationScreen: React.FC = () => {
  const channel = useAppSelector(getCurrentChannel);
  const { channelName, customers = [], teamMembers = [] } = channel;
  const subHeaderText = `${customers.length + teamMembers.length} Members`;
  const navigation = useNavigation();
  const onGoBack = () => {
    navigation.canGoBack && navigation.goBack();
  };
  return (
    <View style={globalStyles.flex1}>
      <TopHeader
        headerText={channelName}
        subHeaderText={subHeaderText}
        onGoBack={onGoBack}
      />

      <View
        style={[
          globalStyles.flex1,
          globalStyles.flexColAlCenterJcFlexEnd,
          {
            backgroundColor: colors['lightTheme'].white,
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
          },
        ]}
      >
        <View
          style={[
            globalStyles.flexColAlCenterJcCenter,
            globalStyles.mH16,
            globalStyles.mB16,
          ]}
        >
          <Avatar size={60} title={channelName} />
          <Text
            style={[
              globalStyles.ttHovesDemiBold20,
              {
                color: colors['lightTheme'].primaryTextBlack,
              },
            ]}
          >
            {channelName}
          </Text>
          <Text
            style={[
              globalStyles.mV8,
              globalStyles.ttHovesRegular16,
              { color: colors['lightTheme'].darkGrey },
            ]}
          >
            {Strings.EMPTY_CHANNEL_MESSAGE}
          </Text>
        </View>
        <View
          style={[
            globalStyles.flexRowAlCenterJcFlexStart,
            globalStyles.pH16,
            globalStyles.pV16,
            globalStyles.borderRdTop16,
          ]}
        >
          <Icon
            type="antdesign"
            name="pluscircle"
            color={colors['lightTheme'].brandiesBlue}
            size={34}
          />

          <View
            style={[
              globalStyles.flex1,
              globalStyles.flexRowAlCenterJcFlexStart,
              globalStyles.mH16,
              globalStyles.pH16,
              globalStyles.borderRd8,
              {
                backgroundColor: colors['lightTheme'].background,
              },
            ]}
          >
            <TextInput
              placeholder="Type your message..."
              style={[
                globalStyles.flex1,
                {
                  backgroundColor: colors['lightTheme'].background,
                },
              ]}
            />
            <Icon
              type="font-awesome"
              name="microphone"
              color={colors['lightTheme'].textPrimaryGrey}
              size={24}
            />
          </View>
        </View>
      </View>
    </View>
  );
};
