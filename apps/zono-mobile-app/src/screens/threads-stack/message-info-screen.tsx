import { ScrollView, TouchableOpacity, View } from 'react-native';
import {
  Text,
  SVGS,
  colors,
  Strings,
  Divider,
  TopHeader,
  globalStyles,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  getMetricValue,
  ThreadsStackNavProps,
  ScreenWrapper,
} from '@zonofi/zono-app';
import { MessageTemplate } from '@zonofi/chats-native';

const messageDate = (timetoken: string) => {
  const dateTime = new Date(parseInt(timetoken) / 10000);
  const dt = dateTime.toISOString();
  const date = new Date(dt);
  return date
    .toLocaleString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
    .replace(/(\w+)\s(\d+),/, '$2 $1');
};

const getErrorMessage = (
  errorObj: Record<string, { uuid: string; actionTimetoken: string | number }[]>
) => {
  if (!errorObj || Object.keys(errorObj)?.length === 0) return 'Error';
  const key = Object.keys(errorObj)[0];
  const errorMessage = key?.split('|')[1]?.trim();
  return errorMessage?.slice(0, -1) || 'Error';
};

export const MessageInfoScreen: React.FC<
  ThreadsStackNavProps<'MessageInfoScreen'>
> = ({ navigation, route }) => {
  const { msgEnvolope } = route?.params ?? {};
  const { actions = {}, timetoken = '' } = msgEnvolope;
  const { failure = {}, status = {} } = actions;

  const msgTime = messageDate(String(timetoken));

  const messageStatus =
    Object.keys(failure)?.length > 0
      ? [
          {
            id: 0,
            title: getErrorMessage(failure),
            icon: <SVGS.ThreadWarning />,
            value: '',
            first: true,
            last: true,
            textColor: colors['lightTheme'].red70Opacity,
            iconBackgroundColor: colors['lightTheme'].transparent,
          },
        ]
      : [
          {
            id: 0,
            title: Strings.SEEN,
            icon: <SVGS.DoubleTickBlue height={15} width={17} />,
            value: getMetricValue(status?.MESSAGE_SEEN?.length),
            first: true,
            textColor: undefined,
            iconBackgroundColor: undefined,
          },
          {
            id: 1,
            title: Strings.DELIVERED,
            icon: <SVGS.DoubleTick height={15} width={17} />,
            value:
              !status?.MESSAGE_DELIVERED ||
              status?.MESSAGE_DELIVERED?.length === 0
                ? getMetricValue(status?.MESSAGE_SEEN?.length)
                : getMetricValue(status?.MESSAGE_DELIVERED?.length),
            textColor: undefined,
            iconBackgroundColor: undefined,
          },
          {
            id: 2,
            title: Strings.SENT,
            icon: <SVGS.TickBlack height={25} width={25} />,
            value: getMetricValue(status?.MESSAGE_SENT?.length),
            last: false,
            textColor: undefined,
            iconBackgroundColor: undefined,
          },
          {
            id: 3,
            title: Strings.ORDER_AND_SUBMITTED,
            icon: <SVGS.TickBlack height={25} width={25} />,
            value: getMetricValue(status?.SubmittedByCustomer?.length),
            last: true,
            textColor: undefined,
            iconBackgroundColor: undefined,
          },
        ];

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={Strings.MESSAGE_INFO}
        subHeaderText={msgTime}
        onGoBack={() => navigation?.canGoBack() && navigation?.goBack()}
      />
      <Divider style={{ backgroundColor: colors['lightTheme'].grayishblue }} />
      {/* Message template */}
      <View
        style={[
          globalStyles.p10,
          { maxHeight: ACTUAL_HEIGHT * 0.5, alignItems: 'flex-end' },
        ]}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <MessageTemplate onLongPress={() => {}} envelope={msgEnvolope} />
        </ScrollView>
      </View>

      <Divider style={{ backgroundColor: colors['lightTheme'].midGrey }} />
      {/* Message Status */}
      <View
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].grayishblue },
        ]}
      >
        <View style={[globalStyles.m16]}>
          {messageStatus.map((item, index) => (
            <View key={index}>
              <TouchableOpacity
                activeOpacity={1}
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
                      {
                        backgroundColor:
                          item?.iconBackgroundColor ||
                          colors['lightTheme'].grayishblue,
                      },
                    ]}
                  >
                    {item?.icon}
                  </View>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      item?.textColor ? globalStyles.mL8 : globalStyles.mL12,
                      {
                        color:
                          item?.textColor ||
                          colors['lightTheme'].secondaryBlack,
                        maxWidth: ACTUAL_WIDTH * 0.7,
                      },
                    ]}
                  >
                    {item.title}
                  </Text>
                </View>
                <View style={[globalStyles.flexRowAlCenter]}>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      globalStyles.mR10,
                      { color: colors['lightTheme'].tertiaryTextBlack },
                    ]}
                  >
                    {item.value}
                  </Text>
                  {/* <SVGS.GreyLeftArrow /> */}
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
                      width: ACTUAL_WIDTH * 0.77,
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
    </ScreenWrapper>
  );
};
