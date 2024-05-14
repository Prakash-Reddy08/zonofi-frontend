import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, TouchableOpacity, View } from 'react-native';

import {
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { CopilotStep, walkthroughable } from 'react-native-copilot';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';

import UltimateConfig from 'react-native-ultimate-config';
import {
  ACTUAL_WIDTH,
  Avatar,
  NofiticationBell,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import moment from 'moment';

interface HomeScreenHeaderProps {
  openDrawer: () => void;
  navigateToFeeds: () => void;
  moveDateAWeekInForward: () => void;
  moveDateAWeekLater: () => void;
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

export const HomeScreenHeaderSalesRep: React.FC<HomeScreenHeaderProps> = ({
  openDrawer,
  navigateToFeeds,
  dateRange,
  moveDateAWeekInForward,
  moveDateAWeekLater,
}) => {
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const userDetails = useAppSelector(getUserData);

  return (
    <SafeAreaView style={[globalStyles.flexColumn]}>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pR16,
          {
            // width: ACTUAL_WIDTH,
            //   height: ACTUAL_HEIGHT * 0.15,
          },
        ]}
      >
        <View style={[globalStyles.flexRowAlCenter, globalStyles.mV12]}>
          <Avatar
            profileUrl={userDetails?.profilePic}
            title={userDetails?.firstName}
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
                {_.startCase(userDetails?.firstName)}
              </Text>
              {/* {linkedWorkSpaces?.length > 1 && (
                <Icon
                  type="feather"
                  name="chevron-down"
                  color={colors['lightTheme'].homeScreenHeaderText}
                  size={20}
                  style={globalStyles.mL8}
                />
              )} */}
            </View>
            {linkedWorkSpaces && linkedWorkSpaces?.length > 1 && (
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {linkedWorkSpaces[0].spaceName}
              </Text>
            )}
          </View>
        </View>

        <NofiticationBell
          onPress={navigateToFeeds}
          selectedPrincipalAccount={selectedPrincipalAccount}
        />
      </View>
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pH16]}
      >
        <TouchableOpacity
          onPress={openDrawer}
          style={[globalStyles.flexRowAlCenter]}
        >
          <Icon
            type="ionicon"
            name="calendar-outline"
            color="#0067FF"
            size={23}
          />
          <View style={[globalStyles.flexColumn, globalStyles.mL12]}>
            <View style={[globalStyles.flexRowAlCenter]}>
              <Text
                style={[globalStyles.poppinSemiBold14, { color: '#0067FF' }]}
              >
                Last Week
              </Text>
              <Icon
                type="entypo"
                name="chevron-down"
                color="#0067FF"
                size={15}
                style={[globalStyles.mL4]}
              />
            </View>
            <Text style={[globalStyles.poppinMedium10, { color: '#626F86' }]}>
              {`${moment(dateRange.startDate).format('Do MMM')} - ${moment(
                dateRange.endDate
              ).format('Do MMM')}`}
            </Text>
          </View>
        </TouchableOpacity>
        <View style={[globalStyles.flexRowAlCenter]}>
          <TouchableOpacity onPress={moveDateAWeekLater}>
            <Icon
              type="entypo"
              name="chevron-left"
              color={colors['lightTheme'].brandiesBlue}
              size={28}
              style={[globalStyles.mL4]}
            />
          </TouchableOpacity>
          <TouchableOpacity
            disabled={moment().diff(moment(dateRange.endDate), 'days') === 0}
            onPress={moveDateAWeekInForward}
          >
            <Icon
              type="entypo"
              name="chevron-right"
              color={
                moment().diff(moment(dateRange.endDate), 'days') === 0
                  ? colors['lightTheme'].grey75Opacity
                  : colors['lightTheme'].brandiesBlue
              }
              size={28}
              style={[globalStyles.mL4]}
            />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};
