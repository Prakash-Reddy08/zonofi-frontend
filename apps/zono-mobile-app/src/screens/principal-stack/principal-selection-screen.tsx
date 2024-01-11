import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { PrincipalStackNavProps } from '../../navigation';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AsyncStorageKeys,
  EmitterKeys,
  ForwardedModalMethods,
  GuidedTourStartModal,
  InviteModalDetails,
  PoweredBy,
  PrincipalInviteModal,
  PrincipalsInviteesList,
  SVGS,
  Strings,
  TourGuideConfig,
  ZONOAPPROUTES,
  colors,
  getDataFromAsyncStorage,
  globalStyles,
  AvatarView,
  AppName,
} from '@zonofi/zono-app';
import {
  dispatch,
  getLinkedWorkspaces,
  getUserData,
  getWorkspaceId,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetDocumentsQuery,
} from '@zonofi/seller-rtk-store';
import LinearGradient from 'react-native-linear-gradient';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { CopilotStep, walkthroughable } from 'react-native-copilot';
import { emitter } from '../../app/App';
import UltimateConfig from 'react-native-ultimate-config';

const inititalInviteDetails = {
  id: '',
  profilePic: '',
  spaceName: '',
  customerCode: '',
  gstNumber: '',
  firmName: '',
  mobileNumber: '',
  emailId: '',
  numberVerified: true,
};

const CoPilotView = walkthroughable(View);

export const PrincipalSelectionScreen: React.FC<
  PrincipalStackNavProps<'PrincipalSelectionScreen'>
> = ({ navigation, route }) => {
  const [selectedInviteDetails, setSelectedInviteDetails] = React.useState(
    inititalInviteDetails
  );
  const [guidedTourComplete, setGuidedTourComplete] = React.useState(true);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const [getUserProfile, userProfileResponse] = useLazyGetDocumentsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const ref = React.useRef<BottomSheetModal>();
  const guidedTourModalRef = React.useRef<ForwardedModalMethods>();
  const user = useAppSelector(getUserData);
  const profilePicUrl = React.useMemo(
    () => userProfileResponse.data?.[0]?.url,
    [userProfileResponse]
  );

  const onPressInvite = (details: InviteModalDetails) => {
    setSelectedInviteDetails({ ...details });
    ref?.current?.present();
  };

  React.useEffect(() => {
    getUserProfile({
      sequenceNo: Strings.ONE,
      subType: Strings.PASSPORT_PHOTO,
      entityId: userData.id,
      workspaceId,
      documentType: Strings.CUSTOMAR,
    });
  }, []);

  React.useEffect(() => {
    getData();
    const listener = () => {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
        screen: ZONOAPPROUTES.HOME_SCREEN,
      });
    };

    emitter.on(EmitterKeys.PAGECHANGED, listener);

    return () => {
      emitter.off(EmitterKeys.PAGECHANGED, listener);
    };
  }, []);

  React.useEffect(() => {
    if (!guidedTourComplete) {
      guidedTourModalRef?.current?.open();
    }
  }, [guidedTourComplete]);

  const getData = async () => {
    try {
      const value = await getDataFromAsyncStorage(
        AsyncStorageKeys.GUDIDEDTOURCOMPLETE
      );
      if (value !== null) {
        setGuidedTourComplete(true);
      } else {
        setGuidedTourComplete(false);
      }
    } catch (e) {}
  };
  React.useEffect(() => {
    const action = navigation.addListener('beforeRemove', (e) =>
      e.preventDefault()
    );
    return action;
  }, [navigation]);

  React.useEffect(() => {
    dispatch(
      updateSelectedPrincipal({
        customerName: linkedWorkSpaces[0]?.spaceName,
        id: linkedWorkSpaces[0]?.id,
        inviteId: linkedWorkSpaces[0]?.inviteId,
        principalWorkspaceId: linkedWorkSpaces[0]?.principalWorkspaceId,
        spaceName: linkedWorkSpaces[0]?.spaceName,
        workspaceId: linkedWorkSpaces[0]?.clientWorkspaceId,
        referenceNumber: 0,
        profilePic: linkedWorkSpaces[0]?.profilePic,
        customerCode: linkedWorkSpaces[0]?.customerCode,
      })
    );
  }, []);

  return (
    <View style={[globalStyles.flex1]}>
      <StatusBar
        backgroundColor={
          colors['lightTheme'].principalSelectionScreen.statusBackground
        }
      />
      <LinearGradient
        colors={Object.values(
          colors['lightTheme'].principalSelectionScreen.backgroundGradient
        )}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
        locations={[0.8, 1]}
        style={[
          globalStyles.flex1,
          globalStyles.justifyContentFlexEnd,
          globalStyles.bottomBorderR32,
        ]}
      >
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posLeft0,
            globalStyles.posRight0,
            globalStyles.posTopMin20,
            globalStyles.width100,
            globalStyles.height100,
          ]}
        >
          {UltimateConfig.APP === AppName.PHARMCONNECT && (
            <SVGS.ConnectedDots
              width={ACTUAL_WIDTH}
              height={ACTUAL_HEIGHT}
              viewBox={`0 0 ${ACTUAL_WIDTH} ${ACTUAL_HEIGHT}`}
            />
          )}
        </View>
        <View
          style={[
            globalStyles.flex90Percent,
            globalStyles.borderRd32,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <View
            style={[
              globalStyles.flexColAlCenterJcCenter,
              globalStyles.mB24,
              globalStyles.mT16,
            ]}
          >
            <View style={[styles.avatar]}>
              <AvatarView profilePicUrl={profilePicUrl} hideCameraIcon={true} />
            </View>
            <Text
              style={[
                globalStyles.montserratAlternatesMedium20,
                globalStyles.mT60,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.WELCOME_X.replace('X', user?.firstName)}
            </Text>
          </View>
          <CopilotStep
            text={TourGuideConfig.one.text}
            order={TourGuideConfig.one.order}
            name={TourGuideConfig.one.name}
          >
            <CoPilotView
              style={[
                globalStyles.flex1,
                { backgroundColor: colors['lightTheme'].transparent },
              ]}
            >
              <PrincipalsInviteesList
                navigation={navigation}
                onPressInvite={onPressInvite}
              />
            </CoPilotView>
          </CopilotStep>
        </View>
      </LinearGradient>
      <PoweredBy
        containerStyle={[globalStyles.mT30, globalStyles.flexColumnAlCenter]}
        textStyle={[
          globalStyles.poppinMedium14,
          globalStyles.mR4,
          { color: colors['lightTheme'].textPrimary },
        ]}
      />
      <PrincipalInviteModal
        selectedInviteDetails={selectedInviteDetails}
        ref={ref}
        navigation={navigation}
      />
      <GuidedTourStartModal ref={guidedTourModalRef} />
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: { position: 'absolute', top: -75 },
  profilePic: {
    position: 'absolute',
    top: -65,
  },
});
