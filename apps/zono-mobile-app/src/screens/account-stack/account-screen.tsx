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

interface TabView {
  Icon?: React.ReactElement;
  text: string;
  onPress: () => void;
  isArrow?: boolean;
  isArrowDiagonal?: boolean;
  textBackgroundColor?: string;
}
const TabView: React.FC<TabView> = ({
  Icon,
  text,
  onPress,
  isArrow = true,
  textBackgroundColor,
  isArrowDiagonal = false,
}) => {
  return (
    <TouchableOpacity
      style={[globalStyles.flexRow, globalStyles.mV8]}
      onPress={onPress}
    >
      <View style={[globalStyles.flexRow, globalStyles.flex90Percent]}>
        {Icon && <View style={[globalStyles.mL16]}>{Icon}</View>}
        <Text
          style={[
            globalStyles.poppinMedium16,
            globalStyles.mL16,
            {
              color:
                textBackgroundColor ?? colors['lightTheme'].lightBlack80Opacity,
            },
          ]}
        >
          {text}
        </Text>
      </View>
      {isArrow &&
        (isArrowDiagonal ? <SVGS.ArrowDiagonalUp /> : <SVGS.GreyLeftArrow />)}
    </TouchableOpacity>
  );
};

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
      onPres: () => {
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
  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <View
        style={[
          globalStyles.flex1,
          globalStyles.mT24,
          globalStyles.flexColJcSpaceBetn,
        ]}
      >
        <AvatarView
          name={userDetails.data?.firstName ?? ''}
          mobile={
            userDetails.data?.inviteDetails?.phone
              ? `+${userDetails.data?.inviteDetails?.phone.slice(1)}`
              : ''
          }
          email={userDetails?.data?.email ?? ''}
        />

        {firstTabSection.map((tab) => (
          <TabView {...tab} />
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
          {secondTabSection.map((tab, index) => (
            // @ts-ignore
            <TabView {...tab} />
          ))}
        </View>
        <PoweredBy
          containerStyle={[globalStyles.flexRowAlCenter, globalStyles.mL16]}
        />
      </View>
    </SafeAreaView>
  );
};
