import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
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
} from '@zonofi/zono-app';
import React from 'react';
import {
  dispatch,
  getSelectedPrincipal,
  logOut,
  useAppSelector,
  useLazyGetUserV2Query,
  useLogoutMutation,
} from '@zonofi/seller-rtk-store';

export const AccountScreen: React.FC<AccountStackNavProps<'AccountScreen'>> = ({
  navigation,
}) => {
  const [fetchUser, userDetails] = useLazyGetUserV2Query();
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [logout] = useLogoutMutation();

  React.useEffect(() => {
    fetchUser({
      includeCFA: true,
      sellerWorkspaceId: selectedPrincipal.principalWorkspaceId,
    });
  }, []);

  const firstTabSection = [
    {
      Icon: <SVGS.BlueAvatarIcon />,
      text: Strings.PERSONAL_DETAILS,
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
          screen: ZONOAPPROUTES.PERSONAL_DETAILS_SCREEN,
        });
      },
    },
    {
      Icon: <SVGS.FirmIcon />,
      text: Strings.FIRM_DETAILS,
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
          screen: ZONOAPPROUTES.FIRM_DETAILS_SCREEN,
        });
      },
    },
    {
      Icon: <SVGS.BellStraight />,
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
        ? `+${userDetails.data?.inviteDetails?.phone.slice(1)}`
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
      <View style={[globalStyles.flexColJcSpaceBetn, globalStyles.mT16]}>
        <View style={[globalStyles.alignItemsCenter]}>
          <AvatarView />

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
        <View style={[globalStyles.mL8]}>
          {secondTabSection.map((tab) => (
            <OptionView {...tab} />
          ))}
        </View>
        <View
          style={[globalStyles.flexRowAlStartJcSpaceBetn]}
        >
          <PoweredBy
            containerStyle={[globalStyles.flexRowAlCenter, globalStyles.mL16]}
          />
          <Text
            style={[
              globalStyles.poppinRegular14,
              globalStyles.mR16,
              globalStyles.textAlignCenter,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >{`${Strings.APP_VERSION} (${getConfigValue('ENV').toLocaleUpperCase()})`}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};
