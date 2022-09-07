import React, { useState, useEffect } from 'react';
import { TouchableOpacity, Text, ScrollView, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme, Button } from 'react-native-paper';
import { Entypo, Octicons } from '@expo/vector-icons';
import CustomAvatar from '../../Common/Components/CustomAvatar';
import { imageTitle } from '../../Common/Utils/image';
import { linkedWorkspacesOperations } from '../../State/Ducks/LinkedWorkspaces';
import { workspacesOperations } from '../../State/Ducks/Workspaces';
import LinearGradient from 'react-native-linear-gradient';
import { isWeb } from '../../Common/Utils/config';
import { titleTruncate } from '../../Common/Utils/titleTruncate';
import WorkspaceContainer from '../Workspace/WorkspaceContainer';

const isWebPlatform = isWeb();

export default (props) => {
  const { channels = [], selectedChannels, onChannelClicked } = props;
  const theme = useTheme() as any;
  const { fontSize } = theme;
  const [forward, setForward] = useState(true);
  console.log(
    'I am in channels list',
    channels,
    Array.from(selectedChannels.values())
  );

  const onChannelPress = (item) => {
    onChannelClicked(item);
  };
  const renderChannels = () => {
    return (
      <WorkspaceContainer
        forwardSelectedChannels={selectedChannels}
        onChannelPress={onChannelPress}
        forward={forward}
      />
    );
  };

  const renderTitle = () => {
    return (
      <View style={styles.titleView}>
        <Text
          style={[theme.fonts.semiBold, fontSize.p0, styles.titleTextStyle]}
        >
          {'RECENT CHATS'}
        </Text>
        <View
          style={[
            styles.dividerLine,
            {
              backgroundColor: theme.colors.headerBgColor,
              flex: 1,
            },
          ]}
        />
      </View>
    );
  };

  const renderScreen = () => {
    return (
      <>
        {/* {renderTitle()} */}
        {!!channels.length && renderChannels()}
        {/* <TouchableOpacity
          disabled={!canSend || isSendButtonDisabled}
          testID="send"
          accessible
          accessibilityLabel="send"
          activeOpacity={0.8}
          style={{
            ...styles.sendButton,
            backgroundColor: canSend ? "#22c361" : "gray",
            borderColor: canSend ? "#22c361" : "gray"
          }}
          onPress={onForwardClick}
          accessibilityTraits="button"
        >
          <Text>Forward To</Text>
          {this.state.isSendButtonDisabled ? (
            <ActivityIndicator size={26} color="#fff" />
          ) : (
            <Icon name="ios-send" style={styles.sendIcon} />
          )}
        </TouchableOpacity> */}
      </>
    );
  };

  return (
    <View>
      <ScrollView>
        <View>{renderScreen()}</View>
      </ScrollView>
    </View>
  );
};

const styles = EStyleSheet.create({
  containerforward: {
    paddingHorizontal: '24rem',
    flex: 1,
    marginBottom: '90rem',
  },
  wrapper: {
    marginLeft: 15,
    marginRight: 15,
  },
  iconView: {
    width: '52rem',
    height: '52rem',
    borderRadius: '26rem',
    backgroundColor: '#eb7554',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: '25rem',
    right: '15rem',
    zIndex: 9999,
  },
  iconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: '36rem',
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: '5rem',
    marginRight: '-10rem',
    marginLeft: '10rem',
  },
  imageStyle: {
    width: '62rem',
    height: '62rem',
    borderRadius: '31rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#21222b',
    borderWidth: 4,
    backgroundColor: '#9295a5',
  },
  textStyle: {
    backgroundColor: '#34353e',
    color: '#9295a5',
    padding: '2rem',
    paddingHorizontal: '4rem',
    borderRadius: '4rem',
    marginLeft: '8rem',
    alignSelf: 'center',
    letterSpacing: 1,
  },
  radioIconStyle: {
    height: '36rem',
    width: '36rem',
    borderRadius: '18rem',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
    backgroundColor: '#34353e',
    // flex: 0.1,
  },
  ionIconStyle: {
    color: '#fff',
    fontSize: '22rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButton: {},
  linearGradient: {
    borderRadius: '5rem',
    marginTop: '10rem',
    position: 'absolute',
    bottom: '15rem',
    left: 0,
    right: 0,
    marginHorizontal: '30rem',
    justifyContent: 'center',
  },
  linearGradientContainer: {
    flex: 1,
  },
  forwardButton: {
    width: '363rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  buttonView: { backgroundColor: isWebPlatform ? 'transparent' : '#21222b' },
  editIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
  },
  forwardText: { letterSpacing: 0, lineHeight: 15 },
  titleView: {
    marginTop: '20rem',
    marginLeft: '12rem',
    marginRight: '15rem',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: '10rem',
    justifyContent: 'center',
  },
  titleTextStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    letterSpacing: 1.2,
    color: '#9295a5',
    // backgroundColor: 'red',
    // lineHeight: '12rem',
  },
  dividerLine: {
    marginLeft: '8rem',
    height: '2rem',
    // marginTop: '5rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
});
