import {
  useLazyGetConnectedUsersDataApiQuery,
  getWorkspaceId,
  useAppSelector,
  useCreateWahaLinkUserApiMutation,
  CreateWahaLinkApiResponse,
   useLazyUpdateWahaLinkQRCodeQuery,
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
     useLazyUpdateWahaLinkQRCodeQuery();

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

  const fetchConnectedUsersData = () => {
    getConnectedUsersData({
      sellerWorkspaceId: workspaceId,
    });
  }

  useEffect(() => {
    fetchConnectedUsersData()
  }, []);

  useEffect(() => {
    getConnectedUsersDataResponse?.isSuccess &&
    fetchConnectedUsersData()
  }, [createWahaLinkUserApiResponse]);

  useEffect(() => {
    updateWahaLinkUserApi({
      id: createWahaLinkUserApiResponse?.data?.waConfigSaved?.id,
      sellerWorkspaceId:  workspaceId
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
