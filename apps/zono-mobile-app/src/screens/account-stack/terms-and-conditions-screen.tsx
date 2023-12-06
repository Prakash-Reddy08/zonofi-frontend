import { RenderHtmlView, termsAndConditionsHtmlDoc } from '@zonofi/zono-app';
import { AccountStackNavProps } from '../../navigation';

export const TermsAndConditionsScreen: React.FC<
  AccountStackNavProps<'TermsAndConditionsScreen'>
> = () => {
  const source = {
    html: termsAndConditionsHtmlDoc,
  };

  return <RenderHtmlView source={source} />;
};
