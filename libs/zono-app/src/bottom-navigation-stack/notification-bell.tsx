import {
  EntityType,
  SelectedPrincipal,
  getHomePageLastRefreshedDateTime,
  useAppSelector,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import { AppName, Copilot } from '../types';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import { useEventsPagination } from '../helpers';
import UltimateConfig from 'react-native-ultimate-config';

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
        globalStyles.shadowGrey90Effect,
        {
          backgroundColor: colors['lightTheme'].secondary,
          borderWidth: 0.5,
          borderColor: colors['lightTheme'].davysGrey50Opacity,
        },
      ]}
    >
      <SVGS.Bell
        fill={colors['lightTheme'].primary}
        stroke={
          UltimateConfig.APP === AppName.PHARMCONNECT
            ? colors['lightTheme'].primary
            : colors['lightTheme'].black
        }
      />
      <NotificationIcon />
    </TouchableOpacity>
  );
};

interface NotificationIconProps {}

const NotificationIcon: React.FC<NotificationIconProps> = () => {
  const lastRefreshedDateTime = useAppSelector(
    getHomePageLastRefreshedDateTime
  );
  const { notifications } = useEventsPagination([
    EntityType.Order,
    EntityType.Claim,
  ]);

  const isRead = notifications?.some((i) => i?.isRead?.toString() === 'false');
  return (
    isRead && (
      <Icon
        name="dot-single"
        type="entypo"
        color="red"
        size={40}
        style={[globalStyles.posAbsolute, styles.absolute]}
      />
    )
  );
};

const styles = StyleSheet.create({
  absolute: {
    top: -14,
    right: 2,
  },
});
