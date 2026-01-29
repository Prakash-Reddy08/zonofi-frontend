import {
  useLazyGetConnectedUsersDataApiQuery,
  getWorkspaceId,
  useAppSelector,
  useCreateLinkUserApiMutation,
  CreateLinkApiResponse,
  useDeleteUserEntryMutation,
  useMakeWabaAsDefaultMutation,
  updateActionToastData,
  useDisconnectWahaMutation,
  useLazyUpdateWahaQRCodeQuery,
  ConnectedUsersStatusEnum,
  getActionToastData,
  actionToastContent,
  dispatch,
  MultiToastType,
  useDeleteWabaAccountMutation,
  useReSyncWhatsappCatalogueMutation,
  useToggleWhatsappCatalogueMutation,
  getWorkspace,
  useTemplatListRefreshMutation,
  WabaTemplateResponse,
  useUpdateFBMDetailsMutation,
  useUpdateCatalogDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { appendCountryCode } from '@zonofi/common';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { useEffect, useMemo, useState } from 'react';
import { wahaConfig } from '../config/waha-config';
import {
  wabaCloudAccountCatalogConfig,
  wabaConfig,
} from '../config/waba-config';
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
  wabaId: string;
  wabaType: string;
}

export const useWhatsappManager = () => {
  const [getConnectedUsersData, getConnectedUsersDataResponse] =
    useLazyGetConnectedUsersDataApiQuery();
  const [createLinkUserApi, createLinkUserApiResponse] =
    useCreateLinkUserApiMutation();
  const [errorHandler, setErrorHandler] = useState({
    text: '',
    message: '',
  });
  const [createWabaAccountApi, createWabaAccountApiResponse] =
    useCreateLinkUserApiMutation();
  const [getTemplateListDataRefresh, getTemplateListDataRefreshResponse] =
    useTemplatListRefreshMutation();
  const [getConnectedUsersById, getConnectedUsersByIdResponse] =
    useLazyGetConnectedUsersDataApiQuery();
  const [syncWhatsappCatalogueApi, syncWhatsappCatalogueApiResponse] =
    useReSyncWhatsappCatalogueMutation();
  const [toggleWhatsappCatalogueAPI, toggleWhatsappCatalogueAPIResponse] =
    useToggleWhatsappCatalogueMutation();
  const [deleteUserEntry, deleteUserEntryResonse] =
    useDeleteUserEntryMutation();
  const [makeWabaAsDefault, makeWabaAsDefaultResponse] =
    useMakeWabaAsDefaultMutation();

  const [deleteWabaAccountApi, deleteWabaAccountApiResponse] =
    useDeleteWabaAccountMutation();

  const [DisconnectWaha, DisconnectWahaResponse] = useDisconnectWahaMutation();

  const [updateWahaQrCode, updateWahaQrCodeResponse] =
    useLazyUpdateWahaQRCodeQuery();

  const [editFBM, setEditFBM] = useState(false);
  const [editCatalogue, setEditCatalogue] = useState(false);
  const [errorMsg, setErrorMsg] = useState({
    FBMId: '',
    pageID: '',
    catalogueID: '',
  });

  const [updateFBMDetails, updateFBMDetailsResponse] =
    useUpdateFBMDetailsMutation();
  const [updateCatalogDetails, updateCatalogDetailsResponse] =
    useUpdateCatalogDetailsMutation();

  const [selectedWahaId, setSelectedWahaId] = useState<string>('');
  const [wabaResponse, setWabaResponse] = useState('');

  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [isLinkWhatsappOpen, setIsLinkWhatsappOpen] = useState(false);
  const [wabaAccountDetails, setWabaAccountDetails] =
    useState<WabaAccountDetails>({
      projectId: '',
      mobileNumber: null,
      password: '',
      email: '',
      wabaId: '',
      wabaType: '',
    });
  const [userList, setUserList] = useState<UserList[]>([]);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [inputDisabled, setInputDisabled] = useState<boolean>(false);
  const [wahaLinkQRCode, setWahaLinkQRCode] = useState<string | null>();
  const [timeIntervalId, setTimeIntervalId] = useState<any>();
  const [getCalltimeIntervalId, setGetCalltimeIntervalId] = useState<any>();
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceData = useAppSelector(getWorkspace);
  const [isQrConnectfetched, seIsQrConnectfetched] = useState({
    fetched: false,
    success: false,
    name: '',
    profilePic: '',
    phone: '',
  });

  const [warningModal, setWarningModal] = useState({
    open: false,
    heading: '',
    description: '',
    onClick: () => {},
    varient: '',
  });

  const defaultWabaTemplateResponse: WabaTemplateResponse = {
    id: '',
    createdDate: '',
    updatedDate: '',
    workspaceId: '',
    wabaId: '',
    whatsappPhoneNoId: null,
    whatsappPhoneNo: '',
    namespaceId: null,
    userToken: '',
    provider: '',
    sid: null,
    qualityRating: null,
    messageLimit: null,
    isDefault: false,
    active: false,
    status: '',
    displayName: '',
    profilePic: null,
    projectId: '',
    branch: '',
    tag: '',
    esLinkID: null,
    info: null,
    wabaTemplates: [],
    facebookPageId: '',
    fbmId: '',
    catalogueName: '',
    catalogueID: '',
    productsSynced: 0,
    lastSyncedDate: '',
    catalogueStatus: '',
    isCatalogueSyncEnable: false,
    pagination: {
      total: 0,
      page: 0,
      limit: 0,
      totalPages: 0,
    },
    refreshedMessageLimit: null,
    refreshedQualityRating: null,
  };

  const [wabaTemplateList, setWabaTemplateList] =
    useState<WabaTemplateResponse>(defaultWabaTemplateResponse);

  const actionToastData = useAppSelector(getActionToastData);

  const isConnectedUsersListLoading = useMemo(() => {
    return getConnectedUsersDataResponse.isLoading;
  }, []);

  const isFetchQRLoading = useMemo(() => {
    return createLinkUserApiResponse?.isLoading;
  }, [createLinkUserApiResponse]);
  console.log(getConnectedUsersDataResponse?.data, 'isQrConnectfetched');

  const onFetchQR = () => {
    const alreadyExists = getConnectedUsersDataResponse?.data
      ?.filter(
        (user) =>
          user?.provider === 'WAHA' &&
          user?.status === ConnectedUsersStatusEnum.WORKING
      )
      .some((user) => user?.whatsappPhoneNo?.includes(phoneNumber));
    if (alreadyExists) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Error',
          description: 'Account already exists',
          type: MultiToastType.ERROR,
        })
      );
    } else {
      const isQrFetch = getConnectedUsersDataResponse?.data
        ?.filter(
          (user) =>
            (user?.provider === 'WAHA' &&
              user?.status === ConnectedUsersStatusEnum.STARTING) ||
            user?.status === ConnectedUsersStatusEnum.FAILED ||
            user?.status === ConnectedUsersStatusEnum.SCAN_QR_CODE
        )
        ?.some((user) => user?.whatsappPhoneNo?.includes(phoneNumber));

      if (isQrFetch) {
        const wahaId = getConnectedUsersDataResponse?.data?.find((user) =>
          user?.whatsappPhoneNo?.includes(phoneNumber)
        )?.id;
        fetchUpdateWahaQrCodeApi(wahaId);
      } else {
        createLinkUserApi({
          body: {
            workspaceId: workspaceId,
            phoneNumber: appendCountryCode(phoneNumber),
            provider: 'WAHA',
            disableMessageEventWebhooks: false,
          },
          params: {
            sellerWorkspaceId: workspaceId,
          },
        });
      }
      setInputDisabled(true);
      setIsEdit(true);
    }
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

  const fetchContectedUserById = (id) => {
    getConnectedUsersById({
      sellerWorkspaceId: workspaceId,
      id,
    });
  };

  useEffect(() => {
    if (createWabaAccountApiResponse?.isSuccess) {
      setWabaResponse(
        createWabaAccountApiResponse?.data?.waConfigSaved?.displayName ?? ''
      );
      fetchConnectedUsersData();
    }
  }, [createWabaAccountApiResponse]);

  useEffect(() => {
    fetchConnectedUsersData();
  }, []);

  useEffect(() => {
    if (
      deleteWabaAccountApiResponse?.isSuccess &&
      deleteWabaAccountApiResponse?.data?.message ===
        'WaConfig deleted successfully'
    ) {
      fetchConnectedUsersData();
    }
  }, [deleteWabaAccountApiResponse]);

  useEffect(() => {
    if (createLinkUserApiResponse?.isSuccess) {
      fetchConnectedUsersData();
    }
  }, [createLinkUserApiResponse]);

  const fetchUpdateWahaQrCodeApi = (id?: string) => {
    updateWahaQrCode({
      id: id || createLinkUserApiResponse?.data?.waConfigSaved?.id,
      sellerWorkspaceId: workspaceId,
    });
  };

  const updateWahaQrCodeApi = (id?: string, phoneNumber?: string) => {
    if (id) {
      setSelectedWahaId(id);
      setPhoneNumber(phoneNumber?.slice(2));
      setInputDisabled(true);
      setIsEdit(false);
      const interval = setInterval(() => {
        fetchUpdateWahaQrCodeApi(id);
      }, 20000);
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

  const reSyncWhatsappCatalogue = (
    wabaId: string,
    enable: boolean,
    waConfigId: string
  ) => {
    syncWhatsappCatalogueApi({
      body: {
        wabaId: wabaId,
        workspaceId: workspaceId,
        catalogueName:
          getTemplateListDataRefreshResponse?.data?.catalogDetails
            ?.catalogName ?? '',
        waConfigId,
        provider: 'redington',
        isCatalogueSyncEnable: enable,
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };
  const toggleWhatsappCatalogue = (
    waconfigId: string,
    enable: boolean,
    provider: string,
    wabaId: string
  ) => {
    toggleWhatsappCatalogueAPI({
      body: {
        waConfigId: waconfigId,
        workspaceId,
        provider,
        isCatalogueSyncEnable: enable,
        wabaId,
        catalogueName: workspaceData?.spaceName,
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };
  // useEffect(() => {
  //   if (
  //     (isLinkWhatsappOpen &&
  //       createLinkUserApiResponse?.data?.waConfigSaved?.id) ||
  //     updateWahaQrCodeResponse?.data?.qrCode
  //   ) {
  //     clearInterval(getCalltimeIntervalId);
  //     const interval = setInterval(() => {
  //       fetchContectedUserById(
  //         _.isEmpty(selectedWahaId)
  //           ? createLinkUserApiResponse?.data?.waConfigSaved?.id
  //           : selectedWahaId
  //       );
  //     }, 0);
  //     setGetCalltimeIntervalId(interval);
  //     setTimeout(() => {
  //       clearInterval(getCalltimeIntervalId);
  //     }, 0);
  //   }
  // }, [createLinkUserApiResponse, updateWahaQrCodeResponse]);

  const onRefreshTemplate = async (waConfigId: string) => {
    const selectedWaba = getConnectedUsersDataResponse?.data?.find(
      (x) => x?.id === waConfigId
    );
    setWabaTemplateList({
      ...wabaTemplateList,
      provider: selectedWaba?.provider,
      projectId: selectedWaba?.projectId,
      whatsappPhoneNo: selectedWaba?.whatsappPhoneNo,
      messageLimit: selectedWaba?.messageLimit,
      qualityRating: selectedWaba?.qualityRating,
      status: selectedWaba?.status,
      wabaId: selectedWaba?.wabaId,
      isCatalogueSyncEnable: selectedWaba?.isCatalogueSyncEnable,
      id: waConfigId,
    });

    await getTemplateListDataRefresh({
      sellerWorkspaceId: workspaceId,
      payload: {
        waConfigId: waConfigId ?? '',
      },
    });
  };

  const onChangeList = (key: string, val: any) => {
    setWabaTemplateList((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };

  useEffect(() => {
    if (
      getTemplateListDataRefreshResponse &&
      getTemplateListDataRefreshResponse?.isSuccess
    ) {
      setWabaTemplateList({
        ...wabaTemplateList,
        fbmId: getTemplateListDataRefreshResponse?.data?.data?.fbmId,
        refreshedMessageLimit:
          getTemplateListDataRefreshResponse?.data?.data?.messageLimit,
        refreshedQualityRating:
          getTemplateListDataRefreshResponse?.data?.data?.qualityRating,
        facebookPageId:
          getTemplateListDataRefreshResponse?.data?.catalogDetails
            ?.facebookPageId ?? '',
        catalogueName:
          getTemplateListDataRefreshResponse?.data?.catalogDetails
            ?.catalogName ?? '',
        catalogueID:
          getTemplateListDataRefreshResponse?.data?.catalogDetails?.catalogId ??
          '',
        productsSynced:
          getTemplateListDataRefreshResponse?.data?.catalogDetails
            ?.productsCount,
        lastSyncedDate:
          getTemplateListDataRefreshResponse?.data?.catalogDetails
            ?.lastSyncedAt,
        catalogueStatus:
          getTemplateListDataRefreshResponse?.data?.catalogDetails?.status,
      });
    }
  }, [getTemplateListDataRefreshResponse]);
  console.log(isQrConnectfetched, 'isQrConnectfetched');

  useEffect(() => {
    if (!isLinkWhatsappOpen) {
      clearInterval(timeIntervalId);
      clearInterval(getCalltimeIntervalId);
      setSelectedWahaId('');
      setPhoneNumber('');
      // seIsQrConnectfetched({
      //   fetched: false,
      //   success: false,
      //   name: '',
      //   phone: '',
      //   profilePic: '',
      // });
      setWahaLinkQRCode(null);
      setInputDisabled(false);
    }
  }, [isLinkWhatsappOpen]);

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
      }, 200000);
    }
    return () => {
      setTimeIntervalId(timeIntervalId);
    };
  }, [createLinkUserApiResponse]);

  useEffect(() => {
    if (makeWabaAsDefaultResponse?.isSuccess) {
      fetchConnectedUsersData();
      const actionToastContentData = actionToastContent({
        actionPerformed: 'updated',
        entity: 'whatsApp user',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (makeWabaAsDefaultResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Error',
          description: 'Something Went Wrong',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [makeWabaAsDefaultResponse]);

  useEffect(() => {
    if (updateFBMDetailsResponse?.isSuccess) {
      setEditFBM(false);
      (async () => {
        await onRefreshTemplate(wabaTemplateList?.id);
      })();
      dispatch(
        updateActionToastData({
          visibility: true,
          title:
            updateFBMDetailsResponse?.data?.message ??
            'FBM & Page Ids updated successfully',
          description:
            updateFBMDetailsResponse?.data?.message ??
            'FBM & Page Ids updated successfully',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (updateFBMDetailsResponse?.isError) {
      //@ts-ignore
      const errorMsg = updateFBMDetailsResponse?.error?.data?.message ?? '';
      const isFbmIdError = errorMsg?.includes('FBM ID');

      setErrorMsg({
        ...errorMsg,
        ...(isFbmIdError ? { FBMId: errorMsg } : { pageID: errorMsg }),
      });
    }
  }, [updateFBMDetailsResponse]);

  useEffect(() => {
    if (updateCatalogDetailsResponse?.isSuccess) {
      setEditCatalogue(false);
      (async () => {
        await onRefreshTemplate(wabaTemplateList?.id);
      })();
      dispatch(
        updateActionToastData({
          visibility: true,
          title:
            updateCatalogDetailsResponse?.data?.message ??
            'Catalog Details updated successfully',
          description:
            updateCatalogDetailsResponse?.data?.message ??
            'Catalog Details updated successfully',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (updateCatalogDetailsResponse?.isError) {
      setErrorMsg({
        ...errorMsg,
        //@ts-ignore
        catalogueID: updateCatalogDetailsResponse?.error?.data?.message,
      });
    }
  }, [updateCatalogDetailsResponse]);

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
      const actionToastContentData = actionToastContent({
        actionPerformed: 'disconnected',
        entity: 'whatsApp user',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
      fetchConnectedUsersData();
    } else if (DisconnectWahaResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Error',
          description: 'Something Went Wrong',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [DisconnectWahaResponse]);

  useEffect(() => {
    if (createLinkUserApiResponse?.isSuccess) {
      const newUser: CreateLinkApiResponse = createLinkUserApiResponse?.data;
      setWahaLinkQRCode(newUser?.qrCode);
    }
  }, [createLinkUserApiResponse]);

  useEffect(() => {
    if (syncWhatsappCatalogueApiResponse?.isSuccess) {
      setEditCatalogue(false);
      (async () => {
        await onRefreshTemplate(wabaTemplateList?.id);
      })();
      dispatch(
        updateActionToastData({
          visibility: true,
          title:
            syncWhatsappCatalogueApiResponse?.data?.message ??
            'Catalog sync enabled successfully',
          description:
            syncWhatsappCatalogueApiResponse?.data?.message ??
            'Catalog sync enabled successfully',
          type: MultiToastType.SUCCESS,
        })
      );
    }
  }, [syncWhatsappCatalogueApiResponse]);

  useEffect(() => {
    if (deleteUserEntryResonse?.isSuccess && deleteUserEntryResonse?.data) {
      fetchConnectedUsersData();
      const actionToastContentData = actionToastContent({
        actionPerformed: 'deleted',
        entity: 'whatsApp user',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (deleteUserEntryResonse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Error',
          description: 'Something Went Wrong',
          type: MultiToastType.ERROR,
        })
      );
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

  const wabaCloudAccountCatalogColumn = useReactTableCell(
    wabaCloudAccountCatalogConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const handleValidationError = (text, message) => {
    setErrorHandler({ text, message });
  };

  useEffect(() => {
    if (createWabaAccountApiResponse?.isError) {
      setErrorHandler({
        text: 'apiFailure',
        //@ts-ignore
        message: createWabaAccountApiResponse?.error?.data?.message,
      });
    }
  }, [createWabaAccountApiResponse]);

  const handleConnectWabaAccount = () => {
    switch (true) {
      case !wabaAccountDetails?.projectId:
        handleValidationError('projectId', 'Project ID is required.');
        return;

      case !wabaAccountDetails?.email:
        handleValidationError('email', 'Email is required.');
        return;

      case !wabaAccountDetails?.password:
        handleValidationError('password', 'Password is required.');
        return;

      case !wabaAccountDetails?.wabaId:
        handleValidationError('wabaId', 'WABAID is required');
        return;
      case !wabaAccountDetails?.wabaType:
        handleValidationError('wabaType', 'WABA Type is required');
        return;

      default:
      // return;
      // setErrorHandler({
      //   text: 'apiFailure',
      //   message: 'Provided user name or password is incorrect.',
      // });
    }

    createWabaAccountApi({
      body: {
        workspaceId: workspaceId,
        phoneNumber: wabaAccountDetails?.mobileNumber?.toString(),
        password: wabaAccountDetails?.password,
        projectId: wabaAccountDetails?.projectId,
        provider: 'redington',
        email: wabaAccountDetails?.email,
        wabaId: wabaAccountDetails?.wabaId,
        isCoexistence: wabaAccountDetails?.wabaType === 'Co-existence',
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

  const makeWabaAsDefaultApi = (waConfigId: string, active: boolean) => {
    makeWabaAsDefault({
      workspaceId,
      sellerWorkspaceId: workspaceId,
      waConfigId,
      provider: 'redington',
      isDefault: true,
      active,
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
          profilePic: connection?.profilePic,
        });
        clearInterval(timeIntervalId);
        clearInterval(getCalltimeIntervalId);
        fetchConnectedUsersData();
      } else if (connection?.status === ConnectedUsersStatusEnum.FAILED) {
        // seIsQrConnectfetched({
        //   fetched: true,
        //   success: false,
        //   name: connection?.displayName,
        //   phone: connection?.whatsappPhoneNo,
        //   profilePic: connection?.profilePic,
        // });
      }
    }
  }, [getConnectedUsersByIdResponse]);
  useEffect(() => {
    if (syncWhatsappCatalogueApiResponse?.isSuccess) {
      fetchConnectedUsersData();
    }
  }, [syncWhatsappCatalogueApiResponse]);
  useEffect(() => {
    if (toggleWhatsappCatalogueAPIResponse?.isSuccess) {
      if (
        toggleWhatsappCatalogueAPIResponse?.originalArgs?.body
          ?.isCatalogueSyncEnable
      ) {
        syncWhatsappCatalogueApi({
          body: {
            wabaId:
              toggleWhatsappCatalogueAPIResponse?.originalArgs?.body?.wabaId,
            workspaceId: workspaceId,
            catalogueName:
              getTemplateListDataRefreshResponse?.data?.catalogDetails
                ?.catalogName ?? '',
            waConfigId:
              toggleWhatsappCatalogueAPIResponse?.originalArgs?.body.waConfigId,
            provider: 'redington',
            isCatalogueSyncEnable:
              toggleWhatsappCatalogueAPIResponse?.originalArgs?.body
                ?.isCatalogueSyncEnable,
          },
          params: {
            sellerWorkspaceId: workspaceId,
          },
        });
      } else {
        fetchConnectedUsersData();
      }
    }
  }, [toggleWhatsappCatalogueAPIResponse]);

  const onSaveFbm = () => {
    updateFBMDetails({
      body: {
        fbmId: wabaTemplateList?.fbmId,
        pageId: wabaTemplateList?.facebookPageId,
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const onSyncCatalogue = () => {
    syncWhatsappCatalogueApi({
      body: {
        wabaId: wabaTemplateList?.wabaId ?? '',
        workspaceId: workspaceId,
        catalogueName: wabaTemplateList?.catalogueName,
        waConfigId: wabaTemplateList?.id ?? '',
        provider: 'redington',
        isCatalogueSyncEnable: wabaTemplateList?.isCatalogueSyncEnable,
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const onSaveCatalogue = () => {
    updateCatalogDetails({
      body: {
        catalogueName: wabaTemplateList?.catalogueName ?? '',
        catalogId: wabaTemplateList?.catalogueID,
        wabaId: wabaTemplateList?.wabaId ?? '',
        waConfigId: wabaTemplateList?.id ?? '',
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const apiResponseData = {
    fbmId: getTemplateListDataRefreshResponse?.data?.data?.fbmId ?? '',
    facebookPageId:
      getTemplateListDataRefreshResponse?.data?.catalogDetails
        ?.facebookPageId ?? '',
    catalogueName:
      getTemplateListDataRefreshResponse?.data?.catalogDetails?.catalogName ??
      '',
    catalogueID:
      getTemplateListDataRefreshResponse?.data?.catalogDetails?.catalogId ?? '',
    productsSynced: `${getTemplateListDataRefreshResponse?.data?.catalogDetails?.productsCount}`,
    lastSyncedDate:
      getTemplateListDataRefreshResponse?.data?.catalogDetails?.lastSyncedAt ??
      '',
    catalogueStatus:
      getTemplateListDataRefreshResponse?.data?.catalogDetails?.status ?? '',
    isCoexistence:
      getTemplateListDataRefreshResponse?.data?.data?.isCoexistence,
    wabaId: getTemplateListDataRefreshResponse?.data?.data?.wabaId ?? '',
    displayName:
      getTemplateListDataRefreshResponse?.data?.data?.displayName ?? '',
  };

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
    isDataLoading:
      getConnectedUsersDataResponse?.isLoading ||
      getConnectedUsersDataResponse?.isUninitialized,
    wahaColumns,
    wabaColumns,
    wabaCloudAccountCatalogColumn,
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
    isQrConnectfetched,
    seIsQrConnectfetched,
    wabaResponse,
    warningModal,
    setWarningModal,
    actionToastData,
    errorHandler,
    setErrorHandler,
    deleteWabaAccountApi,
    deleteWabaAccountApiResponse,
    reSyncWhatsappCatalogue,
    toggleWhatsappCatalogue,
    onRefreshTemplate,
    apiResponseData,
    onChangeList,
    wabaTemplateList,
    editFBM,
    setEditFBM,
    editCatalogue,
    setEditCatalogue,
    errorMsg,
    setErrorMsg,
    onSyncCatalogue,
    onSaveCatalogue,
    onSaveFbm,
    isFbmLoading: updateFBMDetailsResponse?.isLoading,
    isCatalogueSyncLoading: syncWhatsappCatalogueApiResponse?.isLoading,
    isListDataLoading:
      getTemplateListDataRefreshResponse?.isLoading ||
      getTemplateListDataRefreshResponse?.isUninitialized,
  };
};
