import React, { useContext} from 'react';
import { useLinkTo } from '@react-navigation/native';
import { View, Text, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  SearchedThreadResponse,
  dispatch,
  selectChannelInfo,
  ChannelType,
} from '@zonofi/seller-rtk-store';
import { useSearchParams } from 'react-router-dom';
import {  ThemeContext } from '@zonofi/shared';


interface IssueThreadListProps {
  searchedThreadData: SearchedThreadResponse;
  setThreadSearch: (val: string) => void;
}

const IssueThreadList: React.FC<IssueThreadListProps> = ({
  searchedThreadData,
  setThreadSearch,
}) => {
  const [, setSearchParams] = useSearchParams();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const handleIssueThread = (channelId: string) => {
    if (channelId) {
      setThreadSearch('');
      dispatch(selectChannelInfo({id:channelId,type:ChannelType.Thread}));
      setSearchParams({ threadChannelID: channelId });
    }
  };
  return (
    <View
      style={{
        position: 'relative',
      }}
    >
      {searchedThreadData?.issueThreads?.length >= 1 && (
        <View
          style={{
            flexDirection: 'row',
            height: 18,
          }}
        >
          <Text style={[styles.issueHeaderTextWeb,  {  color: theme.text.primary }]}>issue threads</Text>

          <Text style={styles.issueHeaderLineWeb}></Text>
        </View>
      )}
      {searchedThreadData &&
        searchedThreadData?.issueThreads?.map((el) => (
          <TouchableOpacity
            style={{
              marginTop: 20,
            }}
            onPress={() => handleIssueThread(el.channelId)}
          >
            <Text style={[styles.issueThreadChannelNameWeb,  {  color: theme.text.primary }]}>
              {el.channelName}
            </Text>

            <Text style={[styles.issueThreadDescriptionWeb,  {  color: theme.text.primary }]}>
              {el.description}
            </Text>
          </TouchableOpacity>
        ))}
    </View>
  );
};

const styles = EStyleSheet.create({
  imageStyle: {
    width: '43rem',
    height: '42rem',
    // backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: '72rem',
    position: 'absolute',
    left: 7,
  },

  issueHeaderTextWeb: {
    color: '#9295a5',
    flexDirection: 'row',
    height: 18,
    width: '23%',
    fontSize: 10,
    marginLeft: '7%',
    position: 'relative',
    // borderColor: 'red',
    // borderWidth: 1,
  },
  issueHeaderTextMobile: {
    color: '#9295a5',
    flexDirection: 'row',
    height: 18,
    // borderColor: 'red',
    // borderWidth: 1,
    marginLeft: '4.4%',
    position: 'relative',
  },

  issueHeaderLineWeb: {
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

  issueHeaderLineMobile: {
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

  issueThreadChannelNameWeb: {
    color: 'white',
    fontSize: 14,
    width: 220,
    marginLeft: '7.3%',
    fontWeight: 'bold',
  },

  issueThreadChannelNameMobile: {
    color: 'white',
    fontSize: 14,
    width: 220,
    marginLeft: '5%',
    fontWeight: 'bold',
  },

  issueThreadDescriptionWeb: {
    fontSize: 12,
    color: '#9295a5',
    marginLeft: '7.3%',
    // borderColor: 'red',
    // borderWidth: 2,
    width: '85%',
  },
  issueThreadDescriptionMobile: {
    fontSize: 12,
    color: '#9295a5',
    marginLeft: '5%',
    width: '85%',
    // borderColor: 'red',
    // borderWidth: 2,
  },
});

export default IssueThreadList;
