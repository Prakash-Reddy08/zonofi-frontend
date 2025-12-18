import { useNavigate } from 'react-router-dom';
import { ViewSelectedShare } from '@zonofi/seller-hub';
import { dispatch, updateSelectedProducts } from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../../layout';

export const ViewSelectedProductsScreen = () => {
  const navigate = useNavigate();

  return (
    <ScreenWrapper
      headerProps={{
        title: 'View Selected',
        leftIcon: {
          onPress: () => {
            dispatch(updateSelectedProducts([]));
            navigate(-1);
          },
        },
      }}
      disableScroll
    >
      <ViewSelectedShare />
    </ScreenWrapper>
  );
};
