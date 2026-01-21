import { useCustomNavigate, ViewSelectedShare } from '@zonofi/seller-hub';
import { dispatch, updateSelectedProducts } from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../../layout';

export const ViewSelectedProductsScreen = () => {
  const { onBack } = useCustomNavigate();

  return (
    <ScreenWrapper
      headerProps={{
        title: 'View Selected',
        leftIcon: {
          onPress: () => {
            dispatch(updateSelectedProducts([]));
            onBack();
          },
        },
      }}
      disableScroll
    >
      <ViewSelectedShare />
    </ScreenWrapper>
  );
};
