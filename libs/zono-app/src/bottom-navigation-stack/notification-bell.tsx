import React from 'react';
import {
  SelectedPrincipal,
  useAppSelector,
  useLazyListCartQuery,
  getHomePageLastRefreshedDateTime,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import moment from 'moment';
import Icon from 'react-native-easy-icon';

interface NofiticationBell {
  onPress: () => void;
  selectedPrincipalAccount: SelectedPrincipal;
  copilot?: Copilot;
}

export const NofiticationBell: React.FC<NofiticationBell> = ({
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
