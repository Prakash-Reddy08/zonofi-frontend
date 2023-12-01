import {
  ACTUAL_WIDTH,
  globalStyles,
  privacyPolicyHtmlDoc,
} from '@zonofi/zono-app';
import { AccountStackNavProps } from '../../navigation';
import RenderHtml from 'react-native-render-html';
import { ScrollView } from 'react-native';
export const PrivacyPolicyScreen: React.FC<
  AccountStackNavProps<'PrivacyPolicyScreen'>
> = () => {
  const source = {
    html: privacyPolicyHtmlDoc,
  };

  return (
    <ScrollView style={[globalStyles.m16]}>
      <RenderHtml contentWidth={ACTUAL_WIDTH} source={source} />
    </ScrollView>
  );
};
