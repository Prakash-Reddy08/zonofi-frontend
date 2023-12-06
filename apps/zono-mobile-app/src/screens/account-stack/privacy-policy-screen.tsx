import { RenderHtmlView, privacyPolicyHtmlDoc } from '@zonofi/zono-app';
import { AccountStackNavProps } from '../../navigation';

export const PrivacyPolicyScreen: React.FC<
  AccountStackNavProps<'PrivacyPolicyScreen'>
> = () => {
  const source = {
    html: privacyPolicyHtmlDoc,
  };

  return <RenderHtmlView source={source} />;
};
