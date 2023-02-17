import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  TextInput as Input,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import _isEmpty from 'lodash/isEmpty';
import { useTheme, Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
// import ImagePicker from 'react-native-image-crop-picker';
// import { FloatingTextInput } from '../../FloatingTextInput';
import Icon from 'react-native-easy-icon';
// import { Styles } from '../../InviteCustomers/index.styles';
import Header from './header';
import { imageTitle, isWeb } from '@zonofi/shared';
import {
  getChannelById,
  useEditChannelMutation,
} from '@zonofi/seller-rtk-store';
// import { ActionSheetForMobile } from '../../Chats';

export interface EditChannelProps {
  route: any;
  navigation?: any;
  onClose?: any;
}

const EditChannel: React.FC<EditChannelProps> = ({
  route,
  navigation,
  onClose,
}) => {
  const theme = useTheme() as any;
  const [updateChannelDetails, fetchUpdatedChannel] = useEditChannelMutation();
  const channelId = isWeb() ? route : route?.params?.channelId ?? ' ';
  const channelData = getChannelById(channelId);
  const { colors, fonts, fontSize } = theme;
  const [channelName, setChannelName] = useState(
    channelData?.channelName ?? ''
  );
  const [description, setDescription] = useState(
    channelData?.description ?? ''
  );
  const [isActionSheet, setIsActionSheet] = useState(false);
  const [images, setImages] = useState([]);

  const handleChannelName = (text: string) => {
    setChannelName(text);
  };

  const handleDescription = (text: string) => {
    setDescription(text);
  };

  const pickImage = async () => {
    // console.log('in pick image', 1);
    // const media = await mediaService.pickImagesWeb();
    // setImages(media);
    // onUpload(media);
  };

  const updateChannel = async () => {
    const channelObj = {
      channelName,
      description,
      //   contentType: images[0]?.mime ?? channelData?.avatar?.mimeType,
      channelId: channelData?.id ? channelData?.id : channelId,
    };
    updateChannelDetails(channelObj);

    if (isWeb()) {
      onClose(false);
    } else {
      navigation.goBack();
    }
  };

  useEffect(() => {
    // console.log(fetchUpdatedChannel,"fetchUpdatedChannel")
  }, [fetchUpdatedChannel]);
  const inputStyle = {};

  return (
    <View style={{ flex: 1 }}>
      <Header
        goBack={() => {
          if (isWeb()) {
            onClose(false);
          } else {
            navigation.goBack();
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
              setIsActionSheet(true);
            }}
          >
            <Image
              style={styles.imageView}
              source={{
                //TO-DO
                //@ts-ignore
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
            {_isEmpty(channelData?.avatar) ? (
              <TouchableOpacity
                style={[styles.imageView, { backgroundColor: '#20423b' }]}
                onPress={() => {
                  setIsActionSheet(true);
                }}
              >
                <Text
                  style={[fonts.regular, { color: '#1ec17f', fontSize: 51 }]}
                >
                  {
                    //TO-DO
                    //@ts-ignore
                    imageTitle(channelData?.channelName, 1)
                  }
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
                  setIsActionSheet(true);
                }}
              >
                {/* <CustomAvatar
                  style={[styles.imageView]}
                  source={channelData?.avatar}
                /> */}
                <View style={styles.addImageStyle}>
                  <Icon
                    type="material"
                    name="mode-edit"
                    style={styles.editIconStyle}
                  />
                </View>
              </TouchableOpacity>
            )}
          </View>
        )}
        <Text style={[fontSize.p2, fonts.regular, styles.textStyle]}>
          Set a new channel picture
        </Text>
        <View style={{ marginTop: 30 }}>
          <Input
            style={[
              fontSize.p1,
              fonts.regular,
              {
                color: 'white',
                borderColor: '#34353e',
                borderWidth: 1,
                borderRadius: 5,
                paddingLeft: 15,
                height: isWeb() ? 66 : 0,
              },
            ]}
            placeholder="Enter channel name"
            placeholderTextColor="#9295a5"
            onChangeText={handleChannelName}
            value={channelName}
          />

          {/* <FloatingTextInput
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
            title="Channel name"
            value={channelName}
            onChangeText={handleChannelName}
          /> */}
        </View>
        <View style={styles.descriptionStyle}>
          <Input
            maxLength={255}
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
            numberOfLines={0}
            value={description}
          />
        </View>
        <Text
          style={[
            fontSize.p0,
            fonts.regular,
            { color: '#9295a5', lineHeight: 18 },
          ]}
        >
          Add description to help others to find and understand the intent of
          the channel.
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
          onPress={() => updateChannel()}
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
            onClose(false);
          } else {
            navigation.goBack();
          }
        }}
      >
        <Text style={[fonts.semiBold, fontSize.p2, { color: colors.white }]}>
          Cancel
        </Text>
      </TouchableOpacity>
      {/* {isActionSheet && (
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
          }}
          onModalClose={() => setIsActionSheet(false)}
        />
      )} */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 30,
    paddingHorizontal: 30,
    marginBottom: 90,
  },
  imageStyle: {
    width: 102,
    height: 102,
    alignSelf: 'center',
    marginBottom: 15,
  },
  imageView: {
    width: 102,
    height: 102,
    backgroundColor: '#34353e',
    borderRadius: 51,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 15,
  },
  textStyle: {
    alignSelf: 'center',
    color: '#dee6e9',
  },
  descriptionStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    borderRadius: 6,
    height: 125,
    marginBottom: 15,
    paddingTop: 5,
    justifyContent: 'flex-start',
    marginTop: 30,
  },
  addImageStyle: {
    position: 'absolute',
    bottom: 5,
    right: -5,
    backgroundColor: '#87e2bd',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editIconStyle: {
    color: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
    alignSelf: 'center',
    marginLeft: 2,
    marginTop: 2,
  },
  iconStyle: {
    color: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    fontSize: 22,
    marginLeft: 2,
    marginTop: 2,
  },
  toggleButtonView: {
    backgroundColor: '#34353e',
    borderRadius: 4,
    height: 44,
    marginVertical: 15,
    flexDirection: 'row',
  },
  switchButton: {
    width: '50%',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linearGradient: {
    borderRadius: 5,
    position: 'absolute',
    bottom: 75,
    left: 0,
    right: 0,
    justifyContent: 'center',
    marginHorizontal: 30,
    alignSelf: 'center',
  },
  loginButton: {
    height: 56,
    borderRadius: 6,
    justifyContent: 'center',
  },
  cancelButton: {
    marginVertical: 25,
    alignSelf: 'center',
  },
});

export default EditChannel;
