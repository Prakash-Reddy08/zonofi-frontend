import React from 'react';
import { BottomNavigationStackNavProps } from '../../../navigation';
import { colors, GradientView } from '@zonofi/field-collection-design-system';
import {
  LogoutCard,
  ProfileInfoCard,
} from '@zonofi/field-collection-settings-stack';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import { fontConfig } from '@zonofi/zono-money-design-system';
import { Strings } from '@zonofi/zono-money-helpers';

export const SettingsScreen: React.FC<
  BottomNavigationStackNavProps<'SettingsScreen'>
> = () => {
  return (
    <GradientView style={styles.container}>
      <View>
        <ProfileInfoCard />
        <LogoutCard />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.regularText}>{`${Strings.APP_VERSION} 2.5.8`}</Text>
      </View>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: { height: hp(100), justifyContent: 'space-between' },
  textContainer: { alignItems: 'center', paddingVertical: hp(1) },
  regularText: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 18,
    lineHeight: 24,
    color: colors.uclaBlue.color,
  },
});
