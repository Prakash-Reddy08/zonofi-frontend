import React, { useEffect, useMemo } from 'react';
import {
  BottomNavigationStackNavProps,
  globalStyles,
  ScreenWrapper,
  ThreadsScreenTabs,
  Text,
  TouchableEvent,
  InviteUserType,
  Strings,
  ThreadScreenModalRef,
  ThreadsModalGroup,
  ThreadsView,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  useGetHeaderText,
} from '@zonofi/zono-app';
import { DrawerActions } from '@react-navigation/native';
import {
  MobileSiftScreen,
  dispatch,
  getShowRoutesState,
  getWorkspaceId,
  updateWaConfig,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetWhatsappConfigQuery,
  useGetIsUserPermitted,
  clearMobileAppliedFiltersByScreen,
} from '@zonofi/seller-rtk-store';
import { isAndroid } from '@zonofi/common';
import { useFocusEffect } from '@react-navigation/native';

const THREADS_FILTER_SCREEN = (
  isSales: boolean
): Record<ThreadsScreenTabs, MobileSiftScreen | undefined> => ({
  [ThreadsScreenTabs.Conversations]: MobileSiftScreen.CONVERSATIONS,
  [ThreadsScreenTabs.Customers]: isSales
    ? undefined
    : MobileSiftScreen.CUSTOMER_THREADS,
  [ThreadsScreenTabs.Routes]: undefined,
  [ThreadsScreenTabs.Groups]: undefined,
});

export const ThreadsScreen: React.FC<
  BottomNavigationStackNavProps<'ThreadsScreen'>
> = ({ navigation, route }) => {
  const [getWaConfig, getWaConfigResponse] = useLazyGetWhatsappConfigQuery();

  const ref = React.useRef<ThreadScreenModalRef>(null);
  const { subHeaderText } = useGetHeaderText();
  const loggedInUser = useGetLoggedInUserType();
  const isDistributor = loggedInUser === InviteUserType.DISTRIBUTOR;
  const isSales = loggedInUser === InviteUserType.SALES_LOWER;
  const [selectedTab, setSelectedTab] = React.useState(0);
  const isUserAllowedToAddCustomer = useGetIsUserPermitted(['customer_write']);
  const showRoutes = useAppSelector(getShowRoutesState);
  const workspaceId = useAppSelector(getWorkspaceId);

  useEffect(() => {
    getWaConfig({ sellerWorkspaceId: workspaceId });
  }, []);

  useEffect(() => {
    if (getWaConfigResponse.isSuccess && getWaConfigResponse.data) {
      dispatch(updateWaConfig(getWaConfigResponse.data));
    }
  }, [getWaConfigResponse]);

  const showFilter = React.useCallback(() => {
    ref.current?.onShowFilterModal();
  }, []);

  const filterScreen: MobileSiftScreen | undefined = useMemo(() => {
    const tab = Object.values(ThreadsScreenTabs).slice(showRoutes ? 0 : 1)[
      selectedTab
    ];
    const screen = THREADS_FILTER_SCREEN(isSales)?.[tab];
    return screen;
  }, [selectedTab, showRoutes, isSales]);

  const handleSearchModalPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.THREAD_SEARCH_SCREEN,
    });
  };

  const handleOpenAddCustomerModal = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CUSTOMER_STACK, {
      screen: ZONOAPPROUTES.ADD_CUSTOMER_SCREEN,
    });
  };

  const handleActiveCheckinModal = () => {
    ref.current?.onOpenActiveCheckInModal();
  };

  useEffect(() => {
    if (route.params.newCustomer) {
      ref.current?.onCustomerSuccessModal(route.params.newCustomer);
    }
  }, [route.params]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: filterScreen,
          })
        );
      };
    }, [filterScreen])
  );

  return (
    <ScreenWrapper
      containerStyle={[
        { backgroundColor: colors['lightTheme'].background },
        { marginBottom: isAndroid() ? route?.params?.bottomInsets : 0 },
      ]}
    >
      <TopHeader
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        headerText={Strings.THREADS_AND_CONVERSATIONS}
        subHeaderText={subHeaderText}
        extraAction={
          isUserAllowedToAddCustomer && (
            <TouchableEvent
              style={[
                globalStyles.pH12,
                globalStyles.pV6,
                globalStyles.borderRd50,
                globalStyles.borderWidth1,
                { borderColor: colors['lightTheme'].black },
              ]}
              onPress={handleOpenAddCustomerModal}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {`+ ${Strings.ADD}`}
              </Text>
            </TouchableEvent>
          )
        }
        truncateText={false}
      />
      <ThreadsView
        filterScreen={filterScreen}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        onActiveCheckIn={handleActiveCheckinModal}
        onMorePress={(val) => ref.current?.onChangeStatusModal(val)}
        onAssignMemberPress={(val) => ref.current?.onAssignMembersModal(val)}
        onFilterPress={() => ref.current?.onConversationFilterPress()}
        openAppliedFilters={(val) => ref.current?.openAppliedFilter(val)}
      />
      <ThreadsModalGroup ref={ref} filterScreen={filterScreen} />
    </ScreenWrapper>
  );
};
