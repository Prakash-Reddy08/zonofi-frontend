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
}

export const OnboardingHeader: React.FC<OnboardingHeaderProps> = ({
  title,
  navigation,
}) => {
  return (
    <Header
      leftContainer={
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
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
          {title && (
            <Text style={styles.title}>{_.startCase(_.camelCase(title))}</Text>
          )}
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
    fontSize: 26,
    color: colors.white.color,
  },
});

export default OnboardingHeader;
