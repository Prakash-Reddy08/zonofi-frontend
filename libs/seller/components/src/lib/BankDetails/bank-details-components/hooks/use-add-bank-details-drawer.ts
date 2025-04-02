import {
  getUserId,
  getWorkspaceId,
  PaymentNotificationtype,
  useAppSelector,
  useCreateBankAccountMutation,
  useCreateUpiIdMutation,
  useLazyGetAllLocationsQuery,
  useLazyGetOneAccountQuery,
  useLazyGetUserV2Query,
  useLazyHealthApiQuery,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import {
  AddBankDetailsErrors,
  AddUpiIdsErrors,
  BankDetails,
  BankDetailsState,
  CFAOption,
  ToastMsg,
  ToastType,
  UpiIds,
  ValidationResult,
} from '../common/interface';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getDocumentAsync, SHARED_SVGS } from '@zonofi/shared';
import { UploadToS3 } from '@zonofi/common';

const addBankDetailsDataInitialState: BankDetails = {
  accountHolderName: '',
  accountNumber: '',
  confirmAccountNumber: '',
  IFSCCode: '',
  bankName: '',
  // isDefaultBankAccount: false,
  paymentNotificationtype: null,
  cfa: {
    name: 'ALL',
    label: 'ALL',
  },
};

const addUpiIdsDataInitialState: UpiIds = {
  qrCodeImage: null,
  upiId: '',
  upiAccountHolderName: '',
  mobileNo: '',
  // isDefaultUpi: false,
  paymentNotificationtype: null,
  cfa: {
    name: 'ALL',
    label: 'ALL',
  },
  qrCodeUrl: '',
};

const validationResultInitialState: ValidationResult = {
  error: '',
  success: true,
};

const addBankDetailsErrorsInitialState: AddBankDetailsErrors = {
  accountHolderName: validationResultInitialState,
  accountNumber: validationResultInitialState,
  confirmAccountNumber: validationResultInitialState,
  IFSCCode: validationResultInitialState,
  bankName: validationResultInitialState,
  // isDefaultBankAccount: validationResultInitialState,
  paymentNotificationtype: validationResultInitialState,
};

const addUpiIdsErrorsInitialState: AddUpiIdsErrors = {
  qrCodeImage: validationResultInitialState,
  upiId: validationResultInitialState,
  upiAccountHolderName: validationResultInitialState,
  mobileNo: validationResultInitialState,
  // isDefaultUpi: validationResultInitialState,
  paymentNotificationtype: validationResultInitialState,
};

const bankDetailsInitialState: BankDetailsState = {
  drawerOpen: false,
  isDropdownOpen: false,
  showToastMessage: false,
  toastMessage: '',
  companyName: '',
  addBankDetailsDrawerOpen: false,
  addBankAccountDrawerOpen: true,
  addBankDetailsData: addBankDetailsDataInitialState,
  addBankDetailsErrors: addBankDetailsErrorsInitialState,
  isAddBankAccountAllowed: false,
  addUpiIdDrawerOpen: false,
  addUpiIdsData: addUpiIdsDataInitialState,
  addUpiIdsErrors: addUpiIdsErrorsInitialState,
  isAddUpiIdAllowed: false,
  isAdditionSuccess: true,
};

interface useAddBankDetailsDrawerProps {
  open: boolean;
  setSuccessToast: React.Dispatch<
    React.SetStateAction<{
      toastMessage: string;
      isSuccess: boolean;
    }>
  >;
  editDetails: {
    id: string;
    editType: 'bankAccount' | 'upiId';
  };
  onSubmit: () => void;
  closeDrawer: () => void;
}

export const useAddBankDetailsDrawer = ({
  open,
  editDetails,
  setSuccessToast,
  onSubmit,
  closeDrawer,
}: useAddBankDetailsDrawerProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const userId = useAppSelector(getUserId);
  const [createBankAccountReq, createBankAccountRes] =
    useCreateBankAccountMutation();
  const [getUserReq, getUserRes] = useLazyGetUserV2Query();
  const [createUpiIdReq, createUpiIdRes] = useCreateUpiIdMutation();
  const [cfaRequest, cfaResponse] = useLazyGetAllLocationsQuery();
  const [getOneAccountReq, getOneAccountRes] = useLazyGetOneAccountQuery();
  const [healthReq, healthRes] = useLazyHealthApiQuery();
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();

  const [bankDetailsState, setBankDetailsState] = useState<BankDetailsState>(
    bankDetailsInitialState
  );
  const [cfaOptions, setCfaOptions] = useState<CFAOption[]>([]);
  const [selectedCfaOption, setSelectedCfaOption] = useState<CFAOption>({
    name: 'All CFAs',
    label: 'ALL',
  });
  const [changedBankDetails, setChangedBankDetails] = useState<BankDetails>({});
  const [changedUpiIdDetails, setChangedUpiIdDetails] = useState<UpiIds>({});
  const [selectedItem, setSelectedItem] = useState<string>('Bank Account');
  const [toastMsg, setToastMsg] = useState<ToastMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
    extraComponents: null,
  });

  const uploadFileToS3 = async (id: string) => {
    try {
      const file = bankDetailsState?.addUpiIdsData?.qrCodeImage;
      const response = await uploadDocument({
        workspaceId: workspaceId,
        documentType: 'payment',
        entityId: id,
        mimeType: file?.file?.type,
        subType: 'qr_code',
      }).unwrap();

      await UploadToS3(response?.presignedUrl, {
        uri: file?.uri.toString(),
        type: file?.file?.type,
      });
      const urlObject = new URL(response?.presignedUrl);

      await createUpiIdReq({
        body: {
          workspaceId: workspaceId,
          id: id,
          docs: urlObject?.pathname?.substring(1),
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    } catch (error) {
      console.error('Error uploading file:', error);
    }
  };

  const togglePaymentAdvise = (
    currentType: PaymentNotificationtype
  ): PaymentNotificationtype | null => {
    if (currentType === PaymentNotificationtype.GeneratePaymentNotification)
      return null;
    if (currentType === PaymentNotificationtype.PaymentReminders)
      return PaymentNotificationtype.All;
    if (currentType === PaymentNotificationtype.All)
      return PaymentNotificationtype.PaymentReminders;
    return PaymentNotificationtype.GeneratePaymentNotification;
  };

  const togglePaymentReminder = (
    currentType: PaymentNotificationtype
  ): PaymentNotificationtype | null => {
    if (currentType === PaymentNotificationtype.PaymentReminders) return null;
    if (currentType === PaymentNotificationtype.GeneratePaymentNotification)
      return PaymentNotificationtype.All;
    if (currentType === PaymentNotificationtype.All)
      return PaymentNotificationtype.GeneratePaymentNotification;
    return PaymentNotificationtype.PaymentReminders;
  };

  const paymentAdviseClick = () => {
    if (bankDetailsState.addBankAccountDrawerOpen) {
      handleBankDetailsChange(
        'paymentNotificationtype',
        togglePaymentAdvise(
          bankDetailsState.addBankDetailsData.paymentNotificationtype
        )
      );
    }

    if (bankDetailsState.addUpiIdDrawerOpen) {
      handleUpiIdsChange(
        'paymentNotificationtype',
        togglePaymentAdvise(
          bankDetailsState.addUpiIdsData.paymentNotificationtype
        )
      );
    }
  };

  const paymentReminderClick = () => {
    if (bankDetailsState.addBankAccountDrawerOpen) {
      handleBankDetailsChange(
        'paymentNotificationtype',
        togglePaymentReminder(
          bankDetailsState.addBankDetailsData.paymentNotificationtype
        )
      );
    }

    if (bankDetailsState.addUpiIdDrawerOpen) {
      handleUpiIdsChange(
        'paymentNotificationtype',
        togglePaymentReminder(
          bankDetailsState.addUpiIdsData.paymentNotificationtype
        )
      );
    }
  };

  const onDetailsChange = useCallback(
    (updates: Partial<BankDetailsState>) => {
      setBankDetailsState((prev) => ({
        ...prev,
        ...updates,
      }));
    },
    [setBankDetailsState]
  );

  const getCFAList = useCallback(() => {
    cfaRequest({ workspaceId: workspaceId });
  }, [workspaceId, cfaRequest]);

  const onDropdownClick = () => {
    setBankDetailsState((prev) => {
      return {
        ...prev,
        isDropdownOpen: !bankDetailsState.isDropdownOpen,
      };
    });
  };

  const closeDropdown = () => {
    onDetailsChange({ isDropdownOpen: false });
  };

  const onAddBankAccountClick = useCallback(() => {
    onDetailsChange({
      addBankAccountDrawerOpen: true,
      addUpiIdDrawerOpen: false,
      isDropdownOpen: false,
      addUpiIdsData: addUpiIdsDataInitialState,
    });
    setSelectedItem('Bank Account');
  }, [onDetailsChange]);

  const onAddUpiIdClick = useCallback(() => {
    onDetailsChange({
      addUpiIdDrawerOpen: true,
      addBankAccountDrawerOpen: false,
      isDropdownOpen: false,
      addBankDetailsData: addBankDetailsDataInitialState,
    });
    setSelectedItem('UPI ID');
  }, [onDetailsChange]);

  const onCloseAddBankDetailsDrawer = () => {
    onDetailsChange({
      drawerOpen: false,
      addBankDetailsDrawerOpen: false,
      addBankAccountDrawerOpen: true,
      addUpiIdDrawerOpen: false,
      addBankDetailsData: addBankDetailsDataInitialState,
      addUpiIdsData: addUpiIdsDataInitialState,
    });
  };

  const validationRules: Record<
    string,
    (value: any, state: typeof bankDetailsState) => ValidationResult
  > = {
    accountHolderName: (val) => ({
      error: 'Account Holder Name Required',
      success: val.length > 0,
    }),
    accountNumber: (val) => ({
      error: 'Account Number Required',
      success: val.length > 0,
    }),
    confirmAccountNumber: (val, state) => ({
      error: 'Account Number is not matching',
      success: val.length > 0 && val === state.addBankDetailsData.accountNumber,
    }),
    IFSCCode: (val) => ({
      error: 'IFSC Code required',
      success: val.length > 0,
    }),
    bankName: (val) => ({
      error: 'Bank Name Required',
      success: val.length > 0,
    }),
    upiId: (val) => ({
      error: 'UPI ID Required',
      success: val.length > 0,
    }),
    upiAccountHolderName: (val) => ({
      error: 'UPI Account Holder Name Required',
      success: val.length > 0,
    }),
    mobileNo: (val) => ({
      error:
        val.length === 0 ? 'Phone Number Required' : 'Invalid Phone Number',
      success: val.length === 10,
    }),
    qrCodeImage: (_, state) => ({
      error: 'QR Code Image Required',
      success: Boolean(state.addUpiIdsData.qrCodeImage),
    }),
  };

  const handleBankDetailsChange = (field: keyof BankDetails, value: any) => {
    const validationResult = validationRules[field]?.(
      value,
      bankDetailsState
    ) || { error: '', success: true };
    setBankDetailsState((prev) => ({
      ...prev,
      addBankDetailsData: {
        ...prev.addBankDetailsData,
        [field]: value,
      },
      addBankDetailsErrors: {
        ...prev.addBankDetailsErrors,
        [field]: validationResult,
      },
    }));
    if (value !== getOneAccountRes?.data?.[field]) {
      setChangedBankDetails((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const handleUpiIdsChange = (
    field: keyof UpiIds,
    value: File | string | boolean
  ) => {
    const validationResult = validationRules[field]?.(
      value,
      bankDetailsState
    ) || { error: '', success: true };
    setBankDetailsState((prev) => ({
      ...prev,
      addUpiIdsData: {
        ...prev.addUpiIdsData,
        [field]: value,
      },
      addUpiIdsErrors: {
        ...prev.addUpiIdsErrors,
        [field]: validationResult,
      },
    }));
    if (value !== getOneAccountRes?.data?.[field]) {
      setChangedUpiIdDetails((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const onAddBankDetails = () => {
    let hasErrors = false;
    if (bankDetailsState.addBankAccountDrawerOpen) {
      Object.entries(bankDetailsState.addBankDetailsData).forEach(
        ([key, value]) => {
          const validationResult = validationRules[key]?.(
            value,
            bankDetailsState
          ) || { error: '', success: true };

          setBankDetailsState((prev) => ({
            ...prev,
            addBankDetailsErrors: {
              ...prev.addBankDetailsErrors,
              [key]: validationResult,
            },
          }));
          if (!validationResult.success) {
            hasErrors = true;
          }
        }
      );
    }
    if (bankDetailsState.addUpiIdDrawerOpen) {
      Object.entries(bankDetailsState.addUpiIdsData).forEach(([key, value]) => {
        const validationResult = validationRules[key]?.(
          value,
          bankDetailsState
        ) || { error: '', success: true };

        setBankDetailsState((prev) => ({
          ...prev,
          addUpiIdsErrors: {
            ...prev.addUpiIdsErrors,
            [key]: validationResult,
          },
        }));
        if (!validationResult.success) {
          hasErrors = true;
        }
      });
    }
    if (!hasErrors) {
      if (editDetails?.id) {
        if (bankDetailsState.addBankAccountDrawerOpen) {
          createBankAccountReq({
            params: { sellerWorkspaceId: workspaceId },
            body: {
              id: editDetails?.id,
              workspaceId: workspaceId,
              ...changedBankDetails,
              cfaCode: changedBankDetails?.cfa?.name,
            },
          }).unwrap();
          healthReq({
            params: { sellerWorkspaceId: workspaceId, mode: 'BANK' },
          });
        }

        if (bankDetailsState.addUpiIdDrawerOpen) {
          createUpiIdReq({
            body: {
              id: editDetails?.id,
              workspaceId: workspaceId,
              ...changedUpiIdDetails,
              cfaCode: changedUpiIdDetails?.cfa?.name,
            },
            params: { sellerWorkspaceId: workspaceId },
          }).unwrap();
          healthReq({
            params: { sellerWorkspaceId: workspaceId, mode: 'UPI' },
          });
        }
      } else {
        if (bankDetailsState.addBankAccountDrawerOpen) {
          createBankAccountReq({
            params: { sellerWorkspaceId: workspaceId },
            body: {
              accountHolderName:
                bankDetailsState.addBankDetailsData.accountHolderName,
              accountNumber: bankDetailsState.addBankDetailsData.accountNumber,
              IFSCCode: bankDetailsState.addBankDetailsData.IFSCCode,
              // isDefault:
              //   bankDetailsState.addBankDetailsData.isDefaultBankAccount,
              bankName: bankDetailsState.addBankDetailsData.bankName,
              cfaCode: bankDetailsState.addBankDetailsData.cfa.name,
              paymentNotificationtype:
                bankDetailsState.addBankDetailsData.paymentNotificationtype,
              workspaceId: workspaceId,
              createdBy: userId,
            },
          }).unwrap();
          healthReq({
            params: { sellerWorkspaceId: workspaceId, mode: 'BANK' },
          });
        }

        if (bankDetailsState.addUpiIdDrawerOpen) {
          createUpiIdReq({
            body: {
              workspaceId: workspaceId,
              upiId: bankDetailsState.addUpiIdsData.upiId,
              mobileNo: bankDetailsState.addUpiIdsData.mobileNo,
              upiAccountHolderName:
                bankDetailsState.addUpiIdsData.upiAccountHolderName,
              // isDefault: bankDetailsState.addUpiIdsData.isDefaultUpi,
              cfaCode: bankDetailsState.addUpiIdsData.cfa.name,
              paymentNotificationtype:
                bankDetailsState.addUpiIdsData.paymentNotificationtype,
              createdBy: userId,
            },
            params: { sellerWorkspaceId: workspaceId },
          }).unwrap();
          healthReq({
            params: { sellerWorkspaceId: workspaceId, mode: 'UPI' },
          });
        }
      }
    }
  };

  const onQRCodeImageUpload = () => {
    getDocumentAsync({ type: 'image/jpeg, image/png, image/jpg' }).then(
      (result) => {
        if (result) {
          const file = result?.output?.[0];
          setBankDetailsState((prev) => ({
            ...prev,
            addUpiIdsData: {
              ...prev.addUpiIdsData,
              qrCodeImage: file,
            },
          }));
        }
      }
    );
  };

  const dropdownItems = useMemo(
    () => [
      {
        icon: SHARED_SVGS.BankAccount,
        text: 'Bank Account',
        onClick: onAddBankAccountClick,
      },
      {
        icon: SHARED_SVGS.Upi,
        text: 'UPI ID',
        onClick: onAddUpiIdClick,
      },
    ],
    [onAddBankAccountClick, onAddUpiIdClick]
  );

  useEffect(() => {
    console.log('bankDetailsState: ', bankDetailsState);
  }, [bankDetailsState]);

  useEffect(() => {
    if (createBankAccountRes?.isError) {
      setBankDetailsState((prev) => ({
        ...prev,
        addBankDetailsErrors: {
          ...prev.addBankDetailsErrors,
          paymentNotificationtype: {
            error: 'Settings already applied',
            success: false,
          },
        },
      }));
    }
    if (createUpiIdRes?.isError) {
      setBankDetailsState((prev) => ({
        ...prev,
        addUpiIdsErrors: {
          ...prev.addUpiIdsErrors,
          paymentNotificationtype: {
            error: 'Settings already applied',
            success: false,
          },
        },
      }));
    }
  }, [createBankAccountRes, createUpiIdRes]);

  useEffect(() => {
    getCFAList();
  }, [getCFAList, workspaceId]);

  useEffect(() => {
    if (open) {
      if (editDetails?.editType === 'bankAccount') {
        onDetailsChange({
          addBankAccountDrawerOpen: true,
          addUpiIdDrawerOpen: false,
        });
      } else if (editDetails?.editType === 'upiId') {
        onDetailsChange({
          addBankAccountDrawerOpen: false,
          addUpiIdDrawerOpen: true,
        });
      }
      onDetailsChange({
        drawerOpen: true,
      });
    } else {
      onDetailsChange({
        drawerOpen: false,
      });
    }
  }, [open]);

  useEffect(() => {
    if (cfaResponse?.isSuccess) {
      const allOption: CFAOption = { name: 'All CFAs', label: 'ALL' };
      const options = cfaResponse?.data?.cfas.map((cfa) => {
        return {
          name: cfa?.fulfillmentLocationCode,
          label: cfa?.supplierName,
        };
      });
      const optionsWithAll = [allOption, ...options];
      setCfaOptions(optionsWithAll);
    }
  }, [cfaResponse]);

  useEffect(() => {
    if (editDetails?.id) {
      getOneAccountReq({
        params: {
          sellerWorkspaceId: workspaceId,
          id: editDetails?.id,
        },
      });
    }
  }, [workspaceId, editDetails, getOneAccountReq]);

  useEffect(() => {
    if (getOneAccountRes?.isSuccess) {
      if (editDetails?.editType === 'bankAccount') {
        setSelectedItem('Bank Account');
        const editData = {
          accountHolderName: getOneAccountRes?.data?.accountHolderName || '',
          accountNumber: getOneAccountRes?.data?.accountNumber || '',
          confirmAccountNumber: getOneAccountRes?.data?.accountNumber || '',
          IFSCCode: getOneAccountRes?.data?.IFSCCode || '',
          bankName: getOneAccountRes?.data?.bankName || '',
          // isDefaultBankAccount: getOneAccountRes?.data?.isDefault || false,
          cfa: {
            name: getOneAccountRes?.data?.cfaCode || 'ALL',
            label:
              getOneAccountRes?.data?.fulfillmentLocation?.supplierName ||
              'ALL',
          },
          paymentNotificationtype:
            getOneAccountRes?.data?.paymentNotificationtype,
        };
        onDetailsChange({
          addBankAccountDrawerOpen: editDetails.editType === 'bankAccount',
          addUpiIdDrawerOpen: false,
          addBankDetailsData: { ...editData },
        });
      }
      if (editDetails?.editType === 'upiId') {
        setSelectedItem('UPI ID');
        const editData = {
          upiId: getOneAccountRes?.data?.upiId || '',
          mobileNo: getOneAccountRes?.data?.mobileNo || '',
          upiAccountHolderName:
            getOneAccountRes?.data?.upiAccountHolderName || '',
          // isDefaultUpi: getOneAccountRes?.data?.isDefault || false,
          cfa: {
            name: getOneAccountRes?.data?.cfaCode || 'ALL',
            label:
              getOneAccountRes?.data?.fulfillmentLocation?.supplierName ||
              'ALL',
          },
          paymentNotificationtype:
            getOneAccountRes?.data?.paymentNotificationtype,
          qrCodeUrl: getOneAccountRes?.data?.docs,
        };
        onDetailsChange({
          addBankAccountDrawerOpen: false,
          addUpiIdDrawerOpen: editDetails.editType === 'upiId',
          addUpiIdsData: { ...editData },
        });
      }
    }
  }, [getOneAccountRes]);

  useEffect(() => {
    setBankDetailsState((prev) => {
      const { addUpiIdsData } = prev;
      const addBankDetailsData = bankDetailsState.addBankDetailsData;

      return {
        ...prev,
        isAddBankAccountAllowed:
          Boolean(addBankDetailsData.accountHolderName?.trim()) &&
          Boolean(addBankDetailsData.accountNumber?.trim()) &&
          addBankDetailsData.accountNumber ===
            addBankDetailsData.confirmAccountNumber &&
          Boolean(addBankDetailsData.IFSCCode?.trim()) &&
          Boolean(addBankDetailsData.bankName?.trim()),

        isAddUpiIdAllowed:
          Boolean(addUpiIdsData.upiId?.trim()) &&
          Boolean(addUpiIdsData.upiAccountHolderName?.trim()) &&
          Boolean(addUpiIdsData.mobileNo?.trim()),
      };
    });
  }, [
    bankDetailsState.addBankDetailsData.accountHolderName,
    bankDetailsState.addBankDetailsData.accountNumber,
    bankDetailsState.addBankDetailsData.IFSCCode,
    bankDetailsState.addBankDetailsData.bankName,
    bankDetailsState.addUpiIdsData.qrCodeImage,
    bankDetailsState.addUpiIdsData.upiId,
    bankDetailsState.addUpiIdsData.upiAccountHolderName,
    bankDetailsState.addUpiIdsData.mobileNo,
    bankDetailsState.addBankDetailsData,
  ]);

  useEffect(() => {
    if (createBankAccountRes?.isSuccess) {
      setSuccessToast?.({
        toastMessage: editDetails?.id
          ? 'Bank Account Updated Successfully'
          : 'Bank Account Added Successfully',
        isSuccess: true,
      });
      onSubmit();
      closeDrawer();
      onCloseAddBankDetailsDrawer();
    } else if (
      createBankAccountRes?.isError ||
      createBankAccountRes?.isSuccess
    ) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: (createBankAccountRes?.error as any)?.data?.message,
        title: 'WARNING',
      });
    }
  }, [createBankAccountRes, editDetails]);

  useEffect(() => {
    if (createUpiIdRes?.isSuccess) {
      uploadFileToS3(createUpiIdRes?.data?.id);
      setSuccessToast({
        toastMessage: editDetails?.id
          ? 'UPI ID Updated Successfully'
          : 'UPI ID Added Successfully',
        isSuccess: true,
      });
      onSubmit();
      closeDrawer();
      onCloseAddBankDetailsDrawer();
    } else if (createUpiIdRes?.isError || createUpiIdRes?.isSuccess) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: (createUpiIdRes?.error as any)?.data?.message,
        title: 'WARNING',
      });
    }
  }, [createUpiIdRes, healthRes, editDetails]);

  useEffect(() => {
    if (bankDetailsState.showToastMessage) {
      const timer = setTimeout(() => {
        setBankDetailsState((prev) => ({
          ...prev,
          showToastMessage: false,
        }));
      }, 2000);

      return () => clearTimeout(timer);
    }
    return undefined;
  }, [bankDetailsState.showToastMessage]);

  useEffect(() => {
    getUserReq({
      sellerWorkspaceId: workspaceId,
    });
    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        onAddBankDetails();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (getUserRes?.isSuccess) {
      onDetailsChange({ companyName: getUserRes?.data?.firstName });
    }
  }, [getUserRes]);

  return {
    drawerOpen: bankDetailsState.drawerOpen,
    dropdownItems,
    closeDropdown,
    selectedItem,
    setSelectedItem,
    onDropdownClick,
    companyName: bankDetailsState.companyName,
    isDropdownOpen: bankDetailsState.isDropdownOpen,
    addBankDetailsDrawerOpen: bankDetailsState.addBankDetailsDrawerOpen,
    addBankAccountDrawerOpen: bankDetailsState.addBankAccountDrawerOpen,
    handleBankDetailsChange,
    onCloseAddBankDetailsDrawer,
    isAddBankDetailsAllowed:
      bankDetailsState.isAddBankAccountAllowed ||
      bankDetailsState.isAddUpiIdAllowed,
    onAddBankDetails,
    addBankDetailsData: bankDetailsState.addBankDetailsData,
    addBankDetailsErrors: bankDetailsState.addBankDetailsErrors,
    addUpiIdDrawerOpen: bankDetailsState.addUpiIdDrawerOpen,
    handleUpiIdsChange,
    onQRCodeImageUpload,
    addUpiIdsData: bankDetailsState.addUpiIdsData,
    addUpiIdsErrors: bankDetailsState.addUpiIdsErrors,
    paymentAdviseClick,
    paymentReminderClick,
    cfaOptions,
    selectedCfaOption,
    setSelectedCfaOption,
    setToastMsg,
    toastMsg,
  };
};
