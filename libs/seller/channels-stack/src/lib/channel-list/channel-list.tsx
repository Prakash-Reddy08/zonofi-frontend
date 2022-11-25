import { useNavigation } from '@react-navigation/native';
import { unreadMessegeObjectDecreaseInTree } from '@zonofi/seller-rtk-store';
import { hash } from '@zonofi/seller-utilities';
import { colors, fontConfig, titleTruncate } from '@zonofi/shared';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { StyleSheet } from 'react-native';
import { Text, View, TouchableOpacity } from 'react-native';
import { useTheme } from 'react-native-paper';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

export const ChannelList = (props: any) => {
  const theme = useTheme();
  const navigation = useNavigation();
  const { channel } = props;

  const channelName = channel?.channelName;
  const unreadMessageCountFontColor = channel?.unreadMessageCount
    ? //@ts-ignore
      theme.colors.white
    : '#9295a5';

  const backGrounds = [
    colors.pastelRed.color,
    colors.chineseGold.color,
    colors.middleBlue.color,
    colors.acidGreen.color,
    colors.titaniumYellow.color,
    colors.seaGreenCrayola.color,
    colors.vividOrchid.color,
    colors.blue.color,
    colors.byzontine.color,
    colors.uclaBlue.color,
  ];
  const bgColor = backGrounds[hash(channelName, backGrounds.length)];
  return (
    <View>
      <TouchableOpacity
        style={styles.itemStyle}
        onPress={() => {
          // navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK, {
          //   screen: SELLER_NATIVE_APP_ROUTES.CHANNEL_DETAILS_SCREEN,
          //   params: { channelId: channel?.id },
          // })
          navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHATS_STACK, {
            screen: SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
            params: { channelId: channel?.id },
          });
          if (channel.channelType === 'C') {
            const payload = {
              id: channel.id,
              unreadMessageCount: channel.unreadMessageCount,
            };
            unreadMessegeObjectDecreaseInTree(payload);
          }
        }}
        // isSelectedChannelId={isSelectedChannelId}
        // onPress={() => {
        //   AnalyticsService.logEvent({
        //     category: 'Channels',
        //     action: `${channelName}_chat_channel_open`,
        //   });
        //   if (channel?.id) {
        //     onChannelPress(channel);
        //     unreadMessegeCountChannel();
        //     // linkTo(`/admin/reports`);
        //     // navigation.navigate()
        //   }
        // }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            // justifyContent: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text
            style={{
              color: bgColor,
              paddingRight: wp(4),
              ...fontConfig.default.bold,
              fontSize: 18,
            }}
          >
            #
          </Text>
          <Text
            style={[
              // theme.fonts.medium,
              {
                color: unreadMessageCountFontColor,
                alignItems: 'center',
                textTransform: 'capitalize',
                ...fontConfig.default.regular,
              },
            ]}
          >
            {titleTruncate(channelName, 32)}
          </Text>
        </View>
        {channel?.unreadMessageCount && channel?.unreadMessageCount !== '0' ? (
          <View style={styles.unreadmsgCountView}>
            <Text
              style={[
                theme.fonts.regular,
                theme.fonts.thin,
                {
                  color: theme.colors.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                  alignSelf: 'center',
                  marginLeft: -2,
                  marginTop: -1,
                },
              ]}
            >
              {channel.unreadMessageCount}
            </Text>
          </View>
        ) : null}
        {/* <TouchableOpacity
          style={{marginRight: 10}}
          onPress={() => setIsOpenModal(true)}>
          <Icon type='material-community'
            name="dots-horizontal"
            size={30}
            color="#9295a5"
          />
        </TouchableOpacity> */}
      </TouchableOpacity>
      {/* {isOpenModal && (
        <MobileActionModal
          isModalVisible={isOpenModal}
          onModalClose={() => {
            setIsOpenModal(false);
          }}
          leaveChannel={leaveChannel}
          onPinChannel={() => console.log('hi')}
          isTitle={true}
          title={channelName ?? 'unknown'}
          subTitle={channel?.membersCount}
          channelType={channel?.accessType}
          actionButton={channelActions}
        />
      )} */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    // paddingHorizontal: '22',
    paddingTop: 5,
    paddingBottom: 5,
    marginTop: 3,
    alignItems: 'center',
  },
  itemStyle: {
    paddingVertical: 9,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  imageStyle: {
    width: 22,
    height: 22,
    // backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginRight: 10,
  },
  unreadmsgCountView: {
    width: 22,
    height: 22,
    backgroundColor: '#e85b49',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
    alignSelf: 'center',
    // position: 'absolute',
    right: 10,
    alignContent: 'flex-end',
    top: 4,
    borderRadius: 71,
  },
});
