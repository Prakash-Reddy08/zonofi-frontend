import React from 'react';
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
} from '@zonofi/zono-app';

export const RouteCustomersScreen: React.FC<
  ThreadsStackNavProps<'RouteCustomersScreen'>
> = ({ route, navigation }) => {
  const { name } = route.params;
  const ref = React.useRef<ThreadScreenModalRef>(null);

  const handleActiveCheckinModal = () => {
    ref.current?.onOpenActiveCheckInModal();
  };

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
      />
      <RouteCustomersList onActiveCheckIn={handleActiveCheckinModal} />
      <ThreadsModalGroup ref={ref} />
    </ScreenWrapper>
  );
};
