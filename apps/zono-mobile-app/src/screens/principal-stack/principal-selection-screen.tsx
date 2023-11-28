import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PrincipalStackNavProps } from '../../navigation';
import {
  Avatar,
  InviteModalDetails,
  PoweredBy,
  PrincipalInviteModal,
  PrincipalsInviteesList,
  SVGS,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { getUserData, useAppSelector } from '@zonofi/seller-rtk-store';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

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

export const PrincipalSelectionScreen: React.FC<
  PrincipalStackNavProps<'PrincipalSelectionScreen'>
> = ({ navigation, route }) => {
  const [selectedInviteDetails, setSelectedInviteDetails] = React.useState(
    inititalInviteDetails
  );
  const ref = React.useRef<BottomSheetModal>();
  const user = useAppSelector(getUserData);

  const onPressInvite = (details: InviteModalDetails) => {
    setSelectedInviteDetails({ ...details });
    ref?.current?.present();
  };

  return (
    <SafeAreaView style={[globalStyles.flex1]}>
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
            globalStyles.flex90Percent,
            globalStyles.pH24,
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
          <PrincipalsInviteesList
            navigation={navigation}
            onPressInvite={onPressInvite}
          />
        </View>
      </LinearGradient>
      <PoweredBy
        containerStyle={[
          globalStyles.flexRowAlCenter,
          globalStyles.alignSelfCenter,
        ]}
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
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  avatar: { top: -55 },
  profilePic: {
    position: 'absolute',
    top: -65,
  },
});
