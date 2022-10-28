import { SettingsStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import { LogoutCard, ProfileInfoCard } from '@zonofi/seller-settings-stack';

export const LogoutScreen: React.FC<
  SettingsStackNavProps<'LogoutScreen'>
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
    ...fontConfig.default.medium,
    fontSize: 18,
    lineHeight: 24,
    color: colors.uclaBlue.color,
  },
});
