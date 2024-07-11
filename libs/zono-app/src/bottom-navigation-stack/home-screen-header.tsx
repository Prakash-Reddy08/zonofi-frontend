import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../styles';
import { Text, TouchableOpacity, View } from 'react-native';
import { Avatar } from '../common';
import {
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspace,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { CopilotStep, walkthroughable } from 'react-native-copilot';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, TourGuideConfig } from '../constants';
import { NofiticationBell } from './notification-bell';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName, InviteUserType } from '../types';

interface HomeScreenHeaderProps {
  openDrawer: () => void;
  navigateToFeeds: () => void;
}

const CopilotTouchableOpacity = walkthroughable(TouchableOpacity);
export const HomeScreenHeader: React.FC<HomeScreenHeaderProps> = ({
  openDrawer,
  navigateToFeeds,
}) => {
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  // const isSalesRoleEnabled =
  //   useAppSelector(getUserData)?.inviteUserType === InviteUserType.SALES;
  const loggedInUserType = useGetLoggedInUserType();
  const isSalesOrPricipal = loggedInUserType !== InviteUserType.DISTRIBUTOR;

  return (
    <SafeAreaView
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pR16,
        {
          width: ACTUAL_WIDTH,
          height: ACTUAL_HEIGHT * 0.15,
        },
      ]}
    >
      {isSalesOrPricipal ? (
        <View style={[globalStyles.flexRowAlCenter, globalStyles.mV12]}>
          <Avatar
            profileUrl={selectedPrincipalAccount?.profilePic}
            title={selectedPrincipalAccount?.spaceName}
          />
          <View style={[globalStyles.flexColumn]}>
            <View style={[globalStyles.flexRowAlCenter]}>
              <Text
                style={[
                  globalStyles.poppinMedium16,
                  globalStyles.textAlignVerticalBottom,
                  { color: colors['lightTheme'].homeScreenHeaderText },
                ]}
              >
                {_.startCase(selectedPrincipalAccount?.spaceName)}
              </Text>
              {linkedWorkSpaces?.length > 1 && (
                <Icon
                  type="feather"
                  name="chevron-down"
                  color={colors['lightTheme'].homeScreenHeaderText}
                  size={20}
                  style={globalStyles.mL8}
                />
              )}
            </View>
            <Text
              style={[
                globalStyles.poppinMedium12,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {selectedPrincipalAccount?.customerCode}
            </Text>
          </View>
        </View>
      ) : (
        <CopilotStep
          text={TourGuideConfig.two.text}
          order={TourGuideConfig.two.order}
          name={TourGuideConfig.two.name}
        >
          <CopilotTouchableOpacity
            style={[globalStyles.flexRowAlCenter, globalStyles.mV12]}
            onPress={openDrawer}
          >
            <Avatar
              profileUrl={selectedPrincipalAccount?.profilePic}
              title={selectedPrincipalAccount?.spaceName}
            />
            <View style={[globalStyles.flexColumn]}>
              <View style={[globalStyles.flexRowAlCenter]}>
                <Text
                  style={[
                    globalStyles.poppinMedium16,
                    globalStyles.textAlignVerticalBottom,
                    { color: colors['lightTheme'].homeScreenHeaderText },
                  ]}
                >
                  {_.startCase(selectedPrincipalAccount?.spaceName)}
                </Text>
                {linkedWorkSpaces?.length > 1 && (
                  <Icon
                    type="feather"
                    name="chevron-down"
                    color={colors['lightTheme'].homeScreenHeaderText}
                    size={20}
                    style={globalStyles.mL8}
                  />
                )}
              </View>
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {selectedPrincipalAccount?.customerCode}
              </Text>
            </View>
          </CopilotTouchableOpacity>
        </CopilotStep>
      )}

      {/* {UltimateConfig.APP === AppName.SALES_REP ? (
        <NofiticationBell
          onPress={navigateToFeeds}
          selectedPrincipalAccount={selectedPrincipalAccount}
        />
      ) : ( */}
      <CopilotStep
        text={TourGuideConfig.three.text}
        order={TourGuideConfig.three.order}
        name={TourGuideConfig.three.name}
      >
        <NofiticationBell
          onPress={navigateToFeeds}
          selectedPrincipalAccount={selectedPrincipalAccount}
        />
      </CopilotStep>
    </SafeAreaView>
  );
};
