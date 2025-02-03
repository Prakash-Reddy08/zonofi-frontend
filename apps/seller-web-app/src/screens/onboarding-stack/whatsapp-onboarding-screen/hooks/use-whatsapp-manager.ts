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
  ConnectedUsersStatusEnum,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { useEffect, useMemo, useState } from 'react';
import { wahaConfig } from '../config/waha-config';
import { wabaConfig } from '../config/waba-config';
import { SelectedFilterDot } from 'libs/zono-app/src/smart-filter/selected-filter-dot';
import _ from 'lodash';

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

  const [createWabaAccountApi, createWabaAccountApiResponse] =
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

  const [selectedWahaId, setSelectedWahaId] = useState<string>('');

  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [isLinkWhatsappOpen, setIsLinkWhatsappOpen] = useState(false);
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
  const [timeIntervalId, setTimeIntervalId] = useState<any>();
  const [getCalltimeIntervalId, setGetCalltimeIntervalId] = useState<any>();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isQrConnectfetched, seIsQrConnectfetched] = useState({
    fetched: false,
    success: false
  });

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

  const fetchUpdateWahaQrCodeApi = (id?: string) => {
    setSelectedWahaId(id || createLinkUserApiResponse?.data?.waConfigSaved?.id);

    updateWahaQrCode({
      id: id || createLinkUserApiResponse?.data?.waConfigSaved?.id,
      sellerWorkspaceId: workspaceId,
    });
  };

  const updateWahaQrCodeApi = (id?: string, phoneNumber?: string) => {
    if (id) {
      setPhoneNumber(phoneNumber);
      const interval = setInterval(() => {
        fetchUpdateWahaQrCodeApi(id);
      }, 20000);
      if (timeIntervalId) {
        clearInterval(timeIntervalId);
      }
      setTimeIntervalId(interval);
      setTimeout(() => {
        clearInterval(timeIntervalId);
      });
    }
    fetchUpdateWahaQrCodeApi();
    fetchUpdateWahaQrCodeApi(id);
  };

  useEffect(() => {
    if (!isLinkWhatsappOpen) {
      if (timeIntervalId) {
        clearInterval(timeIntervalId);
      }
      if (getCalltimeIntervalId) {
        clearInterval(getCalltimeIntervalId);
      }
    }
    if (
      (isLinkWhatsappOpen &&
        createLinkUserApiResponse?.data?.waConfigSaved?.id) ||
      updateWahaQrCodeResponse?.data?.qrCode
    ) {
      const interval = setInterval(() => {
        fetchConnectedUsersData();
      }, 4000);
      setGetCalltimeIntervalId(interval);
      setTimeout(() => {
        clearInterval(getCalltimeIntervalId);
      }, 200000);
    }
  }, [isLinkWhatsappOpen]);

  useEffect(() => {
    if (
      createLinkUserApiResponse?.data &&
      createLinkUserApiResponse?.isSuccess
    ) {
      fetchUpdateWahaQrCodeApi();
      setSelectedWahaId(createLinkUserApiResponse?.data?.waConfigSaved?.id);
      const interval = setInterval(() => {
        fetchUpdateWahaQrCodeApi();
      }, 20000);
      if (timeIntervalId) {
        clearInterval(timeIntervalId);
      }
      setTimeIntervalId(interval);
      setTimeout(() => {
        clearInterval(timeIntervalId);
      }, 200000);
    }
    return () => {
      setTimeIntervalId(timeIntervalId);
    };
  }, [createLinkUserApiResponse]);

  useEffect(() => {
    if (makeWabaAsDefaultResponse?.isSuccess) {
      fetchConnectedUsersData();
    }
  }, [makeWabaAsDefaultResponse]);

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
  }, [DisconnectWahaResponse]);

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
    createWabaAccountApi({
      body: {
        workspaceId: workspaceId,
        phoneNumber: wabaAccountDetails?.mobileNumber?.toString(),
        password: wabaAccountDetails?.password,
        projectId: wabaAccountDetails?.projectId,
        provider: 'redington',
        email: wabaAccountDetails?.email,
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

  useEffect(() => {
    if (
      updateWahaQrCodeResponse?.isSuccess &&
      updateWahaQrCodeResponse?.data?.qrCode
    ) {
      setWahaLinkQRCode(updateWahaQrCodeResponse?.data?.qrCode);
    }
  }, [updateWahaQrCodeResponse]);

  useEffect(() => {
    if (
      getConnectedUsersDataResponse?.data &&
      getConnectedUsersDataResponse?.isSuccess &&
      !_.isEmpty(selectedWahaId)
    ) {
      const status = getConnectedUsersDataResponse?.data?.find(
        (x) => x?.id === selectedWahaId
      )?.status;

      if (status === ConnectedUsersStatusEnum.WORKING) {
        seIsQrConnectfetched({
          fetched: true,
          success: true,
        });
      } else if (
        status === ConnectedUsersStatusEnum.FAILED ||
        status === ConnectedUsersStatusEnum.STOPPED
      ) {
        seIsQrConnectfetched({
          fetched: true,
          success: false,
        });
      }
    }
  }, [getConnectedUsersDataResponse]);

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
      createWabaAccountApiResponse?.data &&
      createWabaAccountApiResponse?.isSuccess,
    updateQrWahaId: createLinkUserApiResponse?.data?.waConfigSaved?.id,
    fetchDeletedUserEntry,
    makeWabaAsDefaultApi,
    disconnectWahaUser,
    updateWahaQrCodeApi,
    isLinkWhatsappOpen,
    setIsLinkWhatsappOpen,
    isQrConnectfetched
  };
};
