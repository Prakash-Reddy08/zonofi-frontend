import { FlashList } from '@shopify/flash-list/src';
import {
  Principal,
  dispatch,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updatePrincipalDetailsModalOpen,
  updateSelectedPrincipal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import BottomSheet from '@gorhom/bottom-sheet';
import {
  PrincipalDetailsBottomSheetModal,
  PrincipalSelectionCard,
  ZONOAPPROUTES,
  TopHeader,
  colors,
} from '@zonofi/zono-app';
import React from 'react';
import { BackHandler, ScrollView } from 'react-native';
import { ZonoDistributorBottomNavigationStackNavProps } from '../../navigation';
import { DrawerActions } from '@react-navigation/native';

export const ZonoDistributorPrincipalSelectionScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'ZonoDistributorPrincipalSelectionScreen'>
> = ({ navigation, route }) => {
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [currentTeamMember, setCurrentTeamMember] = React.useState<{
    name: string;
    mobile: string;
    profilePic: string;
  }>();

  const updateSelectedTeamMember = (teamMember: {
    name: string;
    mobile: string;
    profilePic: string;
  }) => {
    setCurrentTeamMember(teamMember);
  };

  const onSelectPrincipal = React.useCallback(
    (principal: Principal) => {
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
    },
    [selectedPrincipalAccount]
  );

  const [backdrop, setBackdrop] = React.useState(false);
  const [selectedPrincipal, setSelectedPrincipal] = React.useState();
  const bottomSheetModalRef = React.useRef<BottomSheet>(null);

  const [bottomSheetIndex, setBottomSheetIndex] = React.useState(-1);

  const toggleBottomSheetModal = () => {
    if (bottomSheetIndex === -1) {
      setBackdrop(true);
      bottomSheetModalRef.current.expand();
    } else {
      setBackdrop(false);
      bottomSheetModalRef.current.close();
      dispatch(updatePrincipalDetailsModalOpen(false));
    }
  };

  const hideBottomSheetModal = () => {
    setBackdrop(false);
    bottomSheetModalRef?.current?.close();
    dispatch(updatePrincipalDetailsModalOpen(false));
  };

  React.useEffect(() => {
    const backAction = () => {
      if (bottomSheetIndex !== -1) {
        hideBottomSheetModal();
        return true;
      } else return;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [bottomSheetIndex]);

  return (
    <>
      <TopHeader
        headerText="Buy"
        subHeaderText={`${linkedWorkSpaces?.length ?? 0} Principal Accounts`}
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
      />
      <ScrollView
        style={[
          {
            backgroundColor: colors['lightTheme'].background,
            marginBottom: route?.params?.bottomInsets || 0,
          },
        ]}
      >
        <FlashList
          data={linkedWorkSpaces}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 16,
          }}
          renderItem={({ item, index }) => (
            <>
              {console.log('item---->', item)}
              <PrincipalSelectionCard
                isLastItem={index === 0}
                isFirstItem={index === linkedWorkSpaces?.length - 1}
                item={item}
                onSelectPrincipal={onSelectPrincipal}
                toggleBottomSheetModal={toggleBottomSheetModal}
                setSelectedPrincipal={setSelectedPrincipal}
                updateSelectedTeamMember={updateSelectedTeamMember}
              />
            </>
          )}
          estimatedItemSize={10}
        />
      </ScrollView>
      <PrincipalDetailsBottomSheetModal
        onChange={(index) => {
          setBottomSheetIndex(index);
        }}
        teamMember={currentTeamMember}
        activeIndex={bottomSheetIndex}
        selectedPrincipal={selectedPrincipal}
        ref={bottomSheetModalRef}
        navigation={null}
        backdrop={backdrop}
        onBackDropClick={hideBottomSheetModal}
      />
    </>
  );
};
