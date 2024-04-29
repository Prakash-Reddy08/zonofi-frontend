import React from 'react';
import { SafeAreaView, View } from 'react-native';
import {
  ActionsHeader,
  InputField,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { AccountStackNavProps } from '../../navigation';
import {
  getSelectedPrincipal,
  useAppSelector,
  useLazyGetUserV2Query,
} from '@zonofi/seller-rtk-store';

export const PersonalDetailsScreen: React.FC<
  AccountStackNavProps<'PersonalDetailsScreen'>
> = ({ navigation }) => {
  const [fetchUser, userDetails] = useLazyGetUserV2Query();
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);

  React.useEffect(() => {
    fetchUser({
      includeCFA: true,
      sellerWorkspaceId: selectedPrincipal.principalWorkspaceId,
    });
  }, []);

  const inputOptions = [
    { label: Strings.FULL_NAME, value: userDetails.data?.firstName ?? '' },
    {
      label: Strings.MOBILE_NUM,
      value: userDetails.data?.inviteDetails?.phone
        ? `+${userDetails.data?.inviteDetails?.phone.slice(1)}`
        : '',
    },
    { label: Strings.EMAIL_ID, value: userDetails?.data?.email ?? '' },
  ];
  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].grey97Opacity },
      ]}
    >
      <ActionsHeader
        title={Strings.PERSONAL_DETAILS}
        goBack={() => navigation.goBack()}
      />
      <View
        style={[
          globalStyles.mH16,
          globalStyles.mT8,
          globalStyles.borderRd8,
          globalStyles.shadowLight,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {inputOptions.map((option, index) => (
          <InputField key={index} label={option.label} value={option.value} />
        ))}
      </View>
    </SafeAreaView>
  );
};
