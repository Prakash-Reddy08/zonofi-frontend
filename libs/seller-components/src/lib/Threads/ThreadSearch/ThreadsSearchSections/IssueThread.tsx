import React from 'react';
import { useLinkTo } from '@react-navigation/native';
import { View, Text, TouchableOpacity } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb } from '@zonofi/seller-helpers';

const IssueThread = (props) => {
  const { searchThread, setThreadSearch } = props;
  const linkTo = useLinkTo();
  const handleIssueThread = (channelId) => {
    if (channelId) {
      setThreadSearch('');
      linkTo(`/admin/threads/chat?threadChannelID=${channelId}`);
    }
  };
  return (
    <View
      style={{
        position: 'relative',
        // borderColor: 'red',
        // borderWidth: 1,
        marginTop: !isWeb() && 3.4,
      }}
    >
      {searchThread?.issueThreads?.length >= 1 && (
        <View
          style={{
            flexDirection: 'row',
            height: 18,
            marginTop: !isWeb() && 3.3,
            // borderColor: 'red',
            // borderWidth: 1,
          }}
        >
          <Text
            style={
              isWeb() ? styles.issueHeaderTextWeb : styles.issueHeaderTextMobile
            }
          >
            issue threads
          </Text>

          <Text
            style={
              isWeb() ? styles.issueHeaderLineWeb : styles.issueHeaderLineMobile
            }
          ></Text>
        </View>
      )}
      {searchThread &&
        searchThread?.issueThreads?.map((el) => (
          <TouchableOpacity
            style={{
              marginTop: 20,
            }}
            onPress={() => handleIssueThread(el.channelId)}
          >
            <Text
              style={
                isWeb()
                  ? styles.issueThreadChannelNameWeb
                  : styles.issueThreadChannelNameMobile
              }
            >
              {el.channelName}
            </Text>

            <Text
              style={
                isWeb()
                  ? styles.issueThreadDescriptionWeb
                  : styles.issueThreadDescriptionMobile
              }
            >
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

export default IssueThread;
