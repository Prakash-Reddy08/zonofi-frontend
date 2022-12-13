import { colors, fontConfig } from '@zonofi/seller-design-system';
import { updateFeedsScreenLastVisitedTime } from '@zonofi/seller-rtk-store';
import { Header } from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
import moment from 'moment';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface NotificationHeaderProps {
  goBack: () => void;
}

export const NotificationHeader: React.FC<NotificationHeaderProps> = ({
  goBack,
}) => {
  const dispatch = useDispatch();

  const updateFeedsVisitedTimeAndGoBack = () => {
    dispatch(updateFeedsScreenLastVisitedTime(moment().valueOf()));
    goBack();
  };
  return (
    <Header
      leftContainer={
        <View style={styles.container}>
          <Icon
            name="chevron-left"
            type="font-awesome"
            size={22}
            color={colors.white.color}
            onPress={updateFeedsVisitedTimeAndGoBack}
            style={{ paddingRight: 10 }}
          />
          <Text style={styles.regularText}>{Strings.ALL_NOTIFICATIONS}</Text>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center' },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 26,
    color: colors.white.color,
  },
});

export default NotificationHeader;
