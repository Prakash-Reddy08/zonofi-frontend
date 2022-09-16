//@ts-nocheck
import React from 'react';
import { View, Dimensions, Text, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Modal from 'react-native-modal';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';

const height = Dimensions.get('window').height;
const width = Dimensions.get('window').width;
const InviteSuccess = (props) => {
  const { inviteSuccessModal, setInviteSuccessModal } = props;
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  console.log('onInviteSuccess', inviteSuccessModal);
  return (
    <Modal
      isVisible={inviteSuccessModal}
      onBackButtonPress={() => setInviteSuccessModal(false)}
      onBackdropPress={() => setInviteSuccessModal(false)}
      onSwipeComplete={() => setInviteSuccessModal(false)}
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
          <View
            style={[
              styles.circleView,
              {
                backgroundColor: colors.buttonColor,
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: 25,
              },
            ]}
          >
            <Icon
              type="feather"
              name="check"
              size={60}
              style={{
                color: colors.white,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            />
          </View>
          <Text style={[fonts.bold, { color: 'white', fontSize: 22 }]}>
            Invite sent successfully!
          </Text>
          <View>
            <TouchableOpacity
              onPress={() => {
                setInviteSuccessModal(false);
              }}
              style={[styles.actionButton]}
            >
              <Text
                style={[
                  fonts.semiBold,
                  fontSize.p2,
                  {
                    color: 'white',
                    textAlign: 'center',
                  },
                ]}
              >
                Dismiss
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = EStyleSheet.create({
  circleView: {
    width: '120rem',
    height: '120rem',
    borderRadius: '60rem',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '10rem',
  },
  modalContainer: {
    // height: height * 0.4,
    // paddingHorizontal: '26rem',
    backgroundColor: '#24252f',
    paddingBottom: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    // width: '100%',
  },
  panelSymbol: {
    width: '50rem',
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
  actionButton: {
    backgroundColor: '#34353e',
    width: '350rem',
    height: '56rem',
    borderRadius: '6rem',
    marginHorizontal: '15rem',
    marginVertical: '25rem',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
});

export default InviteSuccess;
