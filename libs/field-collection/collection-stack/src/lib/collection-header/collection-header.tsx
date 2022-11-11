import {
  fontConfig,
  colors as DColors,
} from '@zonofi/zono-money-design-system';
import { colors, SearchBar } from '@zonofi/field-collection-design-system';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import {
  getSelectedCustomerGroup,
  useAppSelector,
} from '@zonofi/zono-money-store';
import _ from 'lodash';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface CollectionHeaderProps {
  navigation: any;
}

export const CollectionHeader: React.FC<CollectionHeaderProps> = ({
  navigation,
}) => {
  const customerGroup = useAppSelector(getSelectedCustomerGroup);
  const onBackButtonPress = () => {
    navigation.navigate(FIELD_COLLECTION_ROUTES.BOTTOM_NAVIGATION_STACK, {
      screen: FIELD_COLLECTION_ROUTES.HOME_SCREEN,
    });
  };

  const onChangePress = () => {
    navigation.navigate(FIELD_COLLECTION_ROUTES.COLLECTIONSTACK, {
      screen: FIELD_COLLECTION_ROUTES.ROUTES_SCREEN,
    });
  };

  return (
    <SearchBar
      placeholder={Strings.SEARCH_CUSTOMERS}
      left={
        <View style={styles.left}>
          <TouchableOpacity
            style={styles.buttonStyle}
            onPress={onBackButtonPress}
          >
            <Icon
              name="chevron-left"
              type="entypo"
              color={colors.white.color}
              size={25}
            />
          </TouchableOpacity>
          <View>
            <Text ellipsizeMode="tail" numberOfLines={1} style={styles.header}>
              {Strings.COLLECT}
            </Text>

            <View style={styles.flexRow}>
              <Text style={styles.subHeader}>
                {_.startCase(_.camelCase(customerGroup.customerGroupName))}
              </Text>

              <TouchableOpacity
                onPress={onChangePress}
                style={styles.changeContainer}
              >
                <Text style={styles.changes}>
                  {!_.isEmpty(customerGroup?.customerGroupId)
                    ? Strings.CHANGE
                    : Strings.SELECT_ROUTE}
                </Text>
                <Icon
                  name={'arrow-circle-right'}
                  type={'font-awesome5'}
                  color={colors.mediumAquamarine.color}
                  size={12}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.chineseBlack.color,
    height: hp(10),
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: wp(3),
    paddingBottom: hp(1),
  },
  flexRow: { flexDirection: 'row' },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  header: {
    ...fontConfig.default.circularStdBold,
    fontSize: 24,
    color: colors.white.color,
    width: wp(60),
  },
  subHeader: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 12,
    color: colors.white.color,
  },
  changeContainer: { flexDirection: 'row', marginLeft: wp(1) },
  changes: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 12,
    color: colors.mediumAquamarine.color,
  },
  iconContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: colors.charlestonGrey.color,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },
  buttonStyle: {
    backgroundColor: DColors.zonoBlack.color,
    borderColor: DColors.backButtonBorder.color,
    borderStyle: 'solid',
    borderWidth: 0.5,
    height: 30,
    width: 30,
    borderRadius: 30 / 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(2),
  },
});
