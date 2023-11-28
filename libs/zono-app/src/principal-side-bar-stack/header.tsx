import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../styles';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Avatar } from '../common';
import { SVGS } from '../assets';
import {
  getCustomerSummary,
  SelectedPrincipal,
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyListCartQuery,
  getHomePageLastRefreshedDateTime,
} from '@zonofi/seller-rtk-store';
import { CopilotStep, walkthroughable } from 'react-native-copilot';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import moment from 'moment';
import { Copilot } from '../types';
import { TourGuideConfig } from '../constants';

interface PrincipalSideBarStackHeaderProps {
  openDrawer: () => void;
  navigateToFeeds: () => void;
}

const CopilotTouchableOpacity = walkthroughable(TouchableOpacity);
export const PrincipalSideBarStackHeader: React.FC<
  PrincipalSideBarStackHeaderProps
> = ({ openDrawer, navigateToFeeds }) => {
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const customerSummary = useAppSelector(getCustomerSummary);
  const selectedCustomerSummary = React.useMemo(() => {
    return customerSummary?.find(
      (x) => x?.workspaceId === selectedPrincipalAccount?.principalWorkspaceId
    );
  }, [customerSummary, selectedPrincipalAccount]);

  return (
    <SafeAreaView
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH16,
        { backgroundColor: colors['lightTheme'].primary },
      ]}
    >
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
            profileUrl={selectedPrincipalAccount.profilePic}
            title={selectedPrincipalAccount.spaceName}
          />
          <View style={[globalStyles.flexColumn]}>
            <View style={[globalStyles.flexRowAlCenter]}>
              <Text
                style={[
                  globalStyles.poppinMedium16,
                  globalStyles.textAlignVerticalBottom,
                  { color: colors['lightTheme'].textTertiary },
                ]}
              >
                {_.startCase(selectedPrincipalAccount?.spaceName)}
              </Text>
              <Icon
                type="feather"
                name="chevron-down"
                color={colors['lightTheme'].textTertiary}
                size={20}
                style={globalStyles.mL8}
              />
            </View>
            {selectedCustomerSummary?.distributerCode && (
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  { color: colors['lightTheme'].white60Opacity },
                ]}
              >
                {selectedCustomerSummary?.distributerCode}
              </Text>
            )}
          </View>
        </CopilotTouchableOpacity>
      </CopilotStep>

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

interface NofiticationBell {
  onPress: () => void;
  selectedPrincipalAccount: SelectedPrincipal;
  copilot?: Copilot;
}

const NofiticationBell: React.FC<NofiticationBell> = ({
  onPress,
  selectedPrincipalAccount,
  copilot,
}) => {
  const [fetch] = useLazyListCartQuery();

  const getCartList = () => {
    if (
      !_.isNull(selectedPrincipalAccount?.inviteId) &&
      !_.isEmpty(selectedPrincipalAccount?.inviteId)
    ) {
      fetch({
        workspaceId: selectedPrincipalAccount?.principalWorkspaceId,
        body: {
          customerId: selectedPrincipalAccount?.inviteId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  };

  React.useEffect(() => {
    getCartList();
  }, [selectedPrincipalAccount]);

  return (
    <TouchableOpacity
      {...copilot}
      onPress={onPress}
      style={[
        globalStyles.p8,
        globalStyles.borderRd20,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <SVGS.Bell />
      <NotificationIcon />
    </TouchableOpacity>
  );
};

interface NotificationIconProps {}

const NotificationIcon: React.FC<NotificationIconProps> = () => {
  const lastRefreshedDateTime = useAppSelector(
    getHomePageLastRefreshedDateTime
  );
  const isRead = moment(lastRefreshedDateTime).diff(moment()) > 0;
  return (
    isRead && (
      <Icon
        name="dot-single"
        type="entypo"
        color="red"
        size={30}
        style={[globalStyles.posAbsolute, styles.absolute]}
      />
    )
  );
};

const styles = StyleSheet.create({
  absolute: {
    top: -10,
    right: -1,
  },
});
