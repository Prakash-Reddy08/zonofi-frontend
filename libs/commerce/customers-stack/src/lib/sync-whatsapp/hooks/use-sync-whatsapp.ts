import {
  useLazyGetConnectedUsersDataApiQuery,
  getWorkspaceId,
  useAppSelector,
  useCreateLinkUserApiMutation,
  CreateLinkApiResponse,
  updateActionToastData,
  useLazyUpdateWahaQRCodeQuery,
  getActionToastData,
  dispatch,
  MultiToastType,
  ConnectedUsersStatusEnum,
  useLazyGetWahaGroupsQuery,
  useGetWahaGroupMembersMutation,
  useCreateBulkWAHACustomersMutation,
  WahaGroups,
} from '@zonofi/seller-rtk-store';
import { appendCountryCode } from '@zonofi/common';
import { v4 as uuidv4 } from 'uuid';
import { useEffect, useMemo, useState } from 'react';
import _ from 'lodash';
import { CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

export interface UserList {
  accountName: string;
  mobileNumber: string;
  status: string;
}

export interface WabaAccountDetails {
  projectId: string;
  mobileNumber: number | null;
  password: string;
  email: string;
}

export interface NameMatch {
  inviteId?: string;
  id: string;
  createNew: boolean;
}

export const useSyncWhatsapp = () => {
  const [getConnectedUsersData, getConnectedUsersDataResponse] =
    useLazyGetConnectedUsersDataApiQuery();

  const [createLinkUserApi, createLinkUserApiResponse] =
    useCreateLinkUserApiMutation();

  const [getConnectedUsersById, getConnectedUsersByIdResponse] =
    useLazyGetConnectedUsersDataApiQuery();

  const [getExistedUsersById, existedUsersByIdResponse] =
    useLazyGetConnectedUsersDataApiQuery();

  const [updateWahaQrCode, updateWahaQrCodeResponse] =
    useLazyUpdateWahaQRCodeQuery();

  const [selectedWahaId, setSelectedWahaId] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');

  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [inputDisabled, setInputDisabled] = useState<boolean>(false);
  const [wahaLinkQRCode, setWahaLinkQRCode] = useState<string | null>();
  const [timeIntervalId, setTimeIntervalId] = useState<any>();
  const [getCalltimeIntervalId, setGetCalltimeIntervalId] = useState<any>();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [searchKey, setSearchKey] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isQrConnectfetched, seIsQrConnectfetched] = useState({
    fetched: false,
    success: false,
    name: '',
    profilePic: '',
    phone: '',
  });
  const [popup, setPopup] = useState({
    open: false,
    id: '',
  });
  const [nameMatch, setNameMatch] = useState<NameMatch[]>([]);

  const [getWahaGroups, wahaGroupsResponse] = useLazyGetWahaGroupsQuery();
  const [getWahaGroupMembers, wahaGroupMembersResponse] =
    useGetWahaGroupMembersMutation();
  const [createBulkWAHACustomers, createBulkWAHACustomersResponse] =
    useCreateBulkWAHACustomersMutation();

  const [selectedGroup, setSelectedGroup] = useState<WahaGroups>();

  const actionToastData = useAppSelector(getActionToastData);
  const [isRefreshDisabled, setIsRefreshDisabled] = useState(true);

  const navigate = useNavigate();

  const isConnectedUsersListLoading = useMemo(() => {
    return getConnectedUsersDataResponse.isLoading;
  }, []);

  const isFetchQRLoading = useMemo(() => {
    return createLinkUserApiResponse?.isLoading;
  }, [createLinkUserApiResponse]);

  const onFetchQR = () => {
    setIsRefreshDisabled(true);
    const status = getConnectedUsersDataResponse?.data?.find((user) =>
      user?.whatsappPhoneNo?.includes(phoneNumber)
    )?.status;
    const isUserExist = getConnectedUsersDataResponse?.data?.some((user) =>
      user?.whatsappPhoneNo?.includes(phoneNumber)
    );
    const exisitUserId = getConnectedUsersDataResponse?.data?.find((user) =>
      user?.whatsappPhoneNo?.includes(phoneNumber)
    )?.id;

    const provider = getConnectedUsersDataResponse?.data?.find((user) =>
      user?.whatsappPhoneNo?.includes(phoneNumber)
    )?.provider;

    if (status === ConnectedUsersStatusEnum.WORKING && provider === 'WAHA') {
      getExistedUsersById({
        id: exisitUserId,
        sellerWorkspaceId: workspaceId,
      });

      setSelectedWahaId(exisitUserId ?? '');
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Success',
          description: 'Session is already working',
          type: MultiToastType.SUCCESS,
        })
      );
      getWahaGroups({
        sellerWorkspaceId: workspaceId,
        id: exisitUserId ?? '',
      });
    } else if (isUserExist && provider === 'WAHA') {
      setSelectedWahaId(exisitUserId ?? '');
      updateWahaQrCode({
        id: exisitUserId || '',
        sellerWorkspaceId: workspaceId,
      });
      setInputDisabled(true);
      setIsEdit(true);
    } else {
      createLinkUserApi({
        body: {
          workspaceId: workspaceId,
          phoneNumber: appendCountryCode(phoneNumber),
          provider: 'WAHA',
          disableMessageEventWebhooks: true,
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
      setInputDisabled(true);
      setIsEdit(true);
    }
  };

  const fetchConnectedUsersData = () => {
    getConnectedUsersData({
      sellerWorkspaceId: workspaceId,
    });
  };

  const fetchContectedUserById = (id: string) => {
    getConnectedUsersById({
      sellerWorkspaceId: workspaceId,
      id,
    });
  };

  useEffect(() => {
    fetchConnectedUsersData();
  }, []);

  useEffect(() => {
    if (createLinkUserApiResponse?.isSuccess) {
      fetchConnectedUsersData();
      setSelectedWahaId(
        createLinkUserApiResponse?.data?.waConfigSaved?.id || ''
      );
    }
  }, [createLinkUserApiResponse]);

  const fetchUpdateWahaQrCodeApi = (id?: string) => {
    updateWahaQrCode({
      id: id || createLinkUserApiResponse?.data?.waConfigSaved?.id || '',
      sellerWorkspaceId: workspaceId,
    });
  };

  const updateWahaQrCodeApi = (id?: string, phoneNumber?: string) => {
    if (id) {
      setSelectedWahaId(id);
      phoneNumber && setPhoneNumber(phoneNumber?.slice(2));
      setInputDisabled(true);
      setIsEdit(false);
      const interval = setInterval(() => {
        fetchUpdateWahaQrCodeApi(id);
      }, 8000);
      if (timeIntervalId) {
        clearInterval(timeIntervalId);
      }
      setTimeIntervalId(interval);
      setTimeout(() => {
        if (timeIntervalId) {
          clearInterval(timeIntervalId);
        }
      });
    }
    fetchUpdateWahaQrCodeApi(id);
  };

  useEffect(() => {
    if (
      createLinkUserApiResponse?.data?.waConfigSaved?.id ||
      updateWahaQrCodeResponse?.data?.qrCode
    ) {
      clearInterval(getCalltimeIntervalId);
      const interval = setInterval(() => {
        fetchContectedUserById(
          !_.isEmpty(selectedWahaId)
            ? selectedWahaId
            : createLinkUserApiResponse?.data?.waConfigSaved?.id || ''
        );
      }, 4000);
      setGetCalltimeIntervalId(interval);
      setTimeout(() => {
        clearInterval(getCalltimeIntervalId);
      }, 100000);
    }
  }, [createLinkUserApiResponse, updateWahaQrCodeResponse]);

  useEffect(() => {
    if (
      createLinkUserApiResponse?.data &&
      createLinkUserApiResponse?.isSuccess
    ) {
      fetchUpdateWahaQrCodeApi();

      fetchContectedUserById(
        createLinkUserApiResponse?.data?.waConfigSaved?.id
      );

      const interval = setInterval(() => {
        fetchUpdateWahaQrCodeApi();
      }, 20000);
      if (timeIntervalId) {
        clearInterval(timeIntervalId);
      }
      setTimeIntervalId(interval);
      setTimeout(() => {
        clearInterval(timeIntervalId);
        setIsRefreshDisabled(false);
      }, 200000);
    } else if (createLinkUserApiResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'ERROR',
          description:
            createLinkUserApiResponse?.data?.message ?? `Something went wrong`,
          type: MultiToastType.ERROR,
        })
      );
    }

    return () => {
      setTimeIntervalId(timeIntervalId);
    };
  }, [createLinkUserApiResponse]);

  useEffect(() => {
    if (createLinkUserApiResponse?.isSuccess) {
      const newUser: CreateLinkApiResponse = createLinkUserApiResponse?.data;
      setWahaLinkQRCode(newUser?.qrCode);
    }
  }, [createLinkUserApiResponse]);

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
      getConnectedUsersByIdResponse?.data &&
      getConnectedUsersByIdResponse?.isSuccess
    ) {
      const connection = getConnectedUsersByIdResponse?.data?.[0];
      if (connection?.status === ConnectedUsersStatusEnum.WORKING) {
        seIsQrConnectfetched({
          fetched: true,
          success: true,
          name: connection?.displayName,
          phone: connection?.whatsappPhoneNo,
          profilePic: connection?.profilePic ?? '',
        });
        clearInterval(timeIntervalId);
        clearInterval(getCalltimeIntervalId);
        fetchConnectedUsersData();
        setTimeout(() => {
          getWahaGroups({
            sellerWorkspaceId: workspaceId,
            id: connection?.id,
          });
        }, 8000);
      } else if (
        connection?.status === ConnectedUsersStatusEnum.FAILED ||
        connection?.status === ConnectedUsersStatusEnum.STOPPED
      ) {
        seIsQrConnectfetched({
          fetched: true,
          success: false,
          name: connection?.displayName,
          phone: connection?.whatsappPhoneNo,
          profilePic: connection?.profilePic ?? '',
        });
      }
    }
  }, [getConnectedUsersByIdResponse]);

  useEffect(() => {
    if (existedUsersByIdResponse?.data && existedUsersByIdResponse?.isSuccess) {
      const connection = existedUsersByIdResponse?.data?.[0];
      seIsQrConnectfetched({
        fetched: true,
        success: true,
        name: connection?.displayName,
        phone: connection?.whatsappPhoneNo,
        profilePic: connection?.profilePic ?? '',
      });
    }
  }, [existedUsersByIdResponse]);

  const onClickBack = () => {
    navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
  };

  useEffect(() => {
    if (
      wahaGroupsResponse?.isSuccess &&
      wahaGroupsResponse?.data?.groups?.length > 0
    ) {
      setSelectedGroup(wahaGroupsResponse?.data?.groups?.[0]);
    }
  }, [wahaGroupsResponse]);

  useEffect(() => {
    if (selectedGroup && selectedWahaId) {
      getWahaGroupMembers({
        sellerWorkspaceId: workspaceId,
        body: {
          groupIds: [selectedGroup?.id],
          id: selectedWahaId,
        },
      });
      setSelectedIds([]);
    }
  }, [selectedGroup, selectedWahaId]);

  const onCreateBulkCustomers = () => {
    const selectedData =
      wahaGroupMembersResponse?.data?.members?.filter((x) =>
        selectedIds?.includes(x?.id)
      ) ?? [];
    const customers = selectedData?.map((item) => ({
      //@ts-ignore
      ...(item?.name_match &&
      !nameMatch?.find((x) => x?.id === item?.id)?.createNew
        ? {
            inviteId:
              nameMatch?.find((x) => x?.id === item?.id)?.inviteId ?? '',
          }
        : {}),
      phone: item?.phone,
      customerName: item?.name,
      groups: [
        {
          id: selectedGroup?.id ?? '',
          name: selectedGroup?.name ?? '',
        },
      ],
      customerDetails: {
        ...(item?.name_match &&
        !nameMatch?.find((x) => x?.id === item?.id)?.createNew
          ? //@ts-ignore
            {
              inviteId:
                nameMatch?.find((x) => x?.id === item?.id)?.inviteId ?? '',
            }
          : { customerCode: uuidv4() }),
        companyName: item?.name,
      },
      senderWorkspaceId: workspaceId,
    }));
    createBulkWAHACustomers({
      sellerWorkspaceId: workspaceId,
      body: {
        customers: customers,
      },
    });
  };

  const getDescription = (updatedCount: number, createdCount: number) => {
    if (createdCount > 0 && updatedCount > 0) {
      return `${
        updatedCount === 1
          ? `${updatedCount} customer updated`
          : `${updatedCount} customers updated`
      } and ${
        createdCount === 1
          ? `${createdCount} customer created`
          : `${createdCount} customers created`
      }`;
    } else if (updatedCount > 0) {
      return updatedCount === 1
        ? `${updatedCount} customer updated`
        : `${updatedCount} customers updated`;
    } else if (createdCount > 0) {
      return createdCount === 1
        ? `${createdCount} customer created`
        : `${createdCount} customers created`;
    } else {
      return 'customers created';
    }
  };

  useEffect(() => {
    if (
      createBulkWAHACustomersResponse?.data &&
      createBulkWAHACustomersResponse?.isSuccess
    ) {
      if (
        createBulkWAHACustomersResponse?.data &&
        Object.keys(createBulkWAHACustomersResponse?.data)?.includes(
          'errors'
        ) &&
        Object.keys(createBulkWAHACustomersResponse?.data?.errors)?.length > 0
      ) {
        dispatch(
          updateActionToastData({
            visibility: true,
            title: 'ERROR',
            description: `${
              createBulkWAHACustomersResponse?.data?.errors?.[0]?.message ??
              'customer creation is Failed'
            }`,
            type: MultiToastType.ERROR,
          })
        );
      } else {
        dispatch(
          updateActionToastData({
            visibility: true,
            title: 'Success',
            description: `${getDescription(
              createBulkWAHACustomersResponse?.data?.customersUpdatedCount,
              createBulkWAHACustomersResponse?.data?.customersCreatedCount
            )} Successfully`,
            type: MultiToastType.SUCCESS,
          })
        );
        if (selectedGroup?.id) {
          getWahaGroupMembers({
            sellerWorkspaceId: workspaceId,
            body: {
              groupIds: [selectedGroup?.id],
              id: selectedWahaId,
            },
          });
          setSelectedIds([]);
        }
      }

      // navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
    } else if (createBulkWAHACustomersResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'ERROR',
          description: `Something went wrong`,
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [createBulkWAHACustomersResponse]);

  const filteredGroup =
    searchKey?.length > 0
      ? wahaGroupsResponse?.data?.groups?.filter((x) =>
          x?.name
            ?.toLowerCase()
            ?.replace(/\s/g, '')
            ?.includes(searchKey?.toLowerCase()?.replace(/\s/g, ''))
        )
      : wahaGroupsResponse?.data?.groups;

  return {
    mobileNumber: phoneNumber,
    setMobileNumber: setPhoneNumber,
    isConnectedUsersListLoading,
    isLoading: isFetchQRLoading,
    onFetchQR,
    isEdit,
    setIsEdit,
    inputDisabled,
    setInputDisabled,
    wahaLinkQRCode,
    setWahaLinkQRCode,
    updateWahaQrCodeApi,
    isQrConnectfetched,
    seIsQrConnectfetched,
    actionToastData,
    isGroupsLoading: wahaGroupsResponse?.isLoading,
    isGroupSuccess: wahaGroupsResponse?.isSuccess,
    onClickBack,
    searchKey,
    setSearchKey,
    selectedIds,
    setSelectedIds,
    selectedGroup,
    setSelectedGroup,
    groups: filteredGroup,
    isWahaGroupMembersLoading: wahaGroupMembersResponse?.isLoading,
    wahaGroupMembers: wahaGroupMembersResponse?.data?.members ?? [],
    onCreateBulkCustomers,
    selectedWahaId,
    popup,
    setPopup,
    nameMatch,
    setNameMatch,
    isRefreshDisabled,
  };
};
