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
  store,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import moment from 'moment';

interface PrincipalSideBarStackHeaderProps {
  openDrawer: () => void;
  navigateToFeeds: () => void;
}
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
      <TouchableOpacity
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
      </TouchableOpacity>
      <NofiticationBell
        onPress={navigateToFeeds}
        selectedPrincipalAccount={selectedPrincipalAccount}
      />
    </SafeAreaView>
  );
};

interface NofiticationBell {
  onPress: () => void;
  selectedPrincipalAccount: SelectedPrincipal;
}

const NofiticationBell: React.FC<NofiticationBell> = ({
  onPress,
  selectedPrincipalAccount,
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
