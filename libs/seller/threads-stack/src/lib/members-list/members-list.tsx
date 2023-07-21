import React, { useEffect, useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { CustomAvatar } from '@zonofi/seller-threads-stack';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  getAllThreads,
  useAppSelector,
  getWorkspace,
  useCreateSingleThreadMutation,
  SearchedThreadResponse,
  dispatch,
  selectChannelInfo,
  ChannelType,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, imageTitle } from '@zonofi/shared';

import { useSearchParams } from 'react-router-dom';

interface MembersListProps {
  searchedThreadData: SearchedThreadResponse;
  setThreadSearch: (val: string) => void;
}

const MembersList: React.FC<MembersListProps> = ({
  searchedThreadData,
  setThreadSearch,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const threadsList = useAppSelector(getAllThreads);
  const [createSingleThread, response] = useCreateSingleThreadMutation();
  const workspaceData = useAppSelector(getWorkspace);
  const [, setSearchParams] = useSearchParams();

  const handleMemberRedirect = (channelId: string, userId: string) => {
    const user = {
      userId: userId,
    };
    if (channelId) {
      setThreadSearch('');
      dispatch(selectChannelInfo({ id: channelId, type: ChannelType.Thread }));
      setSearchParams({ threadChannelID: channelId });
    }
    if (!channelId) {
      createSingleThread({ workspaceId: workspaceData?.id, user });
    }
  };

  useEffect(() => {
    if (response?.isSuccess) {
      setThreadSearch('');
      dispatch(
        selectChannelInfo({
          id: response?.data?.channelId,
          type: ChannelType.Thread,
        })
      );
      setSearchParams({ threadChannelID: response?.data?.channelId });
    }
  }, [response]);

  return searchedThreadData?.members?.length > 0 ? (
    <View style={styles.mainContainerMemberWeb}>
      <View
        style={
          threadsList?.length > 0
            ? styles.memberHeaderViewWithThreadPresent
            : styles.memberHeaderViewWithNoThreadPresent
        }
      >
        <Text
          style={[
            !(threadsList.length > 0)
              ? styles.memberHeaderWebWithNoThreadPresent
              : styles.memberHeaderWebWithThreadPresent,
            { color: theme.text.primary },
          ]}
        >
          member
        </Text>

        {true && <Text style={styles.memberHeaderSideline}></Text>}
      </View>

      <View style={styles.avtarContainerWithThreadPresent}>
        {searchedThreadData?.members &&
          searchedThreadData?.members.map((el) => (
            <TouchableOpacity
              style={[
                !(threadsList.length > 0)
                  ? styles.ThreadAvtarViewWebWithNoThreadPresent
                  : styles.ThreadAvtarViewWebWithThreadPresent,
                { color: theme.text.primary },
              ]}
              onPress={() => handleMemberRedirect(el.channelId, el.userId)}
            >
              <View>
                <CustomAvatar
                  style={styles.threadMemberAvatarWithNoThread}
                  userName={el.channelName}
                  title={imageTitle(el.channelName, 1)}
                />
              </View>

              <Text
                style={[
                  styles.threadMemberNameWeb,
                  { color: theme.text.primary },
                ]}
              >
                {el.channelName}
              </Text>
            </TouchableOpacity>
          ))}
      </View>
    </View>
  ) : null;
};

const styles = EStyleSheet.create({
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
    marginLeft: '7%',
    color: '#9295a5',
    fontSize: 10,
  },

  MemberTextMobile: {
    flexDirection: 'row',
    height: 18,
    width: 60,
    textAlign: 'center',
    marginLeft: '3%',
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
    marginLeft: '7%',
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
    marginLeft: '33%',
  },

  ThreadAvtarViewWebWithNoThreadPresent: {
    height: 41,
    flexDirection: 'row',
    marginTop: 9,
  },
  ThreadAvtarViewWebWithThreadPresent: {
    height: 41,
    flexDirection: 'row',
    marginTop: 9,
  },
  ThreadAvtarViewMobile: {
    height: 41,
    flexDirection: 'row',
    marginTop: 14,
  },
  avtarContainerWithThreadPresent: {
    marginTop: 2,
    height: 158,
    width: '100%',
  },
  memberHeaderWebWithThreadPresent: {
    flexDirection: 'row',
    height: 18,
    color: '#9295a5',
    fontSize: 10,
  },
  memberHeaderWebWithNoThreadPresent: {
    flexDirection: 'row',
    height: 18,
    color: '#9295a5',
    fontSize: 12,
  },
  memberHeaderSideline: {
    borderBottomColor: '#34353E',
    borderBottomWidth: 0.5,
    height: 0,
    width: '100%',
    marginTop: 6.5,
    marginLeft: '1%',
  },
  memberHeaderViewWithNoThreadPresent: {
    flexDirection: 'row',
    height: 18,
  },
  memberHeaderViewWithThreadPresent: {
    flexDirection: 'row',
    height: 18,
    width: '100%',
  },
  mainContainerMemberWeb: {
    width: '100%',
    paddingLeft: 20,
  },
});

export default MembersList;
