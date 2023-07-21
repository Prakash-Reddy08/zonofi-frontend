import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { CustomAvatar } from '@zonofi/seller-threads-stack';
import { colors, imageTitle } from '@zonofi/shared';
import {
  SearchedThreadResponse,
  dispatch,
  selectChannelInfo,
  ChannelType,
  GroupThread,
} from '@zonofi/seller-rtk-store';
import { useSearchParams } from 'react-router-dom';
import { ThemeContext } from '@zonofi/shared';

interface GroupThreadListProps {
  searchedThreadData: SearchedThreadResponse;
  setThreadSearch: (val: string) => void;
}
const GroupThreadList: React.FC<GroupThreadListProps> = ({
  searchedThreadData,
  setThreadSearch,
}) => {
  const [, setSearchParams] = useSearchParams();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const renderThreadChannelName = (el: GroupThread) => {
    return (
      <Text
        numberOfLines={1}
        ellipsizeMode="tail"
        style={[{ color: theme.text.primary }, styles.titleTextStyle]}
      >
        {el.channelName ? el?.channelName : 'Unknown'}
      </Text>
    );
  };

  const handleRedirectToGroup = (channelId: string) => {
    if (channelId) {
      setThreadSearch('');
      dispatch(selectChannelInfo({ id: channelId, type: ChannelType.Thread }));
      setSearchParams({ threadChannelID: channelId });
    }
  };

  return (
    <View
      style={{
        width: '100%',
      }}
    >
      {searchedThreadData?.groupThreads?.length >= 1 ? (
        <View
          style={{
            flexDirection: 'row',
            height: 18,
            marginTop: 3,
          }}
        >
          <Text
            style={[styles.groupHeaderTextWeb, { color: theme.text.primary }]}
          >
            Group threads
          </Text>

          <Text style={styles.groupHeaderLineWeb}></Text>
        </View>
      ) : null}

      {searchedThreadData?.groupThreads?.length >= 1 && (
        <View
          style={{
            height: 158,
            marginTop: 2,
            width: '100%',
            paddingLeft: 20,
          }}
        >
          {searchedThreadData &&
            searchedThreadData?.groupThreads?.map((el) => (
              <TouchableOpacity
                style={{
                  height: 46,
                  width: '100%',
                  marginTop: 3,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
                onPress={() => handleRedirectToGroup(el.channelId)}
              >
                <CustomAvatar
                  style={styles.imageStyle}
                  userName={el?.channelName ? el.channelName : 'N'}
                  title={imageTitle(el?.channelName ? el.channelName : 'N')}
                  source={''}
                />
                {renderThreadChannelName(el)}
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
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: '72rem',
  },

  groupHeaderTextWeb: {
    color: '#9295a5',
    flexDirection: 'row',
    height: 18,
    width: '26%',
    fontSize: 10,
    marginLeft: '7%',
    position: 'relative',
  },
  groupHeaderTextMobile: {
    color: '#9295a5',
    flexDirection: 'row',
    height: 18,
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
  },
  titleTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: 'Fira Sans',
    fontSize: 14,
    lineHeight: 21,
    fontWeight: 'bold',
    marginLeft: 20,
    overflow: 'hidden',
  },
});

export default GroupThreadList;
