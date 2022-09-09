import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import CustomAvatar from '../../Web/Avtar';
import { isWeb, imageTitle } from '@zonofi/seller-helpers';
import { useTheme } from 'react-native-paper';
import { useLinkTo } from '@react-navigation/native';
const GroupThread = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const { searchThread, setThreadSearch } = props;
  const linkTo = useLinkTo();
  const renderThreadChannelName = (el) => {
    return (
      <Text
        numberOfLines={1}
        ellipsizeMode="tail"
        style={[
          //@ts-ignore
          theme.fonts.semiBold,
          styles.titleTextStyle,
          {
            //@ts-ignore
            color: theme.colors.white,
            font: 'normal normal medium 14px/21px Fira Sans',
            marginLeft: 5,
            width: '65%',
            overflow: 'hidden',
          },
        ]}
      >
        {el.channelName ? el?.channelName : 'Unknown'}
      </Text>
    );
  };

  const handleRedirectToGroup = (channelId) => {
    if (channelId) {
      setThreadSearch('');
      linkTo(`/admin/threads/chat?threadChannelID=${channelId}`);
    }
  };

  return (
    <View
      style={{
        position: 'relative',
      }}
    >
      {searchThread?.groupThreads?.length >= 1 ? (
        <View
          style={{
            flexDirection: 'row',
            height: 18,
            marginTop: 3,
            // borderColor: 'red',
            // borderWidth: 1,
          }}
        >
          <Text
            style={
              isWeb() ? styles.groupHeaderTextWeb : styles.groupHeaderTextMobile
            }
          >
            Group threads
          </Text>

          <Text
            style={
              isWeb() ? styles.groupHeaderLineWeb : styles.groupHeaderLineMobile
            }
          ></Text>
        </View>
      ) : null}

      {searchThread?.groupThreads?.length >= 1 && (
        <View
          style={{
            flexDirection: 'row',
            height: isWeb() ? 158 : 180,
            marginTop: isWeb() ? 2 : 3,
            // flexDirection: 'column',
          }}
        >
          {searchThread &&
            searchThread?.groupThreads?.map((el) => (
              <TouchableOpacity
                style={{
                  height: 46,
                  width: 300,
                  marginTop: isWeb() ? 3 : 14,
                  flexDirection: 'row',
                }}
                onPress={() => handleRedirectToGroup(el.channelId)}
              >
                <View
                  style={{
                    width: '93%',
                    left: 9,
                    // border: '1px solid red',
                    // width: '17%',
                  }}
                >
                  <CustomAvatar
                    style={styles.imageStyle}
                    userName={el?.channelName ? el.channelName : 'N'}
                    title={imageTitle(el?.channelName ? el.channelName : 'N')}
                    source={''}
                  />
                </View>
                <View
                  style={{
                    width: 280,
                    marginTop: 5,
                    marginLeft: '3%',
                    // borderColor: 'red',
                    // borderWidth: 0.5,
                  }}
                >
                  {renderThreadChannelName(el)}
                </View>
              </TouchableOpacity>
            ))}
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  imageStyle: {
    width: '41rem',
    height: '41rem',
    // backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: '72rem',
    position: 'absolute',
    left: 7,
  },

  groupHeaderTextWeb: {
    color: '#9295a5',
    flexDirection: 'row',
    height: 18,
    width: '26%',
    fontSize: 10,
    marginLeft: '7%',
    position: 'relative',
    // borderColor: 'red',
    // borderWidth: 1,
  },
  groupHeaderTextMobile: {
    color: '#9295a5',
    flexDirection: 'row',
    height: 18,
    // borderColor: 'red',
    // borderWidth: 1,
    marginLeft: '4%',
    position: 'relative',
  },

  groupHeaderLineWeb: {
    borderBottomColor: '#34353E',
    borderBottomWidth: 1,
    height: 0,
    width: '75%',
    marginTop: 6,
    position: 'relative',
    overflow: 'hidden',
    // borderColor: 'yellow',
    // borderWidth: 1,
  },

  groupHeaderLineMobile: {
    borderBottomColor: '#34353E',
    borderBottomWidth: 1,
    height: 0,
    width: '100%',
    marginTop: 9,
    marginLeft: '2%',
    position: 'relative',
    overflow: 'hidden',
    // borderColor: 'blue',
    // borderWidth: 1,
  },
});

export default GroupThread;
