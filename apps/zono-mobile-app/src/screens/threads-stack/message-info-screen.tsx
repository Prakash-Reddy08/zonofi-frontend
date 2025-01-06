import { ScrollView, TouchableOpacity, View } from 'react-native';
import {
  Divider,
  Strings,
  ThreadsStackNavProps,
  TopHeader,
  colors,
  globalStyles,
  Text,
  ACTUAL_WIDTH,
  SVGS,
  ACTUAL_HEIGHT,
} from '@zonofi/zono-app';
import { MessageTemplate } from '@zonofi/chats-native';

export const MessageInfoScreen: React.FC<
  ThreadsStackNavProps<'MessageInfoScreen'>
> = ({ navigation, route }) => {
  const { msgEnvolope } = route?.params ?? {};
  const messageStatus = [
    {
      id: 0,
      title: 'Seen',
      icon: <SVGS.BlueTick />,
      value: 25,
      first: true,
    },
    {
      id: 1,
      title: 'Delivered',
      icon: <SVGS.TickBlack />,
      value: 80,
    },
    {
      id: 2,
      title: 'Sent',
      icon: <SVGS.TickBlack />,
      value: 100,
      last: true,
    },
  ];

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={'Message Info'}
        subHeaderText={''}
        onGoBack={() => {
          navigation?.canGoBack() && navigation?.goBack();
        }}
      />
      <Divider style={{ backgroundColor: colors['lightTheme'].grayishblue }} />

      <View
        style={[
          globalStyles.p10,
          { maxHeight: ACTUAL_HEIGHT * 0.6, alignItems: 'flex-end' },
        ]}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <MessageTemplate onLongPress={() => {}} envelope={msgEnvolope} />
        </ScrollView>
      </View>
      <Divider style={{ backgroundColor: colors['lightTheme'].midGrey }} />
      <View
        style={{
          flex: 1,
          backgroundColor: colors['lightTheme'].grayishblue,
        }}
      >
        <View style={[globalStyles.m16]}>
          {messageStatus.map((item, index) => (
            <View key={index}>
              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.pV10,
                  globalStyles.pL14,
                  globalStyles.pR25,
                  item.first && globalStyles.borderRdTop12,
                  item.first && globalStyles.pT16,
                  item.last && globalStyles.borderRdBottom12,
                  item.last && globalStyles.pB16,
                  { backgroundColor: colors['lightTheme'].white },
                ]}
              >
                <View style={[globalStyles.flexRowAlCenter]}>
                  <View
                    style={[
                      globalStyles.WH36,
                      globalStyles.borderRd100,
                      globalStyles.alCentJcCenter,
                      { backgroundColor: colors['lightTheme'].grayishblue },
                    ]}
                  >
                    {item.icon}
                  </View>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      globalStyles.mL12,
                      { color: colors['lightTheme'].secondaryBlack },
                    ]}
                  >
                    {item.title}
                  </Text>
                </View>
                <View style={[globalStyles.flexRowAlCenter]}>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      globalStyles.mR20,
                      { color: colors['lightTheme'].tertiaryTextBlack },
                    ]}
                  >
                    {item.value}
                  </Text>
                  <SVGS.GreyLeftArrow />
                </View>
              </TouchableOpacity>
              {index !== messageStatus.length - 1 && (
                <View style={[globalStyles.flexRow]}>
                  <Divider
                    style={{
                      width: ACTUAL_WIDTH * 0.15,
                      backgroundColor: colors['lightTheme'].white,
                      height: 1.25,
                    }}
                  />
                  <Divider
                    style={{
                      width: ACTUAL_WIDTH * 0.75,
                      alignSelf: 'flex-end',
                      backgroundColor: colors['lightTheme'].cloudedPearl,
                    }}
                  />
                </View>
              )}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};
