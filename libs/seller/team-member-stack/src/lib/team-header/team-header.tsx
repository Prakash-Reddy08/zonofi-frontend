import { getWorkspace } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  colors,
  Header,
  widthPercentageToDPBoundsViewPort as wvp,
  heightPercentageToDPBoundsViewPort as hvp,
  fontConfig,
} from '@zonofi/shared';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React from 'react';
import { TouchableOpacity, View, StyleSheet, Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { widthPercentageToDP } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface TeamHeaderProps {
  title: string;
  navigation: any;
}

export const TeamHeader: React.FC<TeamHeaderProps> = ({
  title,
  navigation,
}) => {
  const goBack = () => {
    navigation.goBack();
  };

  return (
    <Header
      leftContainer={
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <TouchableOpacity style={styles.button} onPress={goBack}>
            <Icon
              name="chevron-left"
              type="entypo"
              color={colors.white.color}
              size={25}
            />
          </TouchableOpacity>
          {title && <Text style={styles.title}>{title}</Text>}
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center' },
  button: { paddingRight: hvp(5) },
  title: {
    ...fontConfig.default.regular,
    color: colors.white.color,
    fontSize: 26,
  },
  subheader: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.manatee.color,
  },
});

export default TeamHeader;
