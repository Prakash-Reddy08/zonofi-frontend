import {
  ConfigModule,
  Principal,
  PrincipalInvite,
  dispatch,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getWorkspace,
  updatePrincipalDetailsModalOpen,
  updateSelectedPrincipal,
  useAcceptPrincipalInviteMutation,
  useAppSelector,
  useLazyGetConfigDetailsQuery,
  useLazyGetPrincipalInviteQuery,
  useLazyGetWorkspaceQuery,
} from '@zonofi/seller-rtk-store';
import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  PrincipalDetailsBottomSheetModal,
  PrincipalSelectionCard,
  ZONOAPPROUTES,
  TopHeader,
  colors,
  globalStyles,
  PrincipleInviteModal,
  SectionList,
  Strings,
  PrincipalInviteCard,
  Text,
  ScreenWrapper,
} from '@zonofi/zono-app';
import React, { useCallback, useEffect } from 'react';
import { BackHandler, ScrollView } from 'react-native';
import { BottomNavigationStackNavProps } from '@zonofi/zono-app';
import { DrawerActions } from '@react-navigation/native';

export const PrincipalSelectionScreen: React.FC<
  BottomNavigationStackNavProps<'PrincipalSelectionScreen'>
> = ({ navigation, route }) => {
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const [currentTeamMember, setCurrentTeamMember] = React.useState<{
    name: string;
    mobile: string;
    profilePic: string;
  }>();
  const [customerDetails, setCustomerDetails] =
    React.useState<PrincipalInvite>(null);

  const updateSelectedTeamMember = (teamMember: {
    name: string;
    mobile: string;
    profilePic: string;
  }) => {
    setCurrentTeamMember(teamMember);
  };

  const [backdrop, setBackdrop] = React.useState(false);
  const [selectedPrincipal, setSelectedPrincipal] = React.useState<Principal>();
  const bottomSheetModalRef = React.useRef<BottomSheet>(null);
  const [bottomSheetIndex, setBottomSheetIndex] = React.useState(-1);

  const principleInviteRef = React.useRef<BottomSheetModal>(null);
  const [inputText, setInputText] = React.useState('');
  const [acceptPrincipalInvite, acceptPrincipalInviteResponse] =
    useAcceptPrincipalInviteMutation();
  const workspace = useAppSelector(getWorkspace);
  const [fetchPrincipalInvite, fetchPrincipalInviteResponse] =
    useLazyGetPrincipalInviteQuery();
  const [fetchWorkspaces] = useLazyGetWorkspaceQuery();
  const [fetchConfigDetails] = useLazyGetConfigDetailsQuery();
  const [data, setData] = React.useState([]);
  const [companyName, setCompanyName] = React.useState<string>('');

  const onSelectPrincipal = React.useCallback(
    (principal: Principal) => {
      if (
        principal?.principalWorkspaceId !==
        selectedPrincipalAccount?.principalWorkspaceId
      ) {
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
        fetchConfigDetails({
          workspaceId: principal?.principalWorkspaceId,
          module: ConfigModule.CATALOGUE,
          rollback: false,
        });
      }
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
        screen: ZONOAPPROUTES.PRINCIPAL_HOME_SCREEN,
      });
    },
    [selectedPrincipalAccount]
  );

  const toggleBottomSheetModal = () => {
    setCompanyName('');
    if (bottomSheetIndex === -1) {
      setBackdrop(true);
      bottomSheetModalRef?.current?.expand();
    } else {
      setBackdrop(false);
      bottomSheetModalRef?.current?.close();
      dispatch(updatePrincipalDetailsModalOpen(false));
    }
  };

  const onViewDetailsPress = (item: any) => {
    const teamMember = {
      name: item?.inviteeUser?.firstName,
      mobile: `+91 ${item?.inviteeUser?.mobile?.substring(3)}`,
      profilePic: item?.inviteeUser?.profilePic,
    };
    if (bottomSheetIndex === -1) {
      setBackdrop(true);
      bottomSheetModalRef?.current?.expand();
      dispatch(updatePrincipalDetailsModalOpen(true));
      setCurrentTeamMember(teamMember);
      setCompanyName(item?.senderWorkspace?.spaceName);
    } else {
      setBackdrop(false);
      bottomSheetModalRef?.current?.close();
      dispatch(updatePrincipalDetailsModalOpen(false));
      setCurrentTeamMember({
        name: '',
        mobile: '',
        profilePic: '',
      });
      setCompanyName('');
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

  useEffect(() => {
    fetchPrincipalInvite();
  }, []);

  useEffect(() => {
    if (
      acceptPrincipalInviteResponse?.isSuccess &&
      acceptPrincipalInviteResponse?.data?.success
    ) {
      fetchWorkspaces();
      fetchPrincipalInvite();
    }
  }, [acceptPrincipalInviteResponse]);

  const onConnectNow = useCallback(() => {
    acceptPrincipalInvite({
      inviteId: customerDetails?.id,
      workspaceId: workspace?.id,
      phoneNumber: customerDetails?.phone,
    }).then(() => {
      principleInviteRef.current?.close();
    });
  }, [customerDetails?.id, workspace?.id]);

  useEffect(() => {
    const data = [];
    if (
      fetchPrincipalInviteResponse.isSuccess &&
      fetchPrincipalInviteResponse?.data?.length > 0
    ) {
      const invitesWithTypes = fetchPrincipalInviteResponse?.data.map(
        (invite) => ({
          ...invite,
          type: 'invites',
        })
      );
      data.push({
        title: `${fetchPrincipalInviteResponse?.data?.length} ${Strings.NEW_INVITE}`,
        data: invitesWithTypes,
      });
    }

    const sellersWithTypes =
      linkedWorkSpaces?.map((seller) => ({
        ...seller,
        type: 'sellers',
      })) || [];
    data.push({
      title: `${
        linkedWorkSpaces?.length || 0
      } ${Strings.CONNECTED_SELLERS_X.replace(
        'X',
        linkedWorkSpaces?.length > 1 ? 'S' : ''
      )}`,
      data: sellersWithTypes,
    });
    setData(data);
  }, [fetchPrincipalInviteResponse, linkedWorkSpaces]);

  return (
    <ScreenWrapper>
      <TopHeader
        headerText="Buy"
        subHeaderText={`${
          linkedWorkSpaces?.length ?? 0
        } ${Strings.PRINCIPLE_ACCOUNT_X.replace(
          'X',
          linkedWorkSpaces?.length > 1 ? 's' : ''
        )}`}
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
        <SectionList
          sections={data}
          keyExtractor={(item, index) => index.toString()}
          renderTitle={(title) => (
            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.mL16,
                globalStyles.mT20,
                globalStyles.mB10,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {title}
            </Text>
          )}
          renderListItem={(item, index) => {
            if (item?.type === 'invites') {
              return (
                <PrincipalInviteCard
                  item={item}
                  index={index}
                  onConnectNow={(item) => {
                    setCustomerDetails(item);
                    principleInviteRef.current?.present();
                  }}
                  onViewDetailsPress={() => onViewDetailsPress(item)}
                />
              );
            } else {
              return (
                <PrincipalSelectionCard
                  item={item}
                  onSelectPrincipal={onSelectPrincipal}
                  toggleBottomSheetModal={toggleBottomSheetModal}
                  setSelectedPrincipal={setSelectedPrincipal}
                  updateSelectedTeamMember={updateSelectedTeamMember}
                />
              );
            }
          }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 16 }}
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
        companyName={companyName}
        ref={bottomSheetModalRef}
        navigation={navigation}
        backdrop={backdrop}
        onBackDropClick={hideBottomSheetModal}
      />
      <PrincipleInviteModal
        ref={principleInviteRef}
        data={customerDetails}
        isLoading={acceptPrincipalInviteResponse?.isLoading}
        value={
          customerDetails?.customerDetails?.gstin
            ? customerDetails?.customerDetails?.gstin
            : inputText
        }
        onBackdropPress={() => principleInviteRef.current?.close()}
        onCrossPress={() => principleInviteRef.current?.close()}
        onChangeText={(text) => setInputText(text)}
        onConnectNow={onConnectNow}
      />
    </ScreenWrapper>
  );
};
