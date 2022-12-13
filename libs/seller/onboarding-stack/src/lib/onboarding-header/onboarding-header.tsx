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
export interface OnboardingHeaderProps {
  title: string;
  navigation: any;
  subHeader?: string;
  isKyc?: boolean;
  allowBack?: boolean;
}

export const OnboardingHeader: React.FC<OnboardingHeaderProps> = ({
  title,
  navigation,
  subHeader,
  isKyc = false,
  allowBack = true,
}) => {
  const hasPrincipal = !_.isEmpty(useAppSelector(getWorkspace).principal);
  const goBack = () => {
    if (isKyc && hasPrincipal) {
      navigation.navigate(SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK, {
        screen: SELLER_NATIVE_APP_ROUTES.HOMESTACK,
      });
    } else {
      navigation.goBack();
    }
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
          {allowBack && (
            <TouchableOpacity style={styles.button} onPress={goBack}>
              <Icon
                name="chevron-left"
                type="entypo"
                color={colors.white.color}
                size={25}
              />
            </TouchableOpacity>
          )}
          <View style={!allowBack && { paddingLeft: widthPercentageToDP(2) }}>
            {title && (
              <Text style={[styles.title, { fontSize: isKyc ? 20 : 26 }]}>
                {title}
              </Text>
            )}
            {subHeader && (
              <Text style={styles.subheader}>
                {_.startCase(_.camelCase(subHeader))}
              </Text>
            )}
          </View>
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
  },
  subheader: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.manatee.color,
  },
});

export default OnboardingHeader;
