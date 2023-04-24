import React from 'react';
import { View, Dimensions, Text, TouchableOpacity } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
//todo
import Modal from 'react-native-modal';
import { useTheme } from 'react-native-paper';

// removed seller store

// import { onBoardingOperations } from '@zonofi/seller-store';
import { connect } from 'react-redux';
import axios from 'axios';
import { envConfig } from '@zonofi/seller-helpers';
const API_ENDPOINT = envConfig.getConfigValue('API_ENDPOINT');
const height = Dimensions.get('window').height;
const width = Dimensions.get('window').width;
const ExistingWorkspace = (props) => {
  const {
    isWorkspaceExists,
    setIsWorkspaceExists,
    spaceName,
    userData,
    // processingAfterVerifyOtp,
    invite,
  } = props;
  const theme = useTheme();

  const { fonts } = theme;
  console.log('isWorkspaceExists', isWorkspaceExists, userData);
  const acceptPrincipalInvite = async () => {
    const response = await axios({
      method: 'put',
      url: `${API_ENDPOINT}accept/principalinvite/${invite?.id}`,
      data: {
        invitedWorkspaceId: userData?.data?.workspace?.id,
      },
      headers: {
        Authorization: `Bearer ${userData?.data?.token}`,
      },
    });
    if (response.status === 200) {
      delete userData?.data?.worspace;
      // await processingAfterVerifyOtp(userData);
    }
  };
  return (
    <Modal
      isVisible={isWorkspaceExists}
      onBackButtonPress={() => setIsWorkspaceExists(false)}
      onBackdropPress={() => setIsWorkspaceExists(false)}
      onSwipeComplete={() => setIsWorkspaceExists(false)}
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
          <View>
            {' '}
            <Text
              style={[
                fonts.regular,
                {
                  color: 'white',
                  fontSize: 18,
                  textAlign: 'center',
                  marginTop: '25px',
                },
              ]}
            >
              User already exists with the following workspace
              <Text
                style={[
                  //   fonts.semiBold,
                  {
                    color: 'white',
                    fontSize: 18,
                  },
                ]}
              >
                {` ${spaceName}`}
              </Text>
            </Text>
            <Text
              style={[
                fonts.regular,
                { color: 'white', fontSize: 18, textAlign: 'center' },
              ]}
            >
              Do you want to continue.
            </Text>
          </View>
          <View>
            <TouchableOpacity
              onPress={() => {
                acceptPrincipalInvite();
                // linkTo('/onboarding/success');
              }}
              style={[styles.actionButton]}
            >
              <Text
                style={[
                  //   fonts.semiBold,
                  //   fontSize.p2,
                  {
                    color: 'white',
                    textAlign: 'center',
                  },
                ]}
              >
                Continue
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

const mapDispatchToProps = {
  // processingAfterVerifyOtp: onBoardingOperations.processingAfterVerifyOtp,
};

export default connect(null, mapDispatchToProps)(ExistingWorkspace);
