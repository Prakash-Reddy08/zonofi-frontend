import {
  useLazyGetConnectedUsersDataApiQuery,
  getWorkspaceId,
  useAppSelector,
  GetConnectedUsersApiResponse,
  useCreateWahaLinkUserApiMutation,
  CreateWahaLinkApiResponse,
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
    if (getConnectedUsersDataResponse?.isSuccess) {
      const usersToAdd: UserList[] = getConnectedUsersDataResponse?.data?.map(
        (user: GetConnectedUsersApiResponse) => {
          const accountName = user?.displayName;
          const mobileNumber = phoneNumber;
          const status = user?.status;

          return {
            accountName: accountName,
            mobileNumber: mobileNumber,
            status: status,
          };
        }
      );
      setUserList((prev) => {
        return [...prev, ...usersToAdd];
      });
    }
  }, [getConnectedUsersDataResponse]);

  useEffect(() => {
    if (createWahaLinkUserApiResponse?.isSuccess) {
      const newUser: CreateWahaLinkApiResponse =
        createWahaLinkUserApiResponse?.data;
      const userToAdd: UserList = {
        accountName: newUser?.waConfigSaved?.displayName,
        mobileNumber: phoneNumber,
        status: newUser?.waConfigSaved?.status,
      };
      setWahaLinkQRCode(newUser?.qrCode);
      setUserList((prev) => {
        return [...prev, userToAdd];
      });
    }
  }, [createWahaLinkUserApiResponse]);

  return {
    phoneNumber,
    setPhoneNumber,
    userList,
    isConnectedUsersListLoading,
    onFetchQR,
    isFetchQRLoading,
    isEdit,
    setIsEdit,
    inputDisabled,
    setInputDisabled,
    wahaLinkQRCode,
    setWahaLinkQRCode,
  };
};
