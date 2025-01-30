import {
  useLazyGetConnectedUsersDataApiQuery,
  getWorkspaceId,
  useAppSelector,
  useCreateWahaLinkUserApiMutation,
  CreateWahaLinkApiResponse,
  useUpdateWahaLinkQRCodeQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';

export interface UserList {
  accountName: string;
  mobileNumber: string;
  status: string;
}

export const useWhatsappManager = () => {
  const [getConnectedUsersData, getConnectedUsersDataResponse] =
    useLazyGetConnectedUsersDataApiQuery();
  const [createWahaLinkUserApi, createWahaLinkUserApiResponse] =
    useCreateWahaLinkUserApiMutation();
  const [updateWahaLinkUserApi, updateWahaLinkUserApiResponse] =
    useUpdateWahaLinkQRCodeQuery();

  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [userList, setUserList] = useState<UserList[]>([]);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [inputDisabled, setInputDisabled] = useState<boolean>(false);
  const [wahaLinkQRCode, setWahaLinkQRCode] = useState<string | null>();

  const workspaceId = useAppSelector(getWorkspaceId);

  const isConnectedUsersListLoading = useMemo(() => {
    return getConnectedUsersDataResponse.isLoading;
  }, []);

  const isFetchQRLoading = useMemo(() => {
    return createWahaLinkUserApiResponse?.isLoading;
  }, [createWahaLinkUserApiResponse]);

  const onFetchQR = () => {
    const alreadyExists = userList.some(
      (user) => user?.mobileNumber === phoneNumber
    );
    !alreadyExists &&
      createWahaLinkUserApi({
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

  useEffect(() => {
    getConnectedUsersData({
      workspaceId: workspaceId,
      phoneNumber: phoneNumber,
      provider: 'WAHA',
    });
  }, []);

  useEffect(() => {
    getConnectedUsersDataResponse?.isSuccess &&
      getConnectedUsersData({
        workspaceId: workspaceId,
        phoneNumber: phoneNumber,
        provider: 'WAHA',
      });
  }, [createWahaLinkUserApiResponse]);

  useEffect(() => {
    updateWahaLinkUserApi({
      body: {
        workspaceId: workspaceId,
        phoneNumber: phoneNumber,
        provider: 'WAHA',
      },
      params: {
        id: createWahaLinkUserApiResponse?.data?.waConfigSaved?.id,
      },
    });
  }, [createWahaLinkUserApiResponse]);

  // useEffect(() => {
  //   updateWahaLinkUserApiResponse?.isSuccess &&
  //     getConnectedUsersData({
  //       workspaceId: workspaceId,
  //       phoneNumber: phoneNumber,
  //       provider: 'WAHA',
  //     });
  // }, [createWahaLinkUserApiResponse]);

  useEffect(() => {
    if (createWahaLinkUserApiResponse?.isSuccess) {
      const newUser: CreateWahaLinkApiResponse =
        createWahaLinkUserApiResponse?.data;
      setWahaLinkQRCode(newUser?.qrCode);
    }
  }, [createWahaLinkUserApiResponse]);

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
    getConnectedUsersDataResponse,
  };
};
