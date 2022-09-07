import React, {useEffect, useState} from 'react';
import {TouchableOpacity, FlatList, Text, View, Modal} from 'react-native';
import {connect} from 'react-redux';
import {useTheme} from 'react-native-paper';
import {useLinkTo} from '@react-navigation/native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';

import Header from './Header';
import {userOperations} from '../../State/Ducks/User';
import {channelsOperations} from '../../State/Ducks/Channels';
import {ChannelPayload} from '../../State/Ducks/Channels/Types';
import {isWeb} from '../../Common/Utils/config';
import ChannelsList from './ChannelsList';
import _isEmpty from 'lodash/isEmpty';
import moment from 'moment';
import {dispatch} from '../../App';
import {UserPayload} from '../../State/Ducks/User/Types';
import {sessionOperations} from '../../State/Ducks/Session';

interface NewChatProps {
  channels: ChannelPayload[];
  navigation: any;
  route: any;
  userData: UserPayload;
  urlParams: any;
  closeNewChatModal: Function;
}

const isWebPlatform = isWeb();

const NewChatContainer = (props: NewChatProps) => {
  const {channels, route, userData, urlParams} = props;
  const [selectedChannels, setSelectedChannels] = useState(new Map());
  const theme = useTheme() as any;
  const {colors, fonts, fontSize} = theme;
  const linkTo = useLinkTo();
  console.log('props', props.navigation, props.route);

  const onChannelClicked = (item) => {
    let newChannel = new Map();

    newChannel.set(`${item.id}`, item);

    setSelectedChannels(newChannel);
  };

  const onNewChatClick = async () => {
    if (isWebPlatform) {
      props.closeNewChatModal({
        param: 'rootModal',
        value: {visible: false, url: ''},
      });
    }
    linkTo(
      `/admin/channels/chat?channelID=${
        Array.from(selectedChannels.keys())[0]
      }`,
    );
  };

  return (
    <>
      <View
        style={{
          flex: 1,
          backgroundColor: '#21222b',
        }}>
        {!isWeb() ? (
          <Header goBack={() => props.navigation.goBack()} />
        ) : (
          <View style={{alignSelf: 'center', marginTop: 25}}>
            <Text style={[fonts.regular, fontSize.h1, {color: colors.white}]}>
              Start New Chat With...
            </Text>
          </View>
        )}
        <ChannelsList
          channels={channels}
          selectedChannels={selectedChannels}
          onChannelClicked={onChannelClicked}
          onProceed={onNewChatClick}
        />
      </View>
    </>
  );
};

const styles = EStyleSheet.create({
  // ModalBackground: {
  //   width: '100%',
  //   height: '100%',
  //   backgroundColor: 'rgba(0, 0, 0, 0.9)',
  //   paddingBottom: 20,
  // },
  // Modal: {
  //   borderRadius: 6,
  //   width: '42%',
  //   //height: '60%',
  //   margin: 'auto',
  //   backgroundColor: 'rgba(52, 52, 52, 1)',
  //   shadowColor: '#000',
  // },
});

const mapStateToProps = (state) => {
  let user = userOperations.getUser();
  let channels = channelsOperations.getChannelsByRecency(user.workspaceId);
  return {
    userData: user,
    channels,
  };
};

const mapDispatchToProps = {
  closeNewChatModal: sessionOperations.writeSessionData,
};

export default connect(mapStateToProps, mapDispatchToProps)(NewChatContainer);
