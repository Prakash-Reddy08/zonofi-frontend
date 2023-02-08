import { SettingsStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/shared';
import { LoginOnbehalfCard } from '@zonofi/seller-settings-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const LoginOnBehalfScreen: React.FC<
  SettingsStackNavProps<'LoginOnBehalfScreen'>
> = ({ navigation }) => {
  const navigate = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.HOMESTACK,
    });
  };
  return (
    <GradientView style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.regularText}>{Strings.LETS_GET_STARTED}</Text>
        <LoginOnbehalfCard navigation={navigate} />
      </View>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: { height: hp(100), justifyContent: 'space-between' },
  textContainer: { alignItems: 'center', paddingTop: hp(5) },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 16,
    lineHeight: 24,
    color: colors.white.color,
  },
});
