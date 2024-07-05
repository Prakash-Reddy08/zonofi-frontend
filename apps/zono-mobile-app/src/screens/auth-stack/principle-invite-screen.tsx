import React, { useEffect, useState } from 'react';
import {
  PrincipalDetailsBottomSheetModal,
  PrincipleInviteModal,
  Strings,
  colors,
  globalStyles,
  PrincipalInviteCard,
} from '@zonofi/zono-app';
import {
  StatusBar,
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AppName,
  DevicePlatform,
  PrincipalInvite,
  authenticate,
  dispatch,
  getFCMToken,
  getPrincipalInvite,
  getRefreshToken,
  getToken,
  getUserData,
  storeFCMToken,
  updatePrincipalDetailsModalOpen,
  updateUser,
  useAcceptPrincipalInviteMutation,
  useAppSelector,
  useCreateWorkspaceMutation,
  useLazyGetUserPermissionsQuery,
  useLazyGetWorkspaceQuery,
  useRegenerateTokenMutation,
  useUpdateFCMTokenMutation,
} from '@zonofi/seller-rtk-store';
import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import { isEmpty } from 'lodash';
import messaging from '@react-native-firebase/messaging';

export const PrincipleInviteScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [customerDetails, setCustomerDetails] = useState<PrincipalInvite>(null);
  const getPrincipalInvites = useAppSelector(getPrincipalInvite);
  const [createWorkspace, createWorkspaceResponse] =
    useCreateWorkspaceMutation();
  const [acceptPrincipalInvite, acceptPrincipalInviteResponse] =
    useAcceptPrincipalInviteMutation();
  const [fetchWorkspaces, fetchWorkspacesResponse] = useLazyGetWorkspaceQuery();
  const [getUserPermissions] = useLazyGetUserPermissionsQuery();
  const [regenerateToken, regenerateTokenResponse] =
    useRegenerateTokenMutation();
  const [updateFCMToken] = useUpdateFCMTokenMutation();

  const principleInviteRef = React.useRef<BottomSheetModal>(null);
  const [inputText, setInputText] = React.useState('');
  const user = useAppSelector(getUserData);

  const token = useAppSelector(getToken);
  const refreshToken = useAppSelector(getRefreshToken);
  const [backdrop, setBackdrop] = React.useState(false);
  const bottomSheetModalRef = React.useRef<BottomSheet>(null);
  const [bottomSheetIndex, setBottomSheetIndex] = React.useState(-1);
  const [currentTeamMember, setCurrentTeamMember] = React.useState<{
    name: string;
    mobile: string;
    profilePic: string;
  }>();
  const [companyName, setCompanyName] = React.useState<string>('');
  const navigation = useNavigation();
  const [loader, setLoader] = useState(false);
  const fcmReduxToken = useAppSelector(getFCMToken);

  const toggleBottomSheetModal = (item: any) => {
    const teamMember = {
      name: item?.inviteeUser?.firstName,
      mobile: `+91 ${item?.inviteeUser?.mobile?.substring(3)}`,
      profilePic: item?.inviteeUser?.profilePic,
    };
    if (bottomSheetIndex === -1) {
      setBackdrop(true);
      bottomSheetModalRef.current.expand();
      setCurrentTeamMember(teamMember);
      setCompanyName(item?.senderWorkspace?.spaceName);
    } else {
      setBackdrop(false);
      bottomSheetModalRef.current.close();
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

  const onConnectNow = () => {
    setLoader(true);
    const address = [
      customerDetails?.customerDetails?.physicalAddress.address1,
      customerDetails?.customerDetails?.physicalAddress.address2,
    ]
      .filter(Boolean)
      .join(', ');

    const completeAddress = {
      formatted: address,
      country: 'India',
      city: customerDetails?.customerDetails?.cityName ?? '',
      postcode: customerDetails?.customerDetails?.postalCode ?? '',
    };

    createWorkspace({
      companyName: customerDetails?.customerDetails?.companyName,
      spaceName: customerDetails?.customerDetails?.companyName,
      companyEmail: customerDetails?.customerDetails?.email ?? '',
      gstin: inputText ?? customerDetails?.customerDetails?.gstin,
      isoCountryCode: 'IN',
      defaultCurrencyCode: 'INR',
      timeZone: 'Asia/Kolkata',
      address: completeAddress,
    })
      .then(({ data: res }) => {
        acceptPrincipalInvite({
          inviteId: customerDetails?.id,
          workspaceId: res?.id,
          phoneNumber: user?.mobile,
        });
        dispatch(
          updateUser({
            ...user,
            firstName: customerDetails?.customerDetails?.name,
          })
        );
      })
      .catch(() => {
        setLoader(false);
      });
  };

  useEffect(() => {
    if (
      acceptPrincipalInviteResponse?.isSuccess &&
      acceptPrincipalInviteResponse?.data?.success
    ) {
      regenerateToken({
        token,
        refreshToken,
      });
    }
    if (regenerateTokenResponse?.isSuccess) {
      fetchWorkspaces();
      getUserPermissions();
    }
    if (
      fetchWorkspacesResponse?.isSuccess &&
      !isEmpty(fetchWorkspacesResponse?.data)
    ) {
      dispatch(authenticate());
    }
    if (
      createWorkspaceResponse.isSuccess &&
      !isEmpty(createWorkspaceResponse.data)
    ) {
      setLoader(false);
      updateFCMTokenCall();
    }
  }, [
    acceptPrincipalInviteResponse,
    token,
    refreshToken,
    regenerateTokenResponse,
    fetchWorkspacesResponse,
    createWorkspaceResponse,
  ]);

  const updateFCMTokenCall = async () => {
    const fcmtoken = await messaging().getToken();
    if (fcmtoken !== fcmReduxToken) {
      dispatch(
        updateFCMToken({
          appName: AppName.SELLER,
          devicePlatform: DevicePlatform.ANDROID,
          token: fcmtoken,
          userId: user?.id,
          deviceId: fcmtoken,
          sellerWorkspaceId: createWorkspaceResponse?.data?.id,
        })
      );
      dispatch(storeFCMToken(fcmtoken));
    }
  };

  return (
    <>
      <StatusBar
        backgroundColor={colors['lightTheme'].header}
        barStyle="dark-content"
      />
      <View style={[globalStyles.flex1, { marginTop: insets.top }]}>
        <View style={[globalStyles.mT46, globalStyles.pH32, globalStyles.mB20]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold24,
              { color: colors['lightTheme'].black },
            ]}
          >
            {Strings.SELLER_INVITE}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {Strings.YOU_HAVE}
            <Text style={{ color: colors['lightTheme'].secondaryBlack }}>
              {`${
                getPrincipalInvites?.length
              } ${Strings.INVITES.toLocaleLowerCase()},`}
            </Text>
            {Strings.CONNECT_MSG}
          </Text>
        </View>

        <FlatList
          data={getPrincipalInvites}
          renderItem={({ item, index }) => (
            <PrincipalInviteCard
              item={item}
              index={index}
              onConnectNow={(item) => {
                setCustomerDetails(item);
                principleInviteRef.current?.present();
              }}
              onViewDetailsPress={(item) => toggleBottomSheetModal(item)}
            />
          )}
        />
        <TouchableOpacity activeOpacity={0.7} style={[globalStyles.mB20]}>
          <Text
            style={[
              globalStyles.ttHovesRegular16,
              {
                color: colors['lightTheme'].brandiesBlue,
                textAlign: 'center',
                textDecorationLine: 'underline',
              },
            ]}
          >
            {Strings.LET_ME}
          </Text>
        </TouchableOpacity>
      </View>
      <PrincipleInviteModal
        ref={principleInviteRef}
        data={customerDetails}
        isLoading={loader}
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
      <PrincipalDetailsBottomSheetModal
        onChange={(index) => {
          setBottomSheetIndex(index);
        }}
        teamMember={currentTeamMember}
        activeIndex={bottomSheetIndex}
        companyName={companyName}
        ref={bottomSheetModalRef}
        navigation={navigation}
        backdrop={backdrop}
        onBackDropClick={hideBottomSheetModal}
      />
    </>
  );
};
