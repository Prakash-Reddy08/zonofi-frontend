import React, { useState } from 'react';
import {
  Text,
  View,
  TextInput as Input,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
// import ImagePicker from 'react-native-image-crop-picker';
import { connect } from 'react-redux';
import Icon from 'react-native-easy-icon';
import Header from './header';

// removed seller store

// import {
//   userOperations,
//   channelsOperations,
//   sessionOperations,
//   linkedWorkspacesOperations,
//   workspacesOperations,
// } from '@zonofi/seller-store';
import { FloatingTextInput } from '../FloatingTextInput';
import { Styles } from '../InviteCustomers/index.styles';
import { isWeb, mediaService, AnalyticsService } from '@zonofi/seller-helpers';
import { ActionSheetForMobile } from '../Chats';

// interface Props {
//   user: UserPayload;
//   createChannel: Function;
// }

const AddChannel = (props) => {
  const theme = useTheme() as any;
  // const linkTo = useLinkTo();
  // const navigation = useNavigation();
  // const {
  //   user,
  //   createChannel,
  //   createCustomerChannel,
  //   route,
  //   closeChannelModal,
  //   linkedworkspace,
  //   workspaceData,
  //   goBackOnModal,
  // } = props;
  const { colors, fonts, fontSize } = theme;

  const [channelName, setChannelName] = useState('');
  const [description, setDescription] = useState('');
  const [isSwitchOn, setIsSwitchOn] = useState(false);
  const [isActionSheet, setIsActionSheet] = useState(false);
  const [isButtonDisable, setIsButtonDisable] = useState(false);
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleChannelName = (text: string) => {
    setChannelName(text);
  };

  const handleDescription = (text: string) => {
    setDescription(text);
  };

  const pickImage = async () => {
    console.log('in pick image', 1);
    // const media = await mediaService.pickImagesWeb();
    // setImages(media);
  };

  // const addChannel = async () => {
  //   setIsLoading(true);
  //   setIsButtonDisable(true);
  //   let accessType = isSwitchOn ? 'PVT' : 'ALL';
  //   let id = isWeb() ? props.id : route?.params?.id ?? '';
  //   if (id !== user.workspaceId) {
  //     accessType = 'PVT';
  //   }
  //   if (id === user.workspaceId) {
  //     let channelObj = {
  //       channelName,
  //       workspaceId: user.workspaceId,
  //       accessType,
  //       description,
  //       contentType: images[0]?.mime,
  //       localPath: images[0]?.path,
  //     };
  //     await createChannel({ channelObj });
  //   } else {
  //     let channelObj = {
  //       channelName,
  //       workspaceId: user.workspaceId,
  //       customerGroupId: id,
  //       description,
  //       contentType: images[0]?.mime,
  //       localPath: images[0]?.path,
  //     };
  //     await createCustomerChannel({ channelObj });
  //   }
  //   setIsLoading(false);
  //   if (!isWeb()) {
  //     props.navigation.pop(2);
  //   } else {
  //     closeChannelModal({
  //       param: 'rootModal',
  //       value: { visible: false, url: '' },
  //     });
  //   }
  // };

  const inputStyle = isWeb() ? { outline: 'none' } : {};

  // console.log('2916392196321', route?.params);

  // let title = linkedworkspace?.spaceName ?? workspaceData?.spaceName;
  // let id = isWeb() ? props.id : route?.params?.id ?? '';
  // let name = isWeb() ? props.name : route?.params?.name ?? '';

  return (
    <View style={{ flex: 1 }}>
      {/* {!isWeb() ? (
        <Header goBack={() => props.navigation.goBack()} title={title} />
      ) : (
        <View style={{ marginTop: 25 }}>
          <TouchableOpacity
            style={{ position: 'absolute', left: '-3vw', top: -2 }}
            onPress={goBackOnModal}
          >
            <Icon
              type="ionicon"
              name="chevron-back-outline"
              style={styles.cameraIconStyle}
            />
          </TouchableOpacity>
          <View
            style={{
              alignItems: 'center',
              paddingHorizontal: 30,
            }}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.h1,
                { color: colors.white, flexWrap: 'wrap' },
              ]}
            >
              {title}
            </Text>
          </View>
        </View>
      )}
      <ScrollView
        style={styles.container}
        showsHorizontalScrollIndicator={false}
      >
        <Text
          style={[
            fonts.regular,
            fontSize.p2,
            {
              color: '#dee6e9',
              textAlign: 'center',
              width: '70%',
              alignSelf: 'center',
              marginBottom: 25,
            },
          ]}
        >
          You are adding new channel to{' '}
          <Text style={fonts.semiBold}>{`"${name}"`}</Text>
        </Text>
        {images.length ? (
          <TouchableOpacity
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
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.imageView}
            onPress={() => {
              if (isWeb()) {
                pickImage();
              } else {
                setIsActionSheet(true);
              }
            }}
          >
            <Icon type="ionicon" name="camera" style={styles.cameraIconStyle} />
            <View style={styles.addImageStyle}>
              <Icon
                type="ionicon"
                name="ios-add-outline"
                style={styles.iconStyle}
              />
            </View>
          </TouchableOpacity>
        )}
        <View style={{ marginBottom: 25 }}>
          <Text style={[fontSize.p2, fonts.regular, styles.textStyle]}>
            Choose channel picture
          </Text>
        </View>
        <FloatingTextInput
          //@ts-ignore
          containerStyle={[Styles.inputContainerStyle, fonts.regular]}
          placeholderTextstyle={fonts.regular}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[
            Styles.textInputStyle,
            fonts.regular,
            { color: colors.white },
          ]}
          title="Enter channel name"
          value={channelName}
          onChangeText={handleChannelName}
        />
        {id === user.workspaceId ? (
          <View>
            <Text style={[fontSize.p2, fonts.regular, { color: '#dee6e9' }]}>
              Choose channel type
            </Text>
            <View style={styles.toggleButtonView}>
              <TouchableOpacity
                onPress={() => setIsSwitchOn(false)}
                style={[
                  styles.switchButton,
                  { backgroundColor: !isSwitchOn ? '#87e2bd' : 'transparent' },
                ]}
              >
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: !isSwitchOn ? '#1a1b23' : '#fff' },
                  ]}
                >
                  PUBLIC
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setIsSwitchOn(true)}
                style={[
                  styles.switchButton,
                  { backgroundColor: isSwitchOn ? '#87e2bd' : 'transparent' },
                ]}
              >
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: isSwitchOn ? '#1a1b23' : '#fff' },
                  ]}
                >
                  PRIVATE
                </Text>
              </TouchableOpacity>
            </View>
            <Text
              style={[
                fontSize.p0,
                fonts.regular,
                { color: '#9295a5', lineHeight: 18 },
              ]}
            >
              Private channel is visible to only the members of the channel. The
              admins can only add or remove the members to this channel.
            </Text>
          </View>
        ) : null}
        <View style={styles.descriptionStyle}>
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
      {channelName.length > 2 ? (
        <LinearGradient
          colors={['#50c9ff', '#007ab2']}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={styles.linearGradient}
        >
          <Button
            uppercase={false}
            disabled={isButtonDisable}
            style={[styles.loginButton]}
            onPress={() => {
              addChannel();
              AnalyticsService.logEvent({
                category: 'Channel',
                action: 'channel_created',
              });
            }}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p2,
                { color: colors.white, letterSpacing: 0, paddingRight: 10 },
              ]}
            >
              Add Channel
            </Text>
          </Button>
          <View style={{ position: 'absolute', right: 60, top: 5 }}>
            {isLoading && <ActivityIndicator size="large" color="#fff" />}
          </View>
        </LinearGradient>
      ) : (
        <View style={styles.linearGradient}>
          <Button
            uppercase={false}
            disabled
            style={[styles.loginButton, { backgroundColor: 'grey' }]}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p2,
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              Add Channel
            </Text>
          </Button>
        </View>
      )}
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
            //     setIsActionSheet(false);
            //   })
            //   .catch((e) => console.log(e));
          }}
          onModalClose={() => setIsActionSheet(false)}
        />
      )} */}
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
  imageView: {
    width: '102rem',
    height: '102rem',
    backgroundColor: '#34353e',
    borderRadius: '51rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: '30rem',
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
    marginTop: '30rem',
    marginBottom: '15rem',
    paddingTop: 5,
    justifyContent: 'flex-start',
  },
  cameraIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '35rem',
    color: '#fff',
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
  iconStyle: {
    color: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '22rem',
    alignSelf: 'center',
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
    bottom: '15rem',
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
});

const mapStateToProps = ({}, props) => {
  // let user = userOperations.getUser();
  // let id = isWeb() ? props?.id : props.route?.params?.id ?? '';
  // //@ts-ignore
  // let linkedworkspace = linkedWorkspacesOperations.getLinkedWorkspaceById(id);
  // //@ts-ignore
  // let workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  // return {
  //   user,
  //   linkedworkspace,
  //   workspaceData,
  // };
};

const mapDispatchToProps = {
  // closeChannelModal: sessionOperations.writeSessionData,
  // createChannel: channelsOperations.createChannel,
  // createCustomerChannel: channelsOperations.createCustomerChannel,
};

export default connect(mapStateToProps, mapDispatchToProps)(AddChannel);
