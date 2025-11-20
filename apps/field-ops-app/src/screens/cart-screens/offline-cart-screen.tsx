import {
  NetworkStatus,
  OfflineCartScreenContent,
  TouchableOpacity,
  useNetworkContext,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../layout';
import { useNavigate, useParams } from 'react-router-dom';

export const OfflineCartScreen: React.FC = () => {
  const navigate = useNavigate();
  const { customerId } = useParams();

  const { networkStatus } = useNetworkContext();

  const onAddComponentPress = () => {
    navigate(`/products/${customerId}`);
  };

  const RightAddComponent = () => (
    <TouchableOpacity
      className="header-right-container"
      onPress={onAddComponentPress}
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
