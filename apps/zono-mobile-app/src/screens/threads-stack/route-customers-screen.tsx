import React, { useEffect } from 'react';
import {
  globalStyles,
  Strings,
  ThreadsStackNavProps,
  TopHeader,
  ScreenWrapper,
  RouteCustomersList,
  ThreadsModalGroup,
  ThreadScreenModalRef,
  colors,
  useGetIsUserPermitted,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';

export const RouteCustomersScreen: React.FC<
  ThreadsStackNavProps<'RouteCustomersScreen'>
> = ({ route, navigation }) => {
  const { name, newCustomer, id } = route.params;
  const ref = React.useRef<ThreadScreenModalRef>(null);
  const isUserAllowedToAddCustomer = useGetIsUserPermitted(['customer_write']);

  const handleAddCustomer = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CUSTOMER_STACK, {
      screen: ZONOAPPROUTES.ADD_CUSTOMER_SCREEN,
      params: { route: { id, name } },
    });
  };

  const handleActiveCheckinModal = () => {
    ref.current?.onOpenActiveCheckInModal();
  };

  useEffect(() => {
    if (newCustomer) {
      ref.current?.onCustomerSuccessModal({
        ...newCustomer,
        routeName: name,
      });
    }
  }, [newCustomer]);

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={`${name} ${Strings.ROUTE}`}
        onGoBack={() => navigation.goBack()}
        showBorderBottom={true}
        onPlusIconPress={isUserAllowedToAddCustomer && handleAddCustomer}
      />
      <RouteCustomersList onActiveCheckIn={handleActiveCheckinModal} />
      <ThreadsModalGroup ref={ref} />
    </ScreenWrapper>
  );
};
