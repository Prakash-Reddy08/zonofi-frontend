import { View } from 'react-native';
import { BuyerToSellerStackNavProps } from '../../navigation';
import {
  Divider,
  Strings,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetProductsByBuyerQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';

export const SelectProductScreen: React.FC<
  BuyerToSellerStackNavProps<'SelectProductScreen'>
> = ({ navigation }) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const userId = useAppSelector(getUserData)?.id;
  const [getProductsByBuyerApi, getProductsByBuyerApiResponse] =
    useLazyGetProductsByBuyerQuery();

  useEffect(() => {
    getProductsByBuyerApi({
      sellerWorkspaceId: workspaceId,
      customerId: String(userId),
      pageNo: 1,
      pageSize: 20,
    });
  }, []);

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
        headerText={Strings.SELECT_PRODUCTS}
        onGoBack={handleGoBack}
        subHeaderText={`${Strings.CAMPAIGN} / ${Strings.CREATE_CAMPAIGN}`}
      />
      <Divider
        style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
      />
    </View>
  );
};
