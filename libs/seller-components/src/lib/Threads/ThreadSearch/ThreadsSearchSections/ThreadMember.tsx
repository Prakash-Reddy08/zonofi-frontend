import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import CustomAvatar from '../../../CustomAvatar';
import EStyleSheet from 'react-native-extended-stylesheet';
import { imageTitle, isWeb } from '@zonofi/seller-helpers';
import { useLinkTo } from '@react-navigation/native';

const Members = (props) => {
  const {
    searchThread,
    createSingleThread,
    workspaceId,
    setThreadSearch,
    threadChannels,
  } = props;
  const linkTo = useLinkTo();

  const handleMemberRedirect = (channelId, userId) => {
    const userss = {
      userId: userId,
    };

    if (channelId) {
      setThreadSearch('');

      linkTo(`/admin/threads/chat?threadChannelID=${channelId}`);
    }
    if (!channelId) {
      createSingleThread({
        workspaceId,
        userss: userss,
        linkTo: linkTo,
        setThreadSearch: setThreadSearch,
      });
    }
  };

  return (
    <>
      {searchThread?.length > 0 && (
        <View
          style={
            //@ts-ignore
            isWeb() && !threadChannels?.length > 0
              ? styles.mainContainerMemberWeb
              : styles.mainContainerMemberMobile
          }
        >
          <View
            style={
              threadChannels?.length > 0
                ? styles.memberHeaderViewWithThreadPresent
                : styles.memberHeaderViewWithNoThreadPresent
            }
          >
            <Text
              style={
                isWeb()
                  ? //@ts-ignore
                    !threadChannels.length > 0
                    ? styles.memberHeaderWebWithNoThreadPresent
                    : styles.memberHeaderWebWithThreadPresent
                  : styles.memberHeaderMobile
              }
            >
              member
            </Text>

            {true && <Text style={styles.memberHeaderSideline}></Text>}
          </View>

          <View style={styles.avtarContainerWithThreadPresent}>
            {searchThread &&
              searchThread?.map((el) => (
                <TouchableOpacity
                  style={
                    isWeb()
                      ? //@ts-ignore
                        !threadChannels?.length > 0
                        ? styles.ThreadAvtarViewWebWithNoThreadPresent
                        : styles.ThreadAvtarViewWebWithThreadPresent
                      : styles.ThreadAvtarViewMobile
                  }
                  onPress={() => handleMemberRedirect(el.channelId, el.userId)}
                >
                  <View>
                    <CustomAvatar
                      style={
                        //@ts-ignore
                        isWeb() && !threadChannels.length > 0
                          ? styles.threadMemberAvatarWithNoThread
                          : styles.threadMemberAvatarMobileWithThread
                      }
                      userName={el.channelName}
                      title={imageTitle(el.channelName, 1)}
                    />
                  </View>

                  <Text
                    style={
                      //@ts-ignore
                      isWeb() && !threadChannels.length > 0
                        ? styles.threadMemberNameMobile
                        : styles.threadMemberNameWeb
                    }
                  >
                    {el.channelName}
                  </Text>
                </TouchableOpacity>
              ))}
          </View>
        </View>
      )}
    </>
  );
};

const styles = EStyleSheet.create({
  // WEB
  imageStyle: {
    width: '43rem',
    height: '42rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: '72rem',
    position: 'absolute',
    left: 7,
  },
  MemberTextWeb: {
    flexDirection: 'row',
    height: 18,
    textAlign: 'center',
    // borderColor: 'red',
    marginLeft: '7%',
    // borderWidth: 1,
    color: '#9295a5',
    fontSize: 10,
  },

  MemberTextMobile: {
    flexDirection: 'row',
    height: 18,
    width: 60,
    textAlign: 'center',
    // borderColor: 'red',
    marginLeft: '3%',
    // borderWidth: 1,
    color: '#9295a5',
  },
  threadMemberNameMobile: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: '3%',
    marginLeft: '3.4%',
  },
  threadMemberNameWeb: {
    color: 'white',
    marginLeft: isWeb() ? '7%' : '-9%',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: '2%',
  },

  threadMemberAvatarWithNoThread: {
    width: 41,
    height: 41,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  threadMemberAvatarMobileWithThread: {
    width: 41,
    height: 41,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: isWeb() ? '33%' : '15%',
  },

  ThreadAvtarViewWebWithNoThreadPresent: {
    height: 41,
    width: 300,
    flexDirection: 'row',
    marginTop: 9,
  },
  ThreadAvtarViewWebWithThreadPresent: {
    height: 41,
    flexDirection: 'row',
    marginTop: 9,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  ThreadAvtarViewMobile: {
    height: 41,
    flexDirection: 'row',
    marginTop: 14,
  },
  avtarContainerWithThreadPresent: {
    marginTop: 2,
    height: isWeb() ? 158 : 180,
    width: '100%',
  },
  memberHeaderWebWithThreadPresent: {
    flexDirection: 'row',
    height: 18,
    marginLeft: '6%',
    color: '#9295a5',
    fontSize: 10,
  },
  memberHeaderWebWithNoThreadPresent: {
    flexDirection: 'row',
    height: 18,
    color: '#9295a5',
    fontSize: 12,
  },
  memberHeaderMobile: {
    flexDirection: 'row',
    height: 18,
    width: 60,
    textAlign: 'center',
    marginLeft: '3%',
    color: '#9295a5',
  },
  memberHeaderSideline: {
    borderBottomColor: '#34353E',
    borderBottomWidth: isWeb() ? 0.5 : 1,
    height: 0,
    width: isWeb() ? '100%' : '100%',
    marginTop: isWeb() ? 6.5 : 10,
    marginLeft: '1%',
  },
  memberHeaderViewWithNoThreadPresent: {
    flexDirection: 'row',
    height: 18,
    width: isWeb() ? '' : '100%',
  },
  memberHeaderViewWithThreadPresent: {
    flexDirection: 'row',
    height: 18,
    width: '100%',
  },
  mainContainerMemberWeb: {
    width: '40%',
    alignSelf: 'center',
  },
  mainContainerMemberMobile: {
    alignSelf: 'center',
    width: '100%',
  },
});

export default Members;
