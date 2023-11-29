import React from 'react';
import { SafeAreaView, View } from 'react-native';
import {
  ActionsHeader,
  InputField,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { QuickLinksStackNavProps } from '../../navigation';
import {
  getSelectedPrincipal,
  useAppSelector,
  useLazyGetUserV2Query,
} from '@zonofi/seller-rtk-store';

export const PersonalDetailsScreen: React.FC<
  QuickLinksStackNavProps<'PersonalDetailsScreen'>
> = ({ navigation }) => {
  const [fetchUser, userDetails] = useLazyGetUserV2Query();
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);

  React.useEffect(() => {
    fetchUser({
      includeCFA: true,
      sellerWorkspaceId: selectedPrincipal.principalWorkspaceId,
    });
  }, []);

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
      <View style={[{ backgroundColor: colors['lightTheme'].white }]}>
        <InputField
          label={Strings.FULL_NAME}
          value={userDetails.data?.firstName ?? ''}
        />
        <InputField
          label={Strings.MOBILE_NUM}
          value={
            userDetails.data?.inviteDetails?.phone
              ? `+${userDetails.data?.inviteDetails?.phone.slice(1)}`
              : ''
          }
        />
        <InputField
          label={Strings.EMAIL_ID}
          value={userDetails?.data?.email ?? ''}
        />
      </View>
    </SafeAreaView>
  );
};
