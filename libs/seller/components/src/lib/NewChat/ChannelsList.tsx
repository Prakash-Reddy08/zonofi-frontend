import React from 'react';
import { TouchableOpacity, Text, FlatList, View } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme, Button } from 'react-native-paper';
//todo
import Icon from 'react-native-easy-icon';
import CustomAvatar from '../CustomAvatar';
import { imageTitle, isWeb, titleTruncate } from '@zonofi/seller-helpers';

// removed seller store

// import {
//   linkedWorkspacesOperations,
//   workspacesOperations,
// } from '@zonofi/seller-store';
import LinearGradient from 'react-native-linear-gradient';

const isWebPlatform = isWeb();

export default (props) => {
  const {
    channels = [],
    selectedChannels,
    onChannelClicked,
    onProceed,
  } = props;
  const theme = useTheme() as any;
  const { fonts, colors, fontSize } = theme;

  console.log(
    'I am in channels list',
    channels,
    Array.from(selectedChannels.values())
  );

  const renderChannelItem = (item) => {
    const { colors, fonts, fontSize } = theme;
    console.log('rendering channel item ');
    let name = item?.channelName ? imageTitle(item.channelName, 1) : '';
    let companyName = '';
    if (item.linkedWorkspaceId) {
      //@ts-ignore
      companyName = linkedWorkspacesOperations.getLinkedWorkspaceById(
        //@ts-ignore
        item.linkedWorkspaceId
      ).spaceName;
    } else {
      //@ts-ignore
      companyName = workspacesOperations.getWorkspaceById(
        item.workspaceId
      ).spaceName;
    }

    let profilePic = item?.avatar ?? '';
    let isChannel = true;
    let isSelected = selectedChannels.get(item.id);

    return (
      <TouchableOpacity
        style={styles.container}
        onPress={() => {
          onChannelClicked(item);
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 0.9 }}>
          <CustomAvatar
            style={styles.imageStyle}
            userName={name}
            source={profilePic}
            title={imageTitle(name, 1)}
          />
          <View style={{ marginHorizontal: 12 }}>
            <View style={{ flexDirection: 'row' }}>
              <Text
                style={[fonts.regular, fontSize.p2, { color: colors.white }]}
              >
                {titleTruncate(item?.channelName, 25)}
              </Text>
              {isChannel && (
                <Text
                  style={[
                    fontSize.p10,
                    fonts.semiBold,
                    { color: colors.white },
                    styles.textStyle,
                  ]}
                >
                  CHANNEL
                </Text>
              )}
            </View>
            <Text
              style={[fonts.regular, fontSize.p1, { color: '#9295a5' }]}
              numberOfLines={1}
              ellipsizeMode={'tail'}
            >
              {companyName}
            </Text>
          </View>
        </View>
        <View
          style={[
            styles.radioIconStyle,
            isSelected
              ? { backgroundColor: '#00c17f' }
              : { borderWidth: 1.5, borderColor: '#34353e' },
          ]}
        >
          {
            <Icon
              type="octicon"
              name="check"
              style={[
                styles.ionIconStyle,
                isSelected ? { color: '#fff' } : { color: '#4a4c57' },
              ]}
            />
          }
        </View>
      </TouchableOpacity>
    );
  };

  const renderChannels = () => {
    return (
      // <View style={styles.container}>

      <FlatList
        data={channels}
        // showsHorizontaScrollIndicator={false}
        // ref={(ref) => (flatListRef = ref)}
        keyboardShouldPersistTaps="always"
        renderItem={({ item }) => renderChannelItem(item)}
        keyExtractor={(item, index) => index.toString()}
        extraData={{ selectedChannels }}
        // ListFooterComponent={listFooterComponent}
      />

      // </View>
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
        {renderTitle()}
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
        {canSend ? (
          <View style={styles.buttonView}>
            <LinearGradient
              colors={['#50c9ff', '#007ab2']}
              start={{ y: 0.0, x: 0.0 }}
              end={{ y: 0.0, x: 1.0 }}
              style={styles.linearGradient}
            >
              <Button
                uppercase={false}
                style={[styles.newchatButton]}
                disabled={false}
                onPress={onProceed}
              >
                <Icon
                  type="entypo"
                  name="forward"
                  style={styles.editIcon}
                  color="#fff"
                />
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    styles.newchatText,
                    { color: colors.white },
                  ]}
                >
                  {`Click here to chat`}
                </Text>
              </Button>
            </LinearGradient>
          </View>
        ) : null}
      </>
    );
  };

  console.log('selected Contacts', Array.from(selectedChannels.values()));
  let canSend = selectedChannels.size;
  if (isWebPlatform) {
    return <>{renderScreen()}</>;
  } else {
    return (
      <LinearGradient
        colors={['#000', '#21222b']}
        start={{ y: 1.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={styles.linearGradientContainer}
      >
        {renderScreen()}
      </LinearGradient>
    );
  }
};

const styles = EStyleSheet.create({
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
    width: '363rem',
    borderRadius: '5rem',
    marginTop: '20rem',
    marginBottom: '20rem',
    justifyContent: 'center',
    marginHorizontal: '30rem',
    alignSelf: 'center',
    backgroundColor: '#fff',
  },
  linearGradientContainer: {
    flex: 1,
  },
  newchatButton: {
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
  newchatText: { letterSpacing: 0, lineHeight: 15 },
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
