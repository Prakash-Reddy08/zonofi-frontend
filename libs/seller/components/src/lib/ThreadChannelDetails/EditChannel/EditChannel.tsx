import React, { useState } from 'react';
import {
  Text,
  View,
  TextInput as Input,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import _isEmpty from 'lodash/isEmpty';
import { useTheme, Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { connect } from 'react-redux';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
// import ImagePicker from 'react-native-image-crop-picker';
import { FloatingTextInput } from '../../FloatingTextInput';
//todo
import Icon from 'react-native-easy-icon';
import { Styles } from '../../InviteCustomers/index.styles';

// removed seller store

// import { channelsOperations, threadOperations } from '@zonofi/seller-store';
import Header from './header';
import { isWeb, imageTitle, mediaService } from '@zonofi/seller-helpers';
import ActionSheetForMobile from '../../Chats/ChatActions/ActionSheetForMobile';
import CustomAvatar from '../../CustomAvatar';

const EditChannel = (props) => {
  // const { onClose, channelData, editChannel } = props;
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  // const [channelName, setChannelName] = useState(
  //   channelData?.channelName ?? ''
  // );
  // const [description, setDescription] = useState(
  //   channelData?.description ?? ''
  // );
  const [isActionSheet, setIsActionSheet] = useState(false);
  const [images, setImages] = useState([]);

  // const handleChannelName = (text: string) => {
  //   setChannelName(text);
  // };

  // const handleDescription = (text: string) => {
  //   setDescription(text);
  // };

  const pickImage = async () => {
    console.log('in pick image', 1);
    // const media = await mediaService.pickImagesWeb();
    // setImages(media);
    // onUpload(media);
  };

  // const onUpload = async (media) => {
    // let mediaItem = {
    //   contentUrl: `${channelData.id}.${media[0].mime.split('/')[1]}`,
    //   channelID: channelData.id,
    //   mimeType: media[0]?.mime,
    //   localPath: media[0]?.path,
    // };
    // const isUploaded = isWeb()
      // ? await mediaService.uploadMediaWeb(mediaItem)
      // : await mediaService.uploadMedia(mediaItem);

    // console.log('isUploaded', isUploaded);
  // };

  // const updateChannel = async () => {
  //   let channelObj = {
  //     channelName,
  //     description,
  //     contentType: images[0]?.mime ?? channelData?.avatar?.mimeType,
  //     channelId: channelData.id,
  //   };
  //   const response = await editChannel({ channelObj });
  //   if (response?.status === 200) {
  //     if (isWeb()) {
  //       onClose(false);
  //     } else {
  //       props.navigation.goBack();
  //     }
  //   }
  // };

  const inputStyle = isWeb() ? { outline: 'none' } : {};

  // console.log('qe32132131', channelData);

  return (
    <View style={{ flex: 1 }}>
      <Header
        goBack={() => {
          if (isWeb()) {
            // onClose(false);
          } else {
            props.navigation.goBack();
          }
        }}
      />
      <ScrollView
        style={styles.container}
        showsHorizontalScrollIndicator={false}
      >
        {images.length ? (
          <TouchableOpacity
            style={styles.imageStyle}
            onPress={() => {
              if (isWeb()) {
                pickImage();
              } else {
                setIsActionSheet(true);
              }
            }}
          >
            <Image
              style={styles.imageView}
              source={{
                uri: images[0]?.path ?? images[0]?.uri,
              }}
              resizeMode="cover"
            />
            <View style={styles.addImageStyle}>
              <Icon
                type="material"
                name="mode-edit"
                style={styles.editIconStyle}
              />
            </View>
          </TouchableOpacity>
        ) : (
          <View>
            {/* {_isEmpty(channelData?.avatar) ? (
              <TouchableOpacity
                style={[styles.imageView, { backgroundColor: '#20423b' }]}
                onPress={() => {
                  if (isWeb()) {
                    pickImage();
                  } else {
                    setIsActionSheet(true);
                  }
                }}
              >
                <Text
                  style={[fonts.regular, { color: '#1ec17f', fontSize: 51 }]}
                >
                  {imageTitle(channelData?.channelName, 1)}
                </Text>
                <View style={styles.addImageStyle}>
                  <Icon
                    type="ionicon"
                    name="ios-add-outline"
                    style={styles.iconStyle}
                  />
                </View>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.imageStyle}
                onPress={() => {
                  if (isWeb()) {
                    pickImage();
                  } else {
                    setIsActionSheet(true);
                  }
                }}
              >
                <CustomAvatar
                  style={[styles.imageView]}
                  // source={channelData?.avatar}
                />
                <View style={styles.addImageStyle}>
                  <Icon
                    type="material"
                    name="mode-edit"
                    style={styles.editIconStyle}
                  />
                </View>
              </TouchableOpacity>
            )} */}
          </View>
        )}
        <Text style={[fontSize.p2, fonts.regular, styles.textStyle]}>
          Set a new thread picture
        </Text>
        {/* <View style={{ marginTop: 30 }}>
          <FloatingTextInput
            //@ts-ignore
            maxLength={100}
            containerStyle={[Styles.inputContainerStyle, fonts.regular]}
            placeholderTextstyle={fonts.regular}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              Styles.textInputStyle,
              fonts.regular,
              { color: colors.white },
            ]}
            title="Thread name"
            value={channelName}
            onChangeText={handleChannelName}
          />
        </View> */}
        {/* <View style={styles.descriptionStyle}>
          <Input
            multiline
            style={[
              fontSize.p1,
              fonts.regular,
              inputStyle,
              { color: colors.white, paddingLeft: 12 },
            ]}
            placeholder="Enter channel description"
            placeholderTextColor="#9295a5"
            onChangeText={handleDescription}
            numberOfLines={isWeb() ? 6 : 0}
            value={description}
            maxLength={255}
          />
        </View> */}
        <Text
          style={[
            fontSize.p0,
            fonts.regular,
            { color: '#9295a5', lineHeight: 18 },
          ]}
        >
          Add description to help others to find and understand the intent of
          the thread.
        </Text>
      </ScrollView>
      <LinearGradient
        colors={['#50c9ff', '#007ab2']}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={styles.linearGradient}
      >
        <Button
          uppercase={false}
          style={[styles.loginButton]}
          // onPress={updateChannel}
        >
          <Text
            style={[
              fonts.semiBold,
              fontSize.p2,
              { color: colors.white, letterSpacing: 0 },
            ]}
          >
            Save Changes
          </Text>
        </Button>
      </LinearGradient>
      <TouchableOpacity
        style={styles.cancelButton}
        onPress={() => {
          if (isWeb()) {
            // onClose(false);
          } else {
            props.navigation.goBack();
          }
        }}
      >
        <Text style={[fonts.semiBold, fontSize.p2, { color: colors.white }]}>
          Cancel
        </Text>
      </TouchableOpacity>
      {isActionSheet && (
        <ActionSheetForMobile
          isModalVisible={isActionSheet}
          onPressGallery={() => {
            setIsActionSheet(false);
            // ImagePicker.openPicker({
            //   multiple: true,
            //   mediaType: 'photo',
            // }).then(async (image) => {
            //   const resizedPics = await ResizeImages(image);
            //   setImages(resizedPics);
            //   onUpload(resizedPics);
            //   setIsActionSheet(false);
            // });
          }}
          onPressCamera={() => {
            setIsActionSheet(false);
            // ImagePicker.openCamera({
            //   useFrontCamera: true,
            // })
            //   .then(async (image) => {
            //     const resizedPics = await ResizeImages(image);
            //     setImages(resizedPics);
            //     onUpload(resizedPics);
            //     setIsActionSheet(false);
            //   })
            //   .catch((e) => console.log(e));
          }}
          onModalClose={() => setIsActionSheet(false)}
        />
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    flex: 1,
    marginTop: '30rem',
    paddingHorizontal: '30rem',
    marginBottom: '90rem',
  },
  imageStyle: {
    width: '102rem',
    height: '102rem',
    alignSelf: 'center',
    marginBottom: '15rem',
  },
  imageView: {
    width: '102rem',
    height: '102rem',
    backgroundColor: '#34353e',
    borderRadius: '51rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: '15rem',
  },
  textStyle: {
    alignSelf: 'center',
    color: '#dee6e9',
  },
  descriptionStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    borderRadius: '6rem',
    height: '125rem',
    marginBottom: '15rem',
    paddingTop: 5,
    justifyContent: 'flex-start',
  },
  addImageStyle: {
    position: 'absolute',
    bottom: '5rem',
    right: '-5rem',
    backgroundColor: '#87e2bd',
    width: '28rem',
    height: '28rem',
    borderRadius: '14rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editIconStyle: {
    color: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16rem',
    alignSelf: 'center',
    marginLeft: '2rem',
    marginTop: '2rem',
  },
  iconStyle: {
    color: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    fontSize: '22rem',
    marginLeft: '1rem',
    marginTop: '1rem',
  },
  toggleButtonView: {
    backgroundColor: '#34353e',
    borderRadius: '4rem',
    height: '44rem',
    marginVertical: '15rem',
    flexDirection: 'row',
  },
  switchButton: {
    width: '50%',
    borderRadius: '4rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  linearGradient: {
    borderRadius: '5rem',
    position: 'absolute',
    bottom: '75rem',
    left: 0,
    right: 0,
    justifyContent: 'center',
    marginHorizontal: '30rem',
    alignSelf: 'center',
  },
  loginButton: {
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  cancelButton: {
    marginVertical: '25rem',
    alignSelf: 'center',
  },
});

const mapStateToProps = ({}, props) => {
  // let id = props.route?.params?.threadChannelID ?? '';
  // //@ts-ignore
  // let channel = channelsOperations.getChannelById(id);
  // //@ts-ignore
  // let thread: any = threadOperations.getThreadsById(id);
  // const channelData = {
  //   ...thread,
  //   membersCount: thread?.membersCount?.count ?? 0,
  // };

  // return {
  //   channelData,
  // };
};

const mapDispatchToProps = {
  // editChannel: threadOperations.editChannel,
};

export default connect(mapStateToProps, mapDispatchToProps)(EditChannel);
