import { ChannelByFolder } from '@zonofi/seller-rtk-store';
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { SVGS } from '../../assets';
import { colors, globalStyles } from '../../styles';
import { ZONOAPPROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { Text } from '../../common';
import { Strings } from '../../locales';

interface RouteItemProps {
  data: ChannelByFolder;
}

export const RouteItem: React.FC<RouteItemProps> = ({ data }) => {
  const navigation = useNavigation();

  const onPress = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.ROUTE_CUSTOMERS_SCREEN,
      params: {
        id: data?.channelId,
      },
    });
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.p16,
        globalStyles.gap16,
      ]}
    >
      <View style={[styles.locationCircle]}>
        <SVGS.LocationBlack />
      </View>
      <View style={{ flex: 1 }}>
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {data?.channelName}
        </Text>
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}>
          <SVGS.CustomerGroup />
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {`${data?.customers} ${
              Number(data?.customers) > 1 ? Strings.CUSTOMERS : Strings.CUSTOMER
            }`}
          </Text>
        </View>
      </View>
      <SVGS.ArrowForwardBlack />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  locationCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors['lightTheme'].babyBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
