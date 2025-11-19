import {
  FIELD_OPS_ROUTES,
  NetworkStatus,
  OfflineCartScreenContent,
  TouchableOpacity,
  useNetworkContext,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../layout';
import { useNavigate, useParams } from 'react-router-dom';
import { useOfflineCartScreen } from './use-offline-cart-screen';

export const OfflineCartScreen: React.FC = () => {
  const { networkStatus } = useNetworkContext();

  const navigate = useNavigate();
  const { customerId } = useParams();

  const { onCheckoutClick, onSyncClick } = useOfflineCartScreen();

  // const onAddComponentPress = () => {
  //   navigate(`${FIELD_OPS_ROUTES.ADD_PRODUCT}/${orderId}`);
  // };

  const RightAddComponent = () => (
    <TouchableOpacity
      className="header-right-container"
      // onPress={onAddComponentPress}
    >
      <span className="header-right-container-text font-semibold">
        {'+ Add'}
      </span>
    </TouchableOpacity>
  );

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Cart',
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
          { icon: <RightAddComponent />, allowCustomStyle: true },
        ],
      }}
      disableScroll
    >
      <OfflineCartScreenContent key={`${networkStatus}`} />
    </ScreenWrapper>
  );
};
