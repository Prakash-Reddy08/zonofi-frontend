import { useNavigate } from 'react-router-dom';
import { SELLER_WEBAPP_ROUTES, ViewSelectedShare } from '@zonofi/seller-hub';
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
            if (
              new URL(document.referrer).hostname === window.location.hostname
            ) {
              navigate(SELLER_WEBAPP_ROUTES.CONVERSATION_LIST);
            } else {
              navigate(-1);
            }
          },
        },
      }}
      disableScroll
    >
      <ViewSelectedShare />
    </ScreenWrapper>
  );
};
