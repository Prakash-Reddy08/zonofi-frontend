import { View } from 'react-native';
import { BuyerToSellerStackNavProps } from '../../navigation';
import {
  Divider,
  Strings,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';

export const ContactsToCustomerScreen: React.FC<
  BuyerToSellerStackNavProps<'ContactsToCustomerScreen'>
> = ({ navigation }) => {
  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <TopHeader
        headerText={Strings.SElECT_CUSTOMER}
        onGoBack={handleGoBack}
        subHeaderText={Strings.CREATE_CAMPAIGN}
        onSearchClick={() => {}}
      />
      <Divider
        style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
      />
    </View>
  );
};
