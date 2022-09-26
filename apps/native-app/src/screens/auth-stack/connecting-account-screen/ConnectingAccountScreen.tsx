import { useNavigation } from '@react-navigation/native';
import {
  LinearBackgroundWrapper,
  LoadingComponent,
  ZonoLogo,
} from '@zonofi/zono-money-design-system';
import { ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { getUserData, updateBuyerWorkSpaceId } from '@zonofi/zono-money-store';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

export const ConnectingAccountScreen: React.FC = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const user = useSelector((state) => getUserData(state));
  const [isVisible, setIsVisible] = React.useState(true);
  const navigateToHomeScreen = () => {
    navigation.navigate(ROUTES.PROFILESTACK, {
      screen: ROUTES.REWARD_SCREEN,
    });
  };

  React.useEffect(() => {
    if (user.workspace) {
      dispatch(updateBuyerWorkSpaceId(user.workspace.id));
      const timer = setTimeout(() => {
        setIsVisible(false);
        navigateToHomeScreen();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [user.workspace]);

  return (
    <LinearBackgroundWrapper>
      <ZonoLogo align="column" />
      <LoadingComponent
        isVisible={isVisible}
        text={Strings.FETCHING_YOUR_ACCOUNT}
      />
    </LinearBackgroundWrapper>
  );
};
