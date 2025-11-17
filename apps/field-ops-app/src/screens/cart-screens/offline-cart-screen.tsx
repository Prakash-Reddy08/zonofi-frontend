import {
  FIELD_OPS_ROUTES,
  NetworkStatus,
  OfflineCartScreenContent,
  TouchableOpacity,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../layout';
import { useNavigate, useParams } from 'react-router-dom';

export const OfflineCartScreen: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();

  const onAddComponentPress = () => {
    navigate(`${FIELD_OPS_ROUTES.ADD_PRODUCT}/${orderId}`);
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
      <OfflineCartScreenContent />
    </ScreenWrapper>
  );
};
