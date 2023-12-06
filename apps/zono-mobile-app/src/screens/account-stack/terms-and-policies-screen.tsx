import {
  RenderHtmlView,
  Strings,
  privacyPolicyHtmlDoc,
  termsAndConditionsHtmlDoc,
} from '@zonofi/zono-app';
import { AccountStackNavProps } from '../../navigation';
import React from 'react';

export const TermsAndPoliciesScreen: React.FC<
  AccountStackNavProps<'TermsAndPoliciesScreen'>
> = ({ route }) => {
  console.log('route ', route);

  const source = React.useMemo(
    () => ({
      html:
        route.params?.variant === Strings.T_AND_C
          ? termsAndConditionsHtmlDoc
          : privacyPolicyHtmlDoc,
    }),
    [route.params]
  );

  return <RenderHtmlView source={source} />;
};
