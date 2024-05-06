import { useNavigation } from '@react-navigation/native';
import {
  getLinkedWorkspaces,
  getWorkspace,
  getWorkspaceId,
  useCreateCustomerChannelMutation,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import React, { useState, useContext } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput as Input,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { Button, useTheme } from 'react-native-paper';
import Header from './header';
import LinearGradient from 'react-native-linear-gradient';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/shared';
import { useCreateChannelMutation } from '@zonofi/seller-rtk-store';
import { isWeb, ThemeContext } from '@zonofi/shared';

const AddChannel = (props) => {
  const themeOld = useTheme();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const { route, goBackOnModal } = props;
  const navigation = useNavigation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceData = useAppSelector(getWorkspace);
  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  //TO-DO
  //@ts-ignore
  const { colors, fonts, fontSize } = themeOld;

  const [channelName, setChannelName] = useState('');
  const [description, setDescription] = useState('');
  const [isSwitchOn, setIsSwitchOn] = useState(false);
  const [isActionSheet, setIsActionSheet] = useState(false);
  const [isButtonDisable, setIsButtonDisable] = useState(false);
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const title =
    workspaceData?.businessDetails?.companyName ??
    workspaceData?.businessDetails?.legalName;

  let id = isWeb() ? props.id : route?.params?.channelId;
  let name = isWeb() ? props.name : route?.params?.channelName;
  const [addChannel, addChannelResponse] = useCreateChannelMutation();
  const [createCustomerChannel] = useCreateCustomerChannelMutation();

  const handleDescription = (text: string) => {
    setDescription(text);
  };

  const handleChannelName = (text: string) => {
    setChannelName(text);
  };

  const addChannelToChannels = async () => {
    let accessType = isSwitchOn ? 'PVT' : 'ALL';
    const id = isWeb() ? props.id : route?.params?.channelId ?? '';
    if (id !== workspaceId) {
      accessType = 'PVT';
    }

    if (id === workspaceId) {
      const channelObj = {
        channelName,
        workspaceId: workspaceId,
        accessType,
        description,
        // contentType: images[0]?.mime,
        // localPath: images[0]?.path,
      };
      addChannel({
        channelName,
        workspaceId: workspaceId,
        accessType,
        description,
      });
    } else {
      const channelObj = {
        channelName,
        workspaceId: workspaceId,
        customerGroupId: id,
        description,
        // contentType: images[0]?.mime,
        // localPath: images[0]?.path,
      };
      createCustomerChannel(channelObj);
    }

    isWeb()
      ? goBackOnModal()
      : //@ts-ignore
        navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK, {
          screen: SELLER_NATIVE_APP_ROUTES.MY_CHANNEL_SCREEN,
          params: { channelId: id, channelName: name },
        });
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.communication.foreground }}>
      {!isWeb() ? (
        <Header
          goBack={() =>
            //@ts-ignore
            navigation.navigate(SELLER_NATIVE_APP_ROUTES.CREATE_CHANNEL_SCREEN)
          }
          title={title ?? ' '}
        />
      ) : (
        <View
          style={{
            marginTop: 25,
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '90%',
            alignItems: 'center',
            alignSelf: 'center',
          }}
        >
          <Pressable
            // style={{ position: 'relative', top: -2 }}
            onPress={() => goBackOnModal()}
          >
            <Icon
              type="ionicon"
              name="chevron-back-outline"
              style={[{ color: theme.text.primary }, styles.cameraIconStyle]}
            />
          </Pressable>
          <View
            style={
              {
                // alignItems: 'center',
                // paddingHorizontal: 30,
                // flexDirection: 'row',
              }
            }
          >
            <Text
              style={[
                fonts.regular,
                fontSize.h1,
                {
                  color: theme.text.primary,
                  // flexWrap: 'wrap',
                  // position: 'relative',
                  // left: '41%',
                },
              ]}
            >
              {title}
            </Text>
          </View>
          {isWeb() && (
            <TouchableOpacity
              onPress={() => props.setOpenChannelModal(false)}
              style={{
                position: 'relative',
                backgroundColor: theme.communication.foreground,
                width: 32,
                height: 32,
                // left: '81%',
                borderRadius: 20,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  color: theme.text.primary,
                  fontWeight: '500',
                  fontSize: 18,
                }}
              >
                X
              </Text>
            </TouchableOpacity>
          )}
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
              color: theme.text.primary,
              textAlign: 'center',
              width: '70%',
              alignSelf: 'center',
              marginBottom: 25,
            },
          ]}
        >
          You are adding new channel to{' '}
          <Text style={{ fontFamily: 'FiraSans-SemiBold' }}>{`"${name}"`}</Text>
        </Text>
        {images.length ? (
          <TouchableOpacity
            onPress={() => {
              setIsActionSheet(true);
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
              setIsActionSheet(true);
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
          <Text style={[{ color: theme.text.primary }, styles.textStyle]}>
            Choose channel picture
          </Text>
        </View>

        {/* <FloatingTextInput 
        containerStyle={[ fonts.regular]}
        placeholderTextstyle={fonts.regular}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          fonts.regular,
          {color: "white"},
        ]}
        title="Enter channel name"
        value={channelName}
        onChangeText={handleChannelName}
        /> */}

        <Input
          style={[
            fontSize.p1,
            fonts.regular,
            {
              color: theme.text.primary,
              borderColor: '#34353e',
              borderWidth: 1,
              borderRadius: 5,
              paddingLeft: 15,
              height: isWeb() && 53,
            },
          ]}
          placeholder="Enter channel name"
          placeholderTextColor="#9295a5"
          onChangeText={handleChannelName}
          value={channelName}
        />
        {id === workspaceId ? (
          <View>
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: 'Fira Sans, sans-serif',
                fontWeight: '500',
                fontSize: 16,
                marginTop: 10,
              }}
            >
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
                    {
                      color: !isSwitchOn ? '#1a1b23' : '#fff',
                      fontSize: 16,
                      fontWeight: 'bold',
                    },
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
                    {
                      color: isSwitchOn ? '#1a1b23' : '#fff',
                      fontSize: 16,
                      fontWeight: 'bold',
                    },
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
              { color: theme.text.primary, paddingLeft: 12 },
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
              addChannelToChannels();
            }}
          >
            <Text
              style={[
                fontSize.p2,
                {
                  color: 'white',
                  letterSpacing: 0,
                  paddingRight: 10,
                  fontFamily: 'FiraSans-SemiBold',
                  fontSize: 16,
                },
              ]}
            >
              Add Channel
            </Text>
          </Button>
          <View style={{ position: 'absolute', right: 60, top: 5 }}>
            {isLoading && (
              <ActivityIndicator size="large" color={theme.text.primary} />
            )}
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
                {
                  color: 'white',
                  letterSpacing: 0,
                  fontFamily: 'FiraSans-SemiBold',
                  fontSize: 16,
                },
              ]}
            >
              Add Channel
            </Text>
          </Button>
        </View>
      )}

      {/* {isActionSheet && (
        <ActionSheetForMobile
          isModalVisible={isActionSheet}
          onPressGallery={() => {
            setIsActionSheet(false);
            ImagePicker.openPicker({
              multiple: true,
              mediaType: 'photo',
            }).then(async image => {
              const resizedPics = await ResizeImages(image);
              setImages(resizedPics);
              setIsActionSheet(false);
            });
          }}
          onPressCamera={() => {
            setIsActionSheet(false);
            ImagePicker.openCamera({
              useFrontCamera: true,
            })
              .then(async image => {
                const resizedPics = await ResizeImages(image);
                setImages(resizedPics);
                setIsActionSheet(false);
              })
              .catch(e => console.log(e));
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
  imageView: {
    width: 102,
    height: 102,
    backgroundColor: '#34353e',
    borderRadius: 51,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 30,
  },
  textStyle: {
    alignSelf: 'center',
    fontFamily: 'Fira Sans, sans-serif',
    fontWeight: '500',
    fontSize: 16,
  },
  descriptionStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    borderRadius: 6,
    height: 125,
    marginTop: 30,
    marginBottom: 15,
    paddingTop: 5,
    justifyContent: 'flex-start',
  },
  cameraIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 35,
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
  iconStyle: {
    color: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 22,
    alignSelf: 'center',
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
    bottom: 15,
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
});

export default AddChannel;
