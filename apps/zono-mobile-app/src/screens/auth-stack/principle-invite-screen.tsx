import React, { useEffect, useState, useRef } from 'react';
import { StatusBar, View, FlatList, TouchableOpacity } from 'react-native';
import {
  PrincipalDetailsBottomSheetModal,
  PrincipleInviteModal,
  Strings,
  colors,
  globalStyles,
  PrincipalInviteCard,
  Text,
  AuthStackNavProps,
  Toast,
} from '@zonofi/zono-app';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AppName,
  DevicePlatform,
  ErrorVariants,
  PrincipalInvite,
  authenticate,
  dispatch,
  getPrincipalInvite,
  getRefreshToken,
  getToken,
  getUserData,
  showToast,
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
import messaging from '@react-native-firebase/messaging';

export const PrincipleInviteScreen: React.FC<
  AuthStackNavProps<'PrincipleInviteScreen'>
> = () => {
  const insets = useSafeAreaInsets();
  const [customerDetails, setCustomerDetails] =
    useState<PrincipalInvite | null>(null);

  const [inputText, setInputText] = useState('');
  const [backdrop, setBackdrop] = useState(false);
  const [bottomSheetIndex, setBottomSheetIndex] = useState(-1);
  const [currentTeamMember, setCurrentTeamMember] = useState<{
    name: string;
    mobile: string;
    profilePic: string;
  } | null>(null);
  const [companyName, setCompanyName] = useState('');
  const [loader, setLoader] = useState(false);

  const principleInviteRef = useRef<BottomSheetModal>(null);
  const bottomSheetModalRef = useRef<BottomSheet>(null);

  const navigation = useNavigation();
  const user = useAppSelector(getUserData);
  const token = useAppSelector(getToken) || '';
  const refreshToken = useAppSelector(getRefreshToken) || '';
  const principalInvites = useAppSelector(getPrincipalInvite);

  const [createWorkspace, createWorkspaceResponse] =
    useCreateWorkspaceMutation();
  const [acceptPrincipalInvite, acceptPrincipalInviteResponse] =
    useAcceptPrincipalInviteMutation();
  const [fetchWorkspaces, fetchWorkspacesResponse] = useLazyGetWorkspaceQuery();
  const [getUserPermissions] = useLazyGetUserPermissionsQuery();
  const [regenerateToken, regenerateTokenResponse] =
    useRegenerateTokenMutation();
  const [updateFCMToken] = useUpdateFCMTokenMutation();

  const toggleBottomSheetModal = (item: any) => {
    const teamMember = {
      name: item?.inviteeUser?.firstName,
      mobile: `+91 ${item?.inviteeUser?.mobile?.substring(3)}`,
      profilePic: item?.inviteeUser?.profilePic,
    };
    if (bottomSheetIndex === -1) {
      setBackdrop(true);
      bottomSheetModalRef.current?.expand();
      setCurrentTeamMember(teamMember);
      setCompanyName(item?.senderWorkspace?.spaceName);
    } else {
      setBackdrop(false);
      bottomSheetModalRef.current?.close();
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
    bottomSheetModalRef.current?.close();
    dispatch(updatePrincipalDetailsModalOpen(false));
  };

  const onConnectNow = async () => {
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

    try {
      createWorkspace({
        companyName: String(customerDetails?.customerDetails?.companyName),
        spaceName: String(customerDetails?.customerDetails?.companyName),
        companyEmail: customerDetails?.customerDetails?.email ?? '',
        gstin: inputText ?? customerDetails?.customerDetails?.gstin,
        isoCountryCode: 'IN',
        defaultCurrencyCode: 'INR',
        timeZone: 'Asia/Kolkata',
        address: completeAddress,
      })
        .unwrap()
        .then((data) => {
          acceptPrincipalInvite({
            inviteId: String(customerDetails?.id),
            workspaceId: data?.id,
            phoneNumber: user?.mobile,
          }).unwrap();
          dispatch(
            updateUser({
              ...user,
              firstName: String(customerDetails?.customerDetails?.name),
            })
          );
        })
        .finally(() => setLoader(false));
    } catch (error) {
      setLoader(false);
    }
  };

  useEffect(() => {
    if (
      acceptPrincipalInviteResponse.isSuccess &&
      acceptPrincipalInviteResponse.data?.success
    ) {
      regenerateToken({ token, refreshToken });
    }
  }, [acceptPrincipalInviteResponse, token, refreshToken]);

  useEffect(() => {
    if (regenerateTokenResponse.isSuccess) {
      fetchWorkspaces();
      getUserPermissions();
    }
  }, [regenerateTokenResponse]);

  useEffect(() => {
    if (fetchWorkspacesResponse.isSuccess && fetchWorkspacesResponse?.data) {
      dispatch(authenticate());
      principleInviteRef.current?.close();
      setLoader(false);
    }
  }, [fetchWorkspacesResponse]);

  useEffect(() => {
    if (createWorkspaceResponse.isSuccess && createWorkspaceResponse?.data) {
      updateFCMTokenCall();
    }
  }, [createWorkspaceResponse]);

  console.log(
    ' acceptPrincipalInviteResponse.isError=--==-=---=<>>>',
    acceptPrincipalInviteResponse.isError
  );
  useEffect(() => {
    if (
      createWorkspaceResponse.isError ||
      acceptPrincipalInviteResponse.isError
    ) {
      dispatch(
        showToast({
          message: Strings.SOMETHING_WENT_WRONG,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [createWorkspaceResponse, acceptPrincipalInviteResponse]);

  const updateFCMTokenCall = async () => {
    const fcmtoken = await messaging().getToken();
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
  };

  return (
    <>
      <StatusBar
        backgroundColor={colors['lightTheme'].header}
        barStyle="dark-content"
      />
      <Toast />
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
              {`${principalInvites?.length} ${Strings.INVITES.replace(
                's',
                principalInvites?.length < 2 ? '' : 's'
              ).toLocaleLowerCase()},`}
            </Text>
            {Strings.CONNECT_MSG}
          </Text>
        </View>
        <FlatList
          data={principalInvites}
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
        onChangeText={setInputText}
        onConnectNow={onConnectNow}
      />
      <PrincipalDetailsBottomSheetModal
        onChange={setBottomSheetIndex}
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
