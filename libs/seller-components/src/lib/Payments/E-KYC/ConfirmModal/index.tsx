import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { BlurView } from 'expo-blur';
import closeIcon from '../../../../Assets/closeIcon.svg';
import { Strings } from '../../constants';
import { isWeb } from '../../../../Common/Utils/config';
import { useTheme } from 'react-native-paper';

const isWebPlatform = isWeb();

const ConfirmModal = ({ showModal, setShowModal, setCurrentStep }) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const styles = makeStyles(colors);
  return (
    <Modal animationType="fade" transparent visible={showModal}>
      <BlurView intensity={100} style={styles.modalBackground}>
        <View style={isWebPlatform ? styles.modal : styles.modalMobile}>
          {isWebPlatform && (
            <TouchableOpacity
              style={styles.clearIcon}
              onPress={() => setShowModal(false)}>
              <img src={closeIcon} />
            </TouchableOpacity>
          )}
          <View
            style={
              isWebPlatform ? styles.modalContent : styles.modalContentMobile
            }>
            <Text
              style={
                isWebPlatform ? styles.detailsTitle : styles.detailsTitleMobile
              }>
              {Strings.BANK_CONFIRM_MODAL_HEADER}
            </Text>
            <Text
              style={
                isWebPlatform ? styles.detailsText : styles.detailsTextMobile
              }>
              {isWebPlatform
                ? Strings.BANK_CONFIRM_MODAL_TEXT
                : Strings.BANK_CONFIRM_MODAL_TEXT_MOBILE}
            </Text>
            <LinearGradient
              colors={['#50c9ff', '#007ab2']}
              start={{ y: 0.0, x: 0.0 }}
              end={{ y: 0.0, x: 1.0 }}
              style={
                isWebPlatform
                  ? styles.linearGradient
                  : styles.linearGradientMobile
              }>
              <TouchableOpacity
                onPress={() => {
                  setCurrentStep(3);
                }}
                style={styles.startButtonContainer}>
                <Text style={styles.buttonText}>{Strings.CONFIRM_BUTTON}</Text>
              </TouchableOpacity>
            </LinearGradient>
            {!isWebPlatform && (
              <View style={styles.linearGradientMobile}>
                <TouchableOpacity
                  onPress={() => setShowModal(false)}
                  style={styles.startButtonContainer}>
                  <Text style={styles.buttonText}>{Strings.CANCEL_BUTTON}</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </BlurView>
    </Modal>
  );
};

const makeStyles = (colors: any) =>
  EStyleSheet.create({
    linearGradient: {
      borderRadius: 6,
      marginTop: '10rem',
      width: '60%',
    },
    linearGradientMobile: {
      borderRadius: 6,
      marginTop: '10rem',
      width: '95%',
    },
    startButtonContainer: {
      borderRadius: 6,
      height: '56rem',
      width: '100%',
      opacity: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },
    detailsTitle: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
      fontSize: '26rem',
      lineHeight: '31rem',
    },
    detailsTitleMobile: {
      color: colors.textColor2,
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
      fontSize: '18rem',
      lineHeight: '30rem',
      fontWeight: 'bold',
      textTransform: 'uppercase',
    },
    detailsText: {
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
      marginTop: '15rem',
      fontSize: '18rem',
      lineHeight: '25rem',
      marginBottom: '30rem',
      color: colors.white,
    },
    detailsTextMobile: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
      marginTop: '10rem',
      fontSize: '18rem',
      lineHeight: '25rem',
      marginBottom: '20rem',
      width: '70%',
    },
    modal: {
      width: '546rem',
      height: '349rem',
      margin: 'auto',
      borderRadius: 22,
      display: 'flex',
      backgroundColor: colors.surface,
    },
    modalMobile: {
      backgroundColor: colors.surface,
      width: '100%',
      height: '330rem',
      margin: 'auto',
      borderRadius: 22,
      display: 'flex',
      position: 'absolute',
      bottom: -22,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      marginTop: '35rem',
      marginBottom: '80rem',
    },
    modalContentMobile: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      width: '95%',
      marginTop: '35rem',
      marginBottom: '60rem',
    },
    modalBackground: {
      width: '100%',
      height: '100%',
      paddingBottom: 20,
    },
    clearIcon: {
      marginTop: '20rem',
      marginRight: '20rem',
      height: '32rem',
      width: '32rem',
      alignSelf: 'flex-end',
    },
    buttonText: {
      color: colors.white,
      fontSize: '16rem',
      fontWeight: 'bold',
    },
  });

export default ConfirmModal;
