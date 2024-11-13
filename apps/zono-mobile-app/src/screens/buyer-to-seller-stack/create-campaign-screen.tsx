import { View } from 'react-native';
import {
  Divider,
  Strings,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { BuyerToSellerStackNavProps } from '../../navigation';

export const CreateCampaignScreen: React.FC<
  BuyerToSellerStackNavProps<'CreateCampaignScreen'>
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
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={Strings.CAMPAIGN}
        onGoBack={handleGoBack}
        subHeaderText={Strings.CREATE_CAMPAIGN}
      />
      <Divider
        style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
      />
    </View>
  );
};
