import React from 'react';
import { Button, GradientView } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import { StyleSheet } from 'react-native';
import { colors, fontConfig, LoadingSpinner, Strings } from '@zonofi/shared';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { PrincipalInviteInfo } from '@zonofi/seller-onboarding-stack';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  getUserData,
  useLazyGetWorkspaceQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { ZonoLogo } from '@zonofi/zono-money-design-system';
import _ from 'lodash';

export const PrincipalInviteScreen: React.FC<
  OnboardingStackNavProps<'PrincipalInviteScreen'>
> = ({ navigation, route }) => {
  const userName = useAppSelector(getUserData)?.firstName;
  const navigateToNextScreen = () => {
    if (!_.isEmpty(userName)) {
      //@ts-ignore
      navigation.navigate(SELLER_NATIVE_APP_ROUTES.FIRM_CREATION_SCREEN);
    } else {
      //@ts-ignore
      navigation.navigate(SELLER_NATIVE_APP_ROUTES.USER_CREATION_SCREEN);
    }
  };
  const [fetch, response] = useLazyGetWorkspaceQuery();

  React.useEffect(() => {
    fetch();
  }, []);

  return (
    <GradientView style={{ flex: 1, justifyContent: 'space-between' }}>
      {response?.isFetching ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <>
          <ZonoLogo align={'latest-title'} />
          <PrincipalInviteInfo />
          <Button
            variant={'gradient'}
            text={Strings.ACCEPT_THE_INVITE}
            outerStyle={styles.margin}
            onPress={navigateToNextScreen}
          />
        </>
      )}
    </GradientView>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
    textAlign: 'center',
  },
  margin: {
    marginHorizontal: wp(5),
  },
  logo: {
    marginVertical: hp(6),
  },
  buttonStyle: {
    paddingVertical: 18,
    borderRadius: 10,
    backgroundColor: colors.black.color,
  },
});
