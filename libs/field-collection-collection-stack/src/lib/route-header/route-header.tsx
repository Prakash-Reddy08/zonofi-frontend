import { fontConfig } from '@zonofi/design-system';
import { colors, SearchBar } from '@zonofi/field-collection-design-system';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/helpers';
import { selectCustomerGroup } from '@zonofi/store';
import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface RouteHeaderProps {
  navigation : any; 
}

export const RouteHeader: React.FC<RouteHeaderProps> = ({
  navigation
}) => {
  const dispatch = useDispatch();
  const unselect = () => {
    dispatch(
      selectCustomerGroup({
        customerGroupId: '',
        customerGroupName: '',
      })
    );
    navigation.navigate(FIELD_COLLECTION_ROUTES.BOTTOM_NAVIGATION_STACK, {
      screen: FIELD_COLLECTION_ROUTES.HOME_SCREEN,
    });;
  };
  return (
    <View style={{ backgroundColor: colors.chineseBlack.color }}>
      <SearchBar
        left={
          <View style={styles.container}>
            <Text style={styles.text}>{Strings.SEL_ROUTES}</Text>
            <TouchableOpacity onPress={unselect} style={styles.touchable}>
              <Text style={styles.lightText}>{Strings.UNSELECT_ROUTE}</Text>
            </TouchableOpacity>
          </View>
        }
        placeholder={Strings.SEARCH_ROUTES}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  text: {
    ...fontConfig.default.circularStdBold,
    fontSize: 24,
    color: colors.white.color,
    paddingLeft: wp(2),
  },
  lightText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.mediumAquamarine.color,
  },
  touchable: { paddingBottom: hp(0.4), paddingLeft: wp(1.5) },
  buttonContainer: {
    paddingHorizontal: hp(2),
    paddingVertical: hp(1),
    flexDirection: 'row',
    backgroundColor: colors.charlestonGrey.color,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },
});
