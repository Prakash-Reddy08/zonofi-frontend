import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Keyboard,
  Modal,
  StyleSheet,
} from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb } from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
// import { BlurView } from '@react-native-community/blur';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
const isWebPlatform = isWeb();
const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;
export const DocumentPreview = (props) => {
  const theme = useTheme();
  const {
    title,
    membersCount,
    images,
    imageText,
    onCloseModal,
    onSuccessModal,
    onChangeImageText,
    storeAndSendWebImages,
    storeAndSendImages,
    onAddmoreImages,
    accessType,
    avatar,
    handleDeleteImage,
    isPreviewDocuments,
  } = props;
  console.log('props', props);
  const [selectedImage, setIsSelectedImage] = useState('');
  const [deletImage, setDeleteImage] = useState();
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  //@ts-ignore
  const { fonts, fontSize, colors } = theme;

  const onKeyboardDidShow = (e) => {
    setKeyboardHeight(e.endCoordinates.height);
  };

  const onKeyboardDidHide = () => {
    setKeyboardHeight(0);
  };

  useEffect(() => {
    Keyboard.addListener('keyboardDidShow', onKeyboardDidShow);
    Keyboard.addListener('keyboardDidHide', onKeyboardDidHide);
    return () => {
      //@ts-ignore
      //TO-DO
      Keyboard.removeListener('keyboardDidShow', onKeyboardDidShow);
      //@ts-ignore
      //TO-DO
      Keyboard.removeListener('keyboardDidHide', onKeyboardDidHide);
    };
  }, []);

  useEffect(() => {
    console.log('images', images);
    setIsSelectedImage(images[0]);
  }, [images]);
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isPreviewDocuments}
      onDismiss={onCloseModal}
      //@ts-ignore
      onBackButtonPress={onCloseModal}
      onBackdropPress={onCloseModal}
      onRequestClose={onCloseModal}
    >
      {
        //TO-DO
        /* <BlurView
        style={StyleSheet.absoluteFill}
        blurType="dark"
        blurAmount={10}
        reducedTransparencyFallbackColor="white"
      /> */
      }
      <View />

      <View style={styles.container}>
        <View style={styles.modal}>
          <View
            style={{
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text
              style={[
                fonts.regular,
                //@ts-ignore
                //TO-DO
                { color: colors.white, fontSize: 18, textAlign: 'center' },
              ]}
            >
              Send
              <Text
                style={[
                  //@ts-ignore
                  //TO-DO
                  fonts.bold,
                  //TO-DO
                  //@ts-ignore
                  { color: colors.white, fontSize: 18 },
                ]}
              >
                “
                {
                  //@ts-ignore
                  //TO-DO
                  selectedImage?.contentUrl ?? ''
                }
                “
              </Text>{' '}
              to channel {title}?
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <LinearGradient
              colors={['#50c9ff', '#007ab2']}
              start={{ y: 0.0, x: 0.0 }}
              end={{ y: 0.0, x: 1.0 }}
              style={styles.linearGradient}
            >
              <Button
                uppercase={false}
                style={[styles.loginButton]}
                onPress={onSuccessModal}
              >
                <Text
                  style={[
                    //@ts-ignore
                    //TO-DO
                    fonts.semiBold,
                    fontSize.p2,
                    //@ts-ignore
                    //TO-DO
                    { color: colors.white, letterSpacing: 0 },
                  ]}
                >
                  Send
                </Text>
              </Button>
            </LinearGradient>
            <TouchableOpacity onPress={onCloseModal}>
              <Text
                style={[
                  //@ts-ignore
                  //TO-DO
                  fonts.semiBold,
                  fontSize.p2,

                  {
                    //@ts-ignore
                    //TO-DO
                    color: colors.white,
                    letterSpacing: 0,
                  },
                ]}
              >
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = EStyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#585a6e',
    paddingBottom: 20,
  },
  modal: {
    width: isWebPlatform ? '413rem' : '390rem',
    // height: isWebPlatform ? '216rem' : '220rem',
    flexDirection: 'column',
    borderRadius: '22rem',
    paddingHorizontal: '25rem',
    paddingVertical: '25rem',
    backgroundColor: '#21222b',
  },
  iconView: {
    position: 'absolute',
    top: '25rem',
    right: '25rem',
    backgroundColor: '#34353e',
    width: '32rem',
    height: '32rem',
    borderRadius: '16rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconStyles: {
    color: 'green',
    fontSize: '14rem',
  },
  innerView: {
    marginVertical: 20,
    backgroundColor: '#2d2e38',
    borderRadius: 6,
    height: 290,
    paddingVertical: 15,
    paddingHorizontal: 25,
    flexDirection: 'row',
  },
  circleView: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  divider: {
    borderColor: '#9395a4',
    height: 35,
    borderLeftWidth: 2,
    borderStyle: 'dotted',
    marginLeft: 10,
    marginVertical: 10,
  },
  linearGradient: {
    // flex: 1,
    borderRadius: '5rem',
    marginTop: '25rem',
    marginBottom: '20rem',
  },
  loginButton: {
    width: '315rem',
    // height: '56rem',
    paddingVertical: '5rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'saturate(180%) blur(12px)',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  container: {
    justifyContent: 'center',
    height: hp(100),
    alignItems: 'center',
  },
});
