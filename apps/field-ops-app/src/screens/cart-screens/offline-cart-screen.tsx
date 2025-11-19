import {
  NetworkStatus,
  OfflineCartScreenContent,
  TouchableOpacity,
  useNetworkContext,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../layout';
import { useParams } from 'react-router-dom';

export const OfflineCartScreen: React.FC = () => {
  const { networkStatus } = useNetworkContext();

  const { customerId } = useParams();

  console.log('customerId: ', customerId);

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
