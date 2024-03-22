import { FlashList } from '@shopify/flash-list/src';
import {
  Principal,
  dispatch,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateSelectedPrincipal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  PrincipalSelectionCard,
  ZONOAPPROUTES,
  ZonoDistributorHomeScreenHeader,
} from '@zonofi/zono-app';
import React from 'react';
import { ScrollView } from 'react-native';
import { ZonoDistributorBottomNavigationStackNavProps } from '../../navigation';
import { DrawerActions } from '@react-navigation/native';

export const ZonoDistributorPrincipalSelectionScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'ZonoDistributorPrincipalSelectionScreen'>
> = ({ navigation, route }) => {
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);

  const onSelectPrincipal = (principal: Principal) => {
    if (principal.id !== selectedPrincipalAccount?.id) {
      dispatch(
        updateSelectedPrincipal({
          customerName: principal?.spaceName,
          id: principal?.id,
          inviteId: principal?.inviteId,
          principalWorkspaceId: principal?.principalWorkspaceId,
          spaceName: principal?.spaceName,
          workspaceId: principal?.clientWorkspaceId,
          profilePic: principal?.profilePic,
          customerCode: principal?.customerCode,
        })
      );
    }
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.HOME_SCREEN,
    });
  };

  return (
    <ScrollView
      style={[
        {
          backgroundColor: '#F1F2F4',
          marginBottom: route?.params?.bottomInsets || 0,
        },
      ]}
    >
      <ZonoDistributorHomeScreenHeader
        headerText="Buy"
        subHeaderText={`${linkedWorkSpaces.length ?? 0} Principal Accounts`}
        onOpenMenuDrawer={() => {
            navigation?.dispatch(DrawerActions?.toggleDrawer())
        }}
      />
      <FlashList
        data={linkedWorkSpaces}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <PrincipalSelectionCard
            isLastItem={index === 0}
            isFirstItem={index === linkedWorkSpaces.length - 1}
            item={item}
            onSelectPrincipal={onSelectPrincipal}
          />
        )}
        estimatedItemSize={100}
      />
    </ScrollView>
  );
};
