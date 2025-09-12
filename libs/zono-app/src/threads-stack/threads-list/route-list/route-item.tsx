import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { SVGS } from '../../../assets';
import { colors, globalStyles } from '../../../styles';
import { ZONOAPPROUTES } from '../../../constants';
import { useNavigation } from '@react-navigation/native';
import { Text } from '../../../common';

interface RouteItemProps {
  routeName: string;
  id: string;
  scheduleId: string;
}

export const RouteItem: React.FC<RouteItemProps> = ({
  id,
  routeName,
  scheduleId,
}) => {
  const navigation = useNavigation();

  const onPress = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.ROUTE_CUSTOMERS_SCREEN,
      params: { id, name: routeName, scheduleId },
    });
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.p16,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View
        style={[
          globalStyles.gap16,
          globalStyles.flex1,
          globalStyles.flexRowAlCenter,
        ]}
      >
        <View style={[styles.locationCircle]}>
          <SVGS.LocationBlack
            // @ts-ignore
            fill={colors['lightTheme'].black}
          />
        </View>
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {routeName}
        </Text>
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
