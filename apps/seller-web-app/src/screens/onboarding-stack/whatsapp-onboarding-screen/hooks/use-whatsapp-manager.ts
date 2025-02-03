import {
  useLazyGetConnectedUsersDataApiQuery,
  getWorkspaceId,
  useAppSelector,
  useCreateLinkUserApiMutation,
  CreateLinkApiResponse,
  useLazyUpdateWahaLinkQRCodeQuery,
  useDeleteUserEntryMutation,
  useMakeWabaAsDefaultMutation,
  useDisconnectWahaMutation,
  useLazyUpdateWahaQRCodeQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { useEffect, useMemo, useState } from 'react';
import { wahaConfig } from '../config/waha-config';
import { wabaConfig } from '../config/waba-config';

export interface UserList {
  accountName: string;
  mobileNumber: string;
  status: string;
}

export interface WabaAccountDetails {
  projectId: string;
  mobileNumber: number;
  password: string;
  email: string;
}

export const useWhatsappManager = () => {
  const [getConnectedUsersData, getConnectedUsersDataResponse] =
    useLazyGetConnectedUsersDataApiQuery();
  const [createLinkUserApi, createLinkUserApiResponse] =
    useCreateLinkUserApiMutation();
  const [updateWahaLinkUserApi, updateWahaLinkUserApiResponse] =
    useLazyUpdateWahaLinkQRCodeQuery();

  const [deleteUserEntry, deleteUserEntryResonse] =
    useDeleteUserEntryMutation();

  const [makeWabaAsDefault, makeWabaAsDefaultResponse] =
    useMakeWabaAsDefaultMutation();

  const [DisconnectWaha, DisconnectWahaResponse] = useDisconnectWahaMutation();

  const [updateWahaQrCode, updateWahaQrCodeResponse] =
    useLazyUpdateWahaQRCodeQuery();

  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [wabaAccountDetails, setWabaAccountDetails] =
    useState<WabaAccountDetails>({
      projectId: '',
      mobileNumber: null,
      password: '',
      email: '',
    });
  const [userList, setUserList] = useState<UserList[]>([]);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [inputDisabled, setInputDisabled] = useState<boolean>(false);
  const [wahaLinkQRCode, setWahaLinkQRCode] = useState<string | null>();

  const workspaceId = useAppSelector(getWorkspaceId);

  const isConnectedUsersListLoading = useMemo(() => {
    return getConnectedUsersDataResponse.isLoading;
  }, []);

  const isFetchQRLoading = useMemo(() => {
    return createLinkUserApiResponse?.isLoading;
  }, [createLinkUserApiResponse]);

  const onFetchQR = () => {
    const alreadyExists = userList.some(
      (user) => user?.mobileNumber === phoneNumber
    );
    !alreadyExists &&
      createLinkUserApi({
        body: {
          workspaceId: workspaceId,
          phoneNumber: phoneNumber,
          provider: 'WAHA',
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });

    setInputDisabled(true);
    setIsEdit(true);
  };

  const onChange = (key: string, val: any) => {
    setWabaAccountDetails((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };

  const fetchConnectedUsersData = () => {
    getConnectedUsersData({
      sellerWorkspaceId: workspaceId,
    });
  };

  useEffect(() => {
    fetchConnectedUsersData();
  }, []);

  useEffect(() => {
    getConnectedUsersDataResponse?.isSuccess && fetchConnectedUsersData();
  }, [createLinkUserApiResponse]);

  useEffect(() => {
    if (
      createLinkUserApiResponse?.data &&
      createLinkUserApiResponse?.isSuccess
    ) {
      updateWahaLinkUserApi({
        id: createLinkUserApiResponse?.data?.waConfigSaved?.id,
        sellerWorkspaceId: workspaceId,
      });
    }
  }, [createLinkUserApiResponse]);


  useEffect(() => {
      if (makeWabaAsDefaultResponse?.isSuccess) {
        fetchConnectedUsersData();
      }
  },[makeWabaAsDefaultResponse])

  // useEffect(() => {
  //   updateWahaLinkUserApiResponse?.isSuccess &&
  //     getConnectedUsersData({
  //       workspaceId: workspaceId,
  //       phoneNumber: phoneNumber,
  //       provider: 'WAHA',
  //     });
  // }, [createWahaLinkUserApiResponse]);


  useEffect(() => {
    if (DisconnectWahaResponse?.isSuccess) {
      fetchConnectedUsersData();
    }
  },[DisconnectWahaResponse])



  useEffect(() => {
    if (createLinkUserApiResponse?.isSuccess) {
      const newUser: CreateLinkApiResponse = createLinkUserApiResponse?.data;
      setWahaLinkQRCode(newUser?.qrCode);
    }
  }, [createLinkUserApiResponse]);

  useEffect(() => {
    if (deleteUserEntryResonse?.isSuccess && deleteUserEntryResonse?.data) {
      fetchConnectedUsersData();
    }
  }, [deleteUserEntryResonse]);

  const wahaColumns = useReactTableCell(
    wahaConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const wabaColumns = useReactTableCell(
    wabaConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const handleConnectWabaAccount = () => {
    createLinkUserApi({
      body: {
        workspaceId: workspaceId,
        phoneNumber: wabaAccountDetails?.mobileNumber?.toString(),
        password: wabaAccountDetails?.password,
        projectId: wabaAccountDetails?.projectId,
        provider: 'redington',
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const fetchDeletedUserEntry = (id: string) => {
    deleteUserEntry({
      id,
      sellerWorkspaceId: workspaceId,
    });
  };

  const makeWabaAsDefaultApi = (waConfigId: string) => {
    makeWabaAsDefault({
      workspaceId,
      sellerWorkspaceId: workspaceId,
      waConfigId,
      provider: 'redington',
      isDefault: true,
    });
  };

  const disconnectWahaUser = (id: string) => {
    DisconnectWaha({
      id,
      sellerWorkspaceId: workspaceId,
    });
  };

  const updateWahaQrCodeApi = (id?: string, phoneNumber?: string) => {
    if (id) {
      setPhoneNumber(phoneNumber);
    }
    updateWahaQrCode({
      id: id || createLinkUserApiResponse?.data?.waConfigSaved?.id,
      sellerWorkspaceId: workspaceId,
    });
  };

  useEffect(() => {
    if (
      updateWahaQrCodeResponse?.isSuccess &&
      updateWahaQrCodeResponse?.data?.qrCode
    ) {
      setWahaLinkQRCode(updateWahaQrCodeResponse?.data?.qrCode);
    }
  }, [updateWahaQrCodeResponse]);

  return {
    phoneNumber,
    setPhoneNumber,
    isConnectedUsersListLoading,
    onFetchQR,
    isFetchQRLoading,
    isEdit,
    setIsEdit,
    inputDisabled,
    setInputDisabled,
    wahaLinkQRCode,
    setWahaLinkQRCode,
    connectedUserData: getConnectedUsersDataResponse?.data,
    isDataLoading: getConnectedUsersDataResponse?.isLoading,
    wahaColumns,
    wabaColumns,
    wabaAccountDetails,
    onChange,
    handleConnectWabaAccount,
    isSuccess:
      updateWahaLinkUserApiResponse?.data &&
      updateWahaLinkUserApiResponse?.isSuccess,
    updateQrWahaId: createLinkUserApiResponse?.data?.waConfigSaved?.id,
    fetchDeletedUserEntry,
    makeWabaAsDefaultApi,
    disconnectWahaUser,
    updateWahaQrCodeApi,
  };
};
