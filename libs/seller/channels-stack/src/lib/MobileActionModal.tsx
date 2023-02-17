import React from 'react';
import {
  Text,
  View,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Modal from 'react-native-modal';
import { Avatar, useTheme } from 'react-native-paper';
import _isEmpty from 'lodash/isEmpty';
import Icon from 'react-native-easy-icon';
import { imageTitle } from '@zonofi/shared';
const height = Dimensions.get('window').height;
const width = Dimensions.get('window').width;
const MobileActionModal = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const {
    isModalVisible,
    onModalClose,
    onDeleteMessage,
    onCopyMessage,
    isTitle,
    subTitle,
    title,
    handleReply,
    onForwardMessage,
    onShareToWhatsapp,
    makeAdmin,
    removeMember,
    channelType,
    changeChannelType,
    leaveChannel,
    onPressCamera,
    onPressGallery,
    actionButton,
    item,
    isCustomer,
    onEdit,
    onInvite,
    onReInvite,
    onInviteViaEmail,
    onRevokeAccess,
    onPromoteAsAdmin,
    onNavigationToGroup,
    onPinChannel,
    onPressDocument,
    onDeleteChannel,
  } = props;
  let name = item?.companyName ?? '';
  let profilePic = item?.profilePic ?? '';
  let location = item?.cityName ?? '-';
  const renderItem = (title, actionType) => {
    let textColor;
    let backgroundColor;
    if (
      ['delete', 'leave', 'remove', 'revoke', 'delete-channel'].includes(
        actionType
      )
    ) {
      textColor = '#e85b49';
      backgroundColor = '#382a31';
    } else if (actionType === 'cancel') {
      textColor = '#fff';
      backgroundColor = 'transparent';
    } else if (actionType === 'invite' || actionType === 'reinvite') {
      textColor = '#00c17f';
      backgroundColor = '#293537';
    } else if (actionType === 'groupAssignment') {
      textColor = '#87e2bd';
      backgroundColor = '#293537';
    } else {
      textColor = '#9295a5';
      backgroundColor = '#2f303b';
    }
    return (
      <TouchableOpacity
        onPress={() => {
          onHandleMsgType(actionType);
        }}
        style={[styles.actionButton, { backgroundColor: backgroundColor }]}
      >
        {actionType === 'reply' && (
          <Icon
            type="material"
            name="reply"
            style={styles.editIcon}
            color={textColor}
          />
        )}
        {actionType === 'forward' && (
          <Icon
            type="entypo"
            name="forward"
            style={styles.editIcon}
            color={textColor}
          />
        )}
        {actionType === 'share' && (
          <Icon
            type="material"
            name="share"
            style={styles.editIcon}
            color={textColor}
          />
        )}
        {(actionType === 'delete' || actionType === 'delete-channel') && (
          <Icon
            type="antdesign"
            name="delete"
            style={styles.editIcon}
            color={textColor}
          />
        )}
        {actionType === 'remove' && (
          <Icon
            type="material"
            name="person-remove-alt-1"
            size={24}
            color={textColor}
            style={styles.editIcon}
          />
        )}
        {actionType === 'gallery' && (
          <Icon
            type="ionicon"
            name="image"
            color={textColor}
            style={styles.editIcon}
          />
        )}
        {actionType === 'pin' && (
          <Icon
            type="entypo"
            name="pin"
            color={textColor}
            style={styles.editIcon}
          />
        )}
        {actionType === 'camera' && (
          <Icon
            type="ionicon"
            name="camera"
            color={textColor}
            style={styles.editIcon}
          />
        )}
        {actionType === 'document' && (
          <Icon
            type="material-community"
            name="file-document"
            color={textColor}
            style={styles.editIcon}
          />
        )}
        {channelType === 'ALL' && actionType === 'changeChannelType' && (
          <Icon
            type="material"
            name="lock"
            size={22}
            style={[styles.editIcon, { color: textColor }]}
          />
        )}
        {channelType === 'PVT' && actionType === 'changeChannelType' && (
          <Icon
            type="font-awesome5"
            name="unlock-alt"
            size={24}
            style={[styles.editIcon, { color: textColor }]}
          />
        )}
        {actionType === 'leave' && (
          <Icon
            type="ionicon"
            name="md-exit"
            size={24}
            style={[styles.editIcon, { color: textColor }]}
          />
        )}
        {actionType === 'inviteViaEmail' && (
          <Icon
            type="antdesign"
            name="mail"
            size={24}
            style={[styles.editIcon]}
            color={'white'}
          />
        )}
        {actionType === 'inviteViaSMS' && (
          <Icon
            type="antdesign"
            name="message1"
            size={24}
            color={'white'}
            style={[styles.editIcon]}
          />
        )}
        {actionType === 'shareLink' && (
          <Icon
            type="entypo"
            name="link"
            size={24}
            color={'white'}
            style={[styles.editIcon]}
          />
        )}
        <Text
          style={[
            fonts.semiBold,
            fontSize.p2,
            {
              color:
                actionType === 'inviteViaEmail' ||
                actionType === 'inviteViaSMS' ||
                actionType === 'shareLink'
                  ? 'white'
                  : textColor,
            },
          ]}
        >
          {title}
        </Text>
      </TouchableOpacity>
    );
  };
  const onHandleMsgType = (type: any) => {
    switch (type) {
      case 'delete':
        onDeleteMessage();
        break;
      case 'forward':
        onForwardMessage();
        break;
      case 'cancel':
        onModalClose();
        break;
      case 'copy':
        onCopyMessage();
        break;
      case 'reply':
        handleReply();
        break;
      case 'admin':
        makeAdmin();
        break;
      case 'remove':
        removeMember();
        break;
      case 'invite':
        onInvite();
        break;
      case 'onPromoteAsAdmin':
        onPromoteAsAdmin();
        break;
      case 'revoke':
        onRevokeAccess();
        break;
      case 'reinvite':
        onReInvite();
        break;
      case 'inviteViaEmail':
        onInviteViaEmail();
        break;
      case 'changeChannelType':
        if (channelType === 'PVT') {
          changeChannelType('ALL');
        } else {
          changeChannelType('PVT');
        }
        break;
      case 'leave':
        leaveChannel();
        break;
      case 'camera':
        onPressCamera();
        break;
      case 'gallery':
        onPressGallery();
        break;
      case 'edit':
        onEdit();
        break;
      case 'pin':
        onPinChannel();
        break;
      case 'groupAssignment':
        onNavigationToGroup();
        break;
      case 'document':
        onPressDocument();
        break;
      case 'share':
        onShareToWhatsapp();
        break;
      case 'delete-channel':
        onDeleteChannel();
        break;
      default:
        break;
    }
  };
  return (
    <Modal
      isVisible={isModalVisible}
      onBackButtonPress={onModalClose}
      onBackdropPress={onModalClose}
      onSwipeComplete={onModalClose}
      swipeDirection="down"
      swipeThreshold={50}
      // onSwipeCancel={() => this.handleCropModal(false)}
      useNativeDriver={false}
      hideModalContentWhileAnimating
      style={{
        margin: 0,
        justifyContent: 'flex-end',
        position: 'absolute',
        height: height,
        backgroundColor: 'rgba(68, 68, 68, 0.6)',
        width: width,
      }}
    >
      <View style={styles.modalContainer}>
        <View style={styles.panelSymbol} />
        <View style={styles.container}>
          <Text
            style={[
              styles.heading,
              fonts.semiBold,
              fontSize.p1,
              { color: '#9295a5' },
            ]}
          >
            MORE OPTIONS
          </Text>
          {isTitle && (
            <View style={{ paddingVertical: 10 }}>
              {title && (
                <Text
                  style={[
                    styles.titleStyle,
                    fonts.regular,
                    { color: colors.white },
                  ]}
                >
                  {title}
                </Text>
              )}
              <Text style={[styles.subTitle, fonts.regular, fontSize.p1]}>
                {subTitle}
              </Text>
            </View>
          )}
          {isCustomer && (
            <View>
              <Avatar.Text
                size={36}
                style={[styles.imageStyle]}
                label={name ? imageTitle(name) : 'U'}
              />
              {/* <CustomAvatar
                style={[styles.imageStyle]}
                userName={name}
                source={profilePic}
                title={imageTitle(name, 1)}
              /> */}
              <Text
                style={[
                  styles.titleStyle,
                  fonts.regular,
                  { color: colors.white },
                ]}
              >
                {name}
              </Text>
              <Text
                style={[styles.subTitle, fonts.condensedRegular, fontSize.p0]}
              >
                {location}
              </Text>
            </View>
          )}
          <View style={{ marginTop: 5 }}>
            {
              //@ts-ignore
              actionButton.map((item) => {
                if (!_isEmpty(item)) {
                  return renderItem(item?.title, item?.type);
                }
              })
            }
          </View>
        </View>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  modalContainer: {
    // height: height * 0.4,
    // paddingHorizontal: '26rem',
    backgroundColor: '#24252f',
    paddingBottom: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    width: '100%',
  },
  panelSymbol: {
    width: 50,
    height: 6,
    borderRadius: 4,
    alignSelf: 'center',
    backgroundColor: '#4a4c58',
    marginTop: 12,
    marginBottom: 10,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    margin: 12,
    letterSpacing: 1.4,
  },
  actionButton: {
    backgroundColor: '#34353e',
    width: 350,
    height: 56,
    borderRadius: 6,
    marginHorizontal: 15,
    marginVertical: 7,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  editIcon: {
    fontSize: 22,
    // color: '#9295a5',
    marginRight: 10,
  },
  titleStyle: {
    textAlign: 'center',
    paddingHorizontal: 35,
    fontSize: 20,
    lineHeight: 25,
  },
  subTitle: {
    paddingHorizontal: 35,
    color: '#9295a5',
    textAlign: 'center',
  },
  imageStyle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 15,
    alignSelf: 'center',
  },
});
export default MobileActionModal;
