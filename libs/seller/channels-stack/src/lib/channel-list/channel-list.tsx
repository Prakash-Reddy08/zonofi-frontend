import React, { useContext } from 'react';
import {
  dispatch,
  selectChannelInfo,
  unreadMessegeObjectDecreaseInTree,
} from '@zonofi/seller-rtk-store';
import { hash } from '@zonofi/seller-utilities';
import {
  colors,
  fontConfig,
  titleTruncate,
  useAppNavigation,
  ThemeContext
} from '@zonofi/shared';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { Platform, StyleSheet } from 'react-native';
import { Text, View, TouchableOpacity } from 'react-native';
import { useTheme } from 'react-native-paper';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useSearchParams } from 'react-router-dom';

export const ChannelList = (props: any) => {
  const themeOld = useTheme();
  const currentTheme = useContext(ThemeContext);
  const  theme  = currentTheme?.theme;
  // const navigation = useNavigation();
  const { appNavigation } = useAppNavigation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { channel, key } = props;

  const channelName = channel?.channelName;
  const unreadMessageCountFontColor = channel?.unreadMessageCount
    ? //@ts-ignore
    themeOld.colors.white
    : '#9295a5';

    const backGrounds = [
      //@ts-ignore
      theme.listItems.listItemColor1,
      //@ts-ignore
      theme.listItems.listItemColor2,
      //@ts-ignore
      theme.listItems.listItemColor3,
      //@ts-listItems
      theme.listItems.listItemColor4,
      //@ts-ignore
      theme.listItems.listItemColor5,
      //@ts-ignore
      theme.listItems.listItemColor6,
      //@ts-ignore
      theme.listItems.listItemColor7,
      //@ts-ignore
      theme.listItems.listItemColor8,
      //@ts-ignore
      theme.listItems.listItemColor9,
      //@ts-ignore
      theme.listItems.listItemColor10,
      //@ts-ignore
      theme.listItems.listItemColor11,
    ];

  // const backGrounds = [
  //   colors.pastelRed.color,
  //   colors.chineseGold.color,
  //   colors.middleBlue.color,
  //   colors.acidGreen.color,
  //   colors.titaniumYellow.color,
  //   colors.seaGreenCrayola.color,
  //   colors.vividOrchid.color,
  //   colors.blue.color,
  //   colors.byzontine.color,
  //   colors.uclaBlue.color,
  // ];
  const bgColor = backGrounds[hash(channelName, backGrounds.length)];

  React.useEffect(() => {
    if (key === 0) {
      dispatch(selectChannelInfo({ id: channel?.id }));
    }
  }, []);

  return (
    <View>
      <TouchableOpacity
        style={styles.itemStyle}
        onPress={() => {
          //TO-DO
          Platform.OS === 'web'
            ? setSearchParams({ channelId: channel.id })
            : appNavigation(
              (SELLER_NATIVE_APP_ROUTES.CHATS_STACK,
              {
                screen: SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
                params: { channelId: channel?.id },
              })
            );
          dispatch(selectChannelInfo({ id: channel?.id }));
          if (channel.channelType === 'C') {
            const payload = {
              id: channel.id,
              unreadMessageCount: channel.unreadMessageCount,
            };
            unreadMessegeObjectDecreaseInTree(payload);
          }
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingLeft: 10
          }}
        >
          <Text
            style={{
              color: bgColor,
              paddingRight: wp(0.7),
              ...fontConfig.default.bold,
              fontSize: 18,
            }}
          >
            #
          </Text>
          <Text
            style={[
              {
                color: theme.enableEdit ? unreadMessageCountFontColor : theme.text.primary ,
                alignItems: 'center',
                textTransform: 'capitalize',
                ...fontConfig.default.medium,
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
                themeOld.fonts.regular,
                themeOld.fonts.thin,
                {
                  color: theme?.text.primary,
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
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

export default ChannelList;
