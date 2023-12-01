import {
  ACTUAL_WIDTH,
  globalStyles,
  termsAndConditionsHtmlDoc,
} from '@zonofi/zono-app';
import { AccountStackNavProps } from '../../navigation';
import RenderHtml from 'react-native-render-html';
import { ScrollView } from 'react-native';
export const TermsAndConditionsScreen: React.FC<
  AccountStackNavProps<'TermsAndConditionsScreen'>
> = () => {
  const source = {
    html: termsAndConditionsHtmlDoc,
  };

  return (
    <ScrollView style={[globalStyles.m16]}>
      <RenderHtml contentWidth={ACTUAL_WIDTH} source={source} />
    </ScrollView>
  );
};
