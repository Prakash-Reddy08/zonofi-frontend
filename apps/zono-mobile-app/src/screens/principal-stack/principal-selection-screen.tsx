import React from 'react';
import {
  BackHandler,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { PrincipalStackNavProps } from '../../navigation';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AsyncStorageKeys,
  Avatar,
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
} from '@zonofi/zono-app';
import {
  dispatch,
  getLinkedWorkspaces,
  getUserData,
  updateSelectedPrincipal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { CopilotStep, walkthroughable } from 'react-native-copilot';
import { emitter } from '../../app/App';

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

  const ref = React.useRef<BottomSheetModal>();
  const guidedTourModalRef = React.useRef<ForwardedModalMethods>();
  const user = useAppSelector(getUserData);

  const onPressInvite = (details: InviteModalDetails) => {
    setSelectedInviteDetails({ ...details });
    ref?.current?.present();
  };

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
    const backAction = () => {
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, []);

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
      <StatusBar backgroundColor={colors['lightTheme'].deepSaffron} />
      <LinearGradient
        colors={[colors['lightTheme'].white, colors['lightTheme'].deepSaffron]}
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
          <SVGS.ConnectedDots
            width={ACTUAL_WIDTH}
            height={ACTUAL_HEIGHT}
            viewBox={`0 0 ${ACTUAL_WIDTH} ${ACTUAL_HEIGHT}`}
          />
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
            {user?.profilePic ? (
              <Avatar
                profileUrl={user?.profilePic}
                title={user?.firstName}
                size={80}
                styles={[globalStyles.posAbsolute, styles.avatar]}
              />
            ) : (
              <View style={[styles?.profilePic]}>
                <SVGS.ProfilePic />
              </View>
            )}
            <Text
              style={[
                globalStyles.montserratAlternatesMedium20,
                globalStyles.mT30,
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
        textStyle={[
          globalStyles.poppinMedium14,
          globalStyles.mR4,
          { color: colors['lightTheme'].textPrimary },
        ]}
      />
      <Text
        style={[
          globalStyles.poppinRegular14,
          globalStyles.textAlignCenter,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {` (app-${Platform.OS}-${Strings.APP_VERSION}-uat)`}
      </Text>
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
  avatar: { top: -55 },
  profilePic: {
    position: 'absolute',
    top: -65,
  },
});
