import React, { useState } from 'react';
import { Text, View, Modal, TouchableOpacity, Platform } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import CustomAvatar from '../CustomAvatar';
import { imageTitle, isWeb } from '@zonofi/seller-helpers';

const isWebPlatform = isWeb();

export default ({
  invites,
  onAcceptInvite,
  showAcceptModal,
  setShowAcceptModal,
  setAcceptPrincipalInvite,
  acceptPricipleInvite,
}) => {
  const [currentInviteId, setCurrentInviteId] = useState('');
  const theme = useTheme();
  const { colors, fonts, fontSize } = theme as any;

  const onCloseModal = () => setShowAcceptModal(false);
  const onAccept = () => {
    setAcceptPrincipalInvite(true);
    onAcceptInvite({ inviteId: currentInviteId });
  };

  const renderAcceptModal = () => {
    return (
      <View>
        <Modal
          animationType="none"
          transparent
          visible={showAcceptModal}
          onRequestClose={onCloseModal}
        >
          <View style={styles.confirmDealModal}>
            <View
              style={[styles.container, { backgroundColor: colors.bgColor1 }]}
            >
              <TouchableOpacity
                style={styles.negotiateCloseButton}
                onPress={onCloseModal}
              >
                <Icon
                  type="ionicon"
                  style={{ color: colors.textColor2, fontSize: 30 }}
                  name="md-close-circle"
                />
              </TouchableOpacity>
              <View
                style={{
                  paddingTop: 20,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text style={[fontSize.h4, fonts.bold, { color: colors.blue }]}>
                  Accept Principal Connect
                </Text>
                <Text
                  style={[
                    fontSize.p2,
                    fonts.regular,
                    styles.subTitle,
                    { color: colors.white },
                  ]}
                >
                  The connection enables you to get the communication from your
                  principal for orders, ledgers and claim management
                </Text>
              </View>
              <View>
                <TouchableOpacity
                  style={[
                    styles.button,
                    {
                      backgroundColor: colors.buttonColor,
                    },
                  ]}
                  disabled={acceptPricipleInvite}
                  onPress={onAccept}
                >
                  <Text
                    style={[fontSize.p2, fonts.bold, { color: colors.white }]}
                  >
                    Yes, Connect me to the Principal
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    );
  };

  const renderNotification = (item) => {
    const id = item?.id;
    const name = item?.senderWorkspace?.spaceName ?? 'johnson & johnson';
    const profilePic = item?.senderWorkspace?.profilePic ?? '';
    const additionalProps = isWebPlatform ? {} : { numberOfLines: 1 };
    return (
      <TouchableOpacity
        onPress={() => {
          setCurrentInviteId(id);
          setShowAcceptModal(true);
        }}
        style={isWebPlatform ? styles.wrapperWeb : styles.wrapper}
      >
        <View style={{ flexDirection: 'row' }}>
          <View style={isWebPlatform ? styles.imageView : {}}>
            <CustomAvatar
              style={[styles.imageStyle]}
              userName={name}
              source={profilePic}
              title={imageTitle(name)}
            />
          </View>
          <View style={styles.sectionWrapper}>
            <View style={styles.leftSection}>
              <Text style={styles.snackBarTitle}>PENDING INVITE</Text>
              <Text style={styles.snackBarSubTitle} {...additionalProps}>
                You have a pending invite from {name}
              </Text>
            </View>
            <View style={styles.rightSection}>
              <Icon
                type="material"
                name="keyboard-arrow-right"
                color="#fff"
                size={30}
              />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <>
      {invites.map(renderNotification)}
      {renderAcceptModal()}
    </>
  );
};

const styles = EStyleSheet.create({
  wrapper: {
    height: 59,
    top: 0,
    width: '100%',
    backgroundColor: '#ce4837',
    zIndex: 9999,
  },
  wrapperWeb: {
    height: 71,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#ce4837',
    zIndex: 9999,
  },
  confirmDealModal: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(52, 52, 52, 0.8)',
  },
  container: {
    borderRadius: 8,
    // alignItems: "center",
    // justifyContent: "center",
    paddingVertical: 10,
    width: '340rem',
  },
  negotiateCloseButton: {
    position: 'absolute',
    right: 10,
    top: 5,
    width: 30,
    height: 30,
    zIndex: 9999,
  },
  subTitle: {
    textAlign: 'center',
    width: '300rem',
    paddingVertical: '54rem',
  },
  button: {
    width: '311rem',
    borderRadius: 4,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    height: '50rem',
  },
  snackBarTitle: {
    letterSpacing: 1,
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: isWebPlatform ? 10 : 12,
    width: 150,
    lineHeight: 20,
    fontFamily: Platform.select({
      ios: 'FiraSans-SemiBold',
      android: 'FiraSans-SemiBold',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '600',
    }),
  },
  snackBarSubTitle: {
    color: 'white',
    fontSize: isWebPlatform ? 10 : 14,
    lineHeight: isWebPlatform ? 13 : 20,
    fontFamily: Platform.select({
      ios: 'FiraSans-Regular',
      android: 'FiraSans-Regular',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '500',
    }),
  },
  imageStyle: {
    width: isWebPlatform ? 32 : 38,
    height: isWebPlatform ? 32 : 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    marginLeft: isWebPlatform ? 11 : 15,
    marginTop: Platform.select({
      android: 10,
    }),
    borderWidth: 2,
    borderColor: '#d54e3d',
  },
  imageView: {
    position: 'absolute',
    top: -15,
    left: 0,
  },
  sectionWrapper: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  leftSection: {
    flexBasis: isWebPlatform ? '80%' : '85%',
    marginLeft: isWebPlatform ? 12 : 15,
    marginTop: Platform.select({
      web: 16,
      android: 10,
    }),
  },
  rightSection: {
    marginTop: Platform.select({
      web: 16,
      android: 10,
    }),
    marginRight: isWebPlatform ? undefined : 15,
  },
});
