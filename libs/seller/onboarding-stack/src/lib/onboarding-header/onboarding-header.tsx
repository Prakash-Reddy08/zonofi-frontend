import {
  colors,
  Header,
  widthPercentageToDPBoundsViewPort as wvp,
  heightPercentageToDPBoundsViewPort as hvp,
  fontConfig,
} from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';
import { TouchableOpacity, View, StyleSheet, Text } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface OnboardingHeaderProps {
  title: string;
  navigation: any;
  subHeader?: string;
  isKyc?: boolean;
}

export const OnboardingHeader: React.FC<OnboardingHeaderProps> = ({
  title,
  navigation,
  subHeader,
  isKyc = false,
}) => {
  return (
    <Header
      leftContainer={
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.goBack()}
          >
            <Icon
              name="chevron-left"
              type="entypo"
              color={colors.white.color}
              size={25}
            />
          </TouchableOpacity>
          <View>
            {title && (
              <Text style={[styles.title, { fontSize: isKyc ? 20 : 26 }]}>
                {_.startCase(_.camelCase(title))}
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
