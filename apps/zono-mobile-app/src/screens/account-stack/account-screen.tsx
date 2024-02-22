import {
  Alert,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { AccountStackNavProps } from '../../navigation';
import {
  colors,
  globalStyles,
  AvatarView,
  SVGS,
  PoweredBy,
  Strings,
  ZONOAPPROUTES,
  OptionView,
  getConfigValue,
  UploadProfileModal,
  Encoding,
  uploadToS3,
  ACTUAL_WIDTH,
  AppName,
  Header,
  ACTUAL_HEIGHT,
} from '@zonofi/zono-app';
import React from 'react';
import {
  dispatch,
  getSelectedPrincipal,
  getUserData,
  getWorkspaceId,
  logOut,
  useAppSelector,
  useLazyGetDocumentsQuery,
  useLazyGetUserV2Query,
  useLogoutMutation,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import ImagePicker, {
  Image as CropRectImage,
} from 'react-native-image-crop-picker';
import RNFetchBlob from 'react-native-blob-util';
import {
  check,
  openSettings,
  PERMISSIONS,
  request,
  RESULTS,
} from 'react-native-permissions';
import UltimateConfig from 'react-native-ultimate-config';
import { Animated } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import _ from 'lodash';

const pickerProps = {
  width: ACTUAL_WIDTH * 0.5,
  height: ACTUAL_WIDTH * 0.5,
  cropping: true,
  freeStyleCropEnabled: true,
};
const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

export const AccountScreen: React.FC<AccountStackNavProps<'AccountScreen'>> = ({
  navigation,
}) => {
  const [fetchUser, userDetails] = useLazyGetUserV2Query();
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [logout] = useLogoutMutation();
  const [profilePicUrl, setProfilePicUrl] = React.useState('');
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const [getUserProfile, userProfileResponse] = useLazyGetDocumentsQuery();
  const [fetchPresignedUrl] = useUploadWorkspaceDocumentsMutation();
  const uploadProfileModalRef = React.useRef<BottomSheetModal>(null);
  const forceRender = new Animated.Value(0);
  const [headerHeight, setHeaderHeight] = React.useState(0);

  React.useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = () => {
    return getUserProfile({
      sequenceNo: Strings.ONE,
      subType: Strings.PASSPORT_PHOTO,
      entityId: userData.id,
      workspaceId,
      documentType: Strings.CUSTOMAR,
    });
  };

  React.useEffect(() => {
    if (userProfileResponse.isSuccess) {
      setProfilePicUrl(userProfileResponse.data?.[0]?.url);
    }
  }, [userProfileResponse]);

  const onUploadPic = async (media: CropRectImage) => {
    onCloseProfileModal();

    try {
      const response = await fetchPresignedUrl({
        documentType: Strings.CUSTOMAR,
        entityId: userData.id,
        mimeType: media?.mime,
        subType: Strings.PASSPORT_PHOTO,
        sequenceNo: Strings.ONE,
        workspaceId,
      }).unwrap();

      const imageBlob = await RNFetchBlob.fs.readFile(
        media.path,
        Encoding.BASE_64
      );

      await uploadToS3(response.presignedUrl, imageBlob);
      fetchProfile();
    } catch (e) {}
  };

  const onOpenUploadModal = async () => {
    uploadProfileModalRef.current?.present();
  };

  const onCloseProfileModal = () => {
    uploadProfileModalRef.current?.close();
  };

  const showAlert = (type: 'Gallery' | 'Camera') => {
    Alert.alert(
      Strings.X_PERMISSION.replace('X', type),
      Strings.X_OPEN_SETTINGS.replace('X', type),
      [
        {
          text: Strings.OPEN_SETTINGS,
          style: 'cancel',
          onPress: () => {
            openSettings().catch(() => {});
          },
        },

        {
          text: Strings.OK,
          onPress: () => {
            uploadProfileModalRef.current?.dismiss();
          },
        },
      ],
      { cancelable: false }
    );
  };

  const requestCameraPermission = () => {
    request(PERMISSIONS[Platform.OS.toUpperCase()].CAMERA).then((result) => {
      switch (result) {
        case RESULTS.GRANTED:
          ImagePicker.openCamera(pickerProps).then(
            onUploadPic,
            onCloseProfileModal
          );
          break;
        case RESULTS.LIMITED:
          ImagePicker.openCamera(pickerProps).then(
            onUploadPic,
            onCloseProfileModal
          );
          break;
        case RESULTS.BLOCKED:
          showAlert('Camera');
          break;
        default:
          uploadProfileModalRef.current?.dismiss();
          break;
      }
    });
  };

  const onCameraOpen = () => {
    check(PERMISSIONS[Platform.OS.toUpperCase()].CAMERA)
      .then((result) => {
        switch (result) {
          case RESULTS.UNAVAILABLE:
            Alert.alert('Feature is unavailable');
            uploadProfileModalRef.current?.dismiss();
            break;
          case RESULTS.DENIED:
            requestCameraPermission();
            break;
          case RESULTS.LIMITED:
            ImagePicker.openCamera(pickerProps).then(
              onUploadPic,
              onCloseProfileModal
            );
            break;
          case RESULTS.GRANTED:
            ImagePicker.openCamera(pickerProps).then(
              onUploadPic,
              onCloseProfileModal
            );
            break;
          case RESULTS.BLOCKED:
            showAlert('Camera');
            break;
        }
      })
      .catch((error) => {});
  };

  const requestGalleryPermission = () => {
    request(
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
        : PERMISSIONS.IOS.PHOTO_LIBRARY
    ).then((result) => {
      switch (result) {
        case RESULTS.GRANTED:
          ImagePicker.openPicker(pickerProps).then(
            onUploadPic,
            onCloseProfileModal
          );
          break;
        case RESULTS.LIMITED:
          ImagePicker.openPicker(pickerProps).then(
            onUploadPic,
            onCloseProfileModal
          );
          break;
        case RESULTS.BLOCKED:
          showAlert('Gallery');
          break;
        default:
          uploadProfileModalRef.current?.dismiss();
          break;
      }
    });
  };

  const onGalleryOpen = () => {
    check(
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE
        : PERMISSIONS.IOS.PHOTO_LIBRARY
    )
      .then((result) => {
        switch (result) {
          case RESULTS.UNAVAILABLE:
            Alert.alert('Feature is unavailable');
            uploadProfileModalRef.current?.dismiss();
            break;
          case RESULTS.DENIED:
            requestGalleryPermission();
            break;
          case RESULTS.LIMITED:
            ImagePicker.openPicker(pickerProps).then(
              onUploadPic,
              onCloseProfileModal
            );
            break;
          case RESULTS.GRANTED:
            ImagePicker.openPicker(pickerProps).then(
              onUploadPic,
              onCloseProfileModal
            );
            break;
          case RESULTS.BLOCKED:
            showAlert('Gallery');
            break;
        }
      })
      .catch((error) => {});
  };

  React.useEffect(() => {
    if (!_.isUndefined(selectedPrincipal)) {
      fetchUser({
        includeCFA: true,
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      });
    }
  }, []);

  const firstTabSection = [
    {
      Icon:
        UltimateConfig.APP === AppName.PHARMCONNECT ? (
          <SVGS.BlueAvatarIcon />
        ) : (
          <SVGS.SkyBlueAvatarIcon />
        ),
      text: Strings.PERSONAL_DETAILS,
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
          screen: ZONOAPPROUTES.PERSONAL_DETAILS_SCREEN,
        });
      },
    },
    {
      Icon:
        UltimateConfig.APP === AppName.PHARMCONNECT ? (
          <SVGS.FirmIcon />
        ) : (
          <SVGS.FirmSkyBlueIcon />
        ),
      text: Strings.FIRM_DETAILS,
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
          screen: ZONOAPPROUTES.FIRM_DETAILS_SCREEN,
        });
      },
    },
    {
      Icon:
        UltimateConfig.APP === AppName.PHARMCONNECT ? (
          <SVGS.BellStraight />
        ) : (
          <SVGS.BellStraightSkyBlue />
        ),
      text: Strings.NOTIFICATION_SETTINGS,
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
          screen: ZONOAPPROUTES.NOTIFICATION_SETTING_SCREEN,
        });
      },
    },
  ];

  const secondTabSection = [
    {
      isArrowDiagonal: true,
      text: Strings.ABOUT,
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
          screen: ZONOAPPROUTES.ABOUT_SCREEN,
        });
      },
    },
    {
      isArrow: false,
      text: Strings.LOGOUT,
      textBackgroundColor: colors['lightTheme'].cherryRed,
      onPress: async () => {
        await logout();
        dispatch(logOut());
      },
    },
  ];

  const userDetailSection = [
    {
      text: userDetails.data?.firstName ?? '',
      textStyle: [
        globalStyles.poppinSemiBold20,
        { color: colors['lightTheme'].textPrimary },
      ],
    },
    {
      text: userDetails.data?.inviteDetails?.phone
        ? `+91 ${userDetails.data?.inviteDetails?.phone.slice(3)}`
        : '',
      textStyle: [
        globalStyles.poppinRegular14,
        { color: colors['lightTheme'].textSecondary },
      ],
    },
    {
      text: userDetails?.data?.email ?? '',
      textStyle: [
        globalStyles.poppinRegular14,
        { color: colors['lightTheme'].textSecondary },
      ],
    },
  ];

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <StatusBar
        backgroundColor={colors['lightTheme'].header}
        barStyle="dark-content"
      />
      <Animated.ScrollView
        onScroll={Animated.event(
          [
            {
              nativeEvent: {
                contentOffset: {
                  y: forceRender,
                },
              },
            },
          ],
          {
            useNativeDriver: true,
          }
        )}
        contentContainerStyle={[
          globalStyles.flex1,
          { marginTop: headerHeight },
        ]}
      >
        <View
          style={[
            globalStyles.flexColJcSpaceBetn,
            globalStyles.mT10,
            globalStyles.mB30,
          ]}
        >
          <View style={[globalStyles.alignItemsCenter, globalStyles.mB50]}>
            <AvatarView
              onPress={onOpenUploadModal}
              profilePicUrl={profilePicUrl}
            />

            {userDetailSection.map((userDetail) => (
              <Text style={userDetail.textStyle}>{userDetail.text}</Text>
            ))}
          </View>
          {firstTabSection.map((tab) => (
            <OptionView {...tab} />
          ))}
        </View>
        <View
          style={[
            globalStyles.flex1,
            globalStyles.flexColJcSpaceBetn,
            { backgroundColor: colors['lightTheme'].grey97Opacity },
          ]}
        >
          <View style={[globalStyles.mL8, globalStyles.mT30]}>
            {secondTabSection.map((tab) => (
              <OptionView {...tab} />
            ))}
          </View>
          <View style={[globalStyles.flexRowAlStartJcSpaceBetn]}>
            <PoweredBy
              containerStyle={[globalStyles.flexRowAlCenter, globalStyles.mL16]}
              textStyle={[
                UltimateConfig.APP === AppName.PHARMCONNECT
                  ? globalStyles.poppinRegular12
                  : globalStyles.poppinRegular10,
                { color: colors['lightTheme'].textPrimary },
              ]}
            />
            <Text
              style={[
                globalStyles.poppinRegular14,
                globalStyles.mR16,
                globalStyles.textAlignCenter,
                { color: colors['lightTheme'].textPrimary, lineHeight: 34 },
              ]}
            >
              {`${
                Strings.APP_VERSION
              } (${UltimateConfig.NX_ENV.toLocaleUpperCase()})`}
            </Text>
          </View>
        </View>
      </Animated.ScrollView>

      <View
        onLayout={(event) => {
          if (headerHeight !== event.nativeEvent.layout.height) {
            setHeaderHeight(event.nativeEvent.layout.height);
          }
        }}
        style={[globalStyles.posAbsolute, globalStyles.width100]}
      >
        <AnimatedBlurView
          style={[
            StyleSheet.absoluteFill,
            {
              opacity: forceRender.interpolate({
                inputRange: [0, 10],
                outputRange: [0, 1],
              }),
            },
          ]}
          blurType="light"
          reducedTransparencyFallbackColor="black"
        />
        <Header
          backgroundColor={
            UltimateConfig.APP === AppName.PHARMCONNECT
              ? colors['lightTheme'].white
              : colors['lightTheme'].transparent
          }
          textColor={colors['lightTheme'].charcoal}
          title={Strings.MY_ACC}
          onPress={() => {
            navigation.canGoBack() && navigation.goBack();
          }}
        />
      </View>
      <UploadProfileModal
        ref={uploadProfileModalRef}
        onCameraOpen={onCameraOpen}
        onGalleryOpen={onGalleryOpen}
      />
    </SafeAreaView>
  );
};
