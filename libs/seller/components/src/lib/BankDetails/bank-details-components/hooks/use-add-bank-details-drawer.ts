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
  ifscCode: '',
  bankName: '',
  // isDefaultBankAccount: false,
  notificationType: null,
  cfa: {
    name: 'ALL',
    label: 'ALL',
  },
};

const addUpiIdsDataInitialState: UpiIds = {
  qrCodeImage: null,
  upiId: '',
  upiHolderName: '',
  phoneNumber: '',
  // isDefaultUpi: false,
  notificationType: null,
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
  ifscCode: validationResultInitialState,
  bankName: validationResultInitialState,
  // isDefaultBankAccount: validationResultInitialState,
};

const addUpiIdsErrorsInitialState: AddUpiIdsErrors = {
  qrCodeImage: validationResultInitialState,
  upiId: validationResultInitialState,
  upiHolderName: validationResultInitialState,
  phoneNumber: validationResultInitialState,
  // isDefaultUpi: validationResultInitialState,
};

const bankDetailsInitialState: BankDetailsState = {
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
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();

  const [bankDetailsState, setBankDetailsState] = useState<BankDetailsState>(
    bankDetailsInitialState
  );
  const [cfaOptions, setCfaOptions] = useState<CFAOption[]>([]);
  const [selectedCfaOption, setSelectedCfaOption] = useState<CFAOption>({
    name: 'All CFAs',
    label: 'ALL',
  });
  const [selectedItem, setSelectedItem] = useState<string>('Bank Account');
  const [isPaymentAdviseChecked, setIsPaymentAdviseChecked] =
    useState<boolean>(false);
  const [isPaymentRemindersChecked, setIsPaymentRemindersChecked] =
    useState<boolean>(false);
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

  const paymentAdviseClick = () => {
    setIsPaymentAdviseChecked(!isPaymentAdviseChecked);

    if (bankDetailsState.addBankAccountDrawerOpen) {
      if (
        bankDetailsState.addBankDetailsData.notificationType ===
        PaymentNotificationtype.GeneratePaymentNotification
      ) {
        handleBankDetailsChange('notificationType', null);
      } else if (
        bankDetailsState.addBankDetailsData.notificationType ===
        PaymentNotificationtype.PaymentReminders
      ) {
        handleBankDetailsChange(
          'notificationType',
          PaymentNotificationtype.All
        );
      } else if (
        bankDetailsState.addBankDetailsData.notificationType ===
        PaymentNotificationtype.All
      ) {
        handleBankDetailsChange(
          'notificationType',
          PaymentNotificationtype.PaymentReminders
        );
      } else {
        handleBankDetailsChange(
          'notificationType',
          PaymentNotificationtype.GeneratePaymentNotification
        );
      }
    }

    if (bankDetailsState.addUpiIdDrawerOpen) {
      if (
        bankDetailsState.addUpiIdsData.notificationType ===
        PaymentNotificationtype.GeneratePaymentNotification
      ) {
        handleUpiIdsChange('notificationType', null);
      } else if (
        bankDetailsState.addUpiIdsData.notificationType ===
        PaymentNotificationtype.PaymentReminders
      ) {
        handleUpiIdsChange('notificationType', PaymentNotificationtype.All);
      } else if (
        bankDetailsState.addUpiIdsData.notificationType ===
        PaymentNotificationtype.All
      ) {
        handleUpiIdsChange(
          'notificationType',
          PaymentNotificationtype.PaymentReminders
        );
      } else {
        handleUpiIdsChange(
          'notificationType',
          PaymentNotificationtype.GeneratePaymentNotification
        );
      }
    }
  };

  const paymentReminderClick = () => {
    setIsPaymentRemindersChecked(!isPaymentRemindersChecked);

    if (bankDetailsState.addBankAccountDrawerOpen) {
      if (
        bankDetailsState.addBankDetailsData.notificationType ===
        PaymentNotificationtype.PaymentReminders
      ) {
        handleBankDetailsChange('notificationType', null);
      } else if (
        bankDetailsState.addBankDetailsData.notificationType ===
        PaymentNotificationtype.GeneratePaymentNotification
      ) {
        handleBankDetailsChange(
          'notificationType',
          PaymentNotificationtype.All
        );
      } else if (
        bankDetailsState.addBankDetailsData.notificationType ===
        PaymentNotificationtype.All
      ) {
        handleBankDetailsChange(
          'notificationType',
          PaymentNotificationtype.GeneratePaymentNotification
        );
      } else {
        handleBankDetailsChange(
          'notificationType',
          PaymentNotificationtype.PaymentReminders
        );
      }
    }

    if (bankDetailsState.addUpiIdDrawerOpen) {
      if (
        bankDetailsState.addUpiIdsData.notificationType ===
        PaymentNotificationtype.PaymentReminders
      ) {
        handleUpiIdsChange('notificationType', null);
      } else if (
        bankDetailsState.addUpiIdsData.notificationType ===
        PaymentNotificationtype.GeneratePaymentNotification
      ) {
        handleUpiIdsChange('notificationType', PaymentNotificationtype.All);
      } else if (
        bankDetailsState.addUpiIdsData.notificationType ===
        PaymentNotificationtype.All
      ) {
        handleUpiIdsChange(
          'notificationType',
          PaymentNotificationtype.GeneratePaymentNotification
        );
      } else {
        handleUpiIdsChange(
          'notificationType',
          PaymentNotificationtype.PaymentReminders
        );
      }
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
    ifscCode: (val) => ({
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
    upiHolderName: (val) => ({
      error: 'UPI Account Holder Name Required',
      success: val.length > 0,
    }),
    phoneNumber: (val) => ({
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
              accountHolderName:
                bankDetailsState.addBankDetailsData.accountHolderName,
              accountNumber: bankDetailsState.addBankDetailsData.accountNumber,
              IFSCCode: bankDetailsState.addBankDetailsData.ifscCode,
              // isDefault:
              //   bankDetailsState.addBankDetailsData.isDefaultBankAccount,
              bankName: bankDetailsState.addBankDetailsData.bankName,
              cfaCode: bankDetailsState.addBankDetailsData.cfa.name,
              paymentNotificationtype:
                bankDetailsState.addBankDetailsData.notificationType,
              workspaceId: workspaceId,
            },
          }).unwrap(); // Ensure we get a resolved promise
        }

        if (bankDetailsState.addUpiIdDrawerOpen) {
          createUpiIdReq({
            body: {
              id: editDetails?.id,
              workspaceId: workspaceId,
              upiId: bankDetailsState.addUpiIdsData.upiId,
              mobileNo: bankDetailsState.addUpiIdsData.phoneNumber,
              upiAccountHolderName:
                bankDetailsState.addUpiIdsData.upiHolderName,
              // isDefault: bankDetailsState.addUpiIdsData.isDefaultUpi,
              cfaCode: bankDetailsState.addUpiIdsData.cfa.name,
              paymentNotificationtype:
                bankDetailsState.addUpiIdsData.notificationType,
            },
            params: { sellerWorkspaceId: workspaceId },
          }).unwrap();
        }
      } else {
        if (bankDetailsState.addBankAccountDrawerOpen) {
          createBankAccountReq({
            params: { sellerWorkspaceId: workspaceId },
            body: {
              accountHolderName:
                bankDetailsState.addBankDetailsData.accountHolderName,
              accountNumber: bankDetailsState.addBankDetailsData.accountNumber,
              IFSCCode: bankDetailsState.addBankDetailsData.ifscCode,
              // isDefault:
              //   bankDetailsState.addBankDetailsData.isDefaultBankAccount,
              bankName: bankDetailsState.addBankDetailsData.bankName,
              cfaCode: bankDetailsState.addBankDetailsData.cfa.name,
              paymentNotificationtype:
                bankDetailsState.addBankDetailsData.notificationType,
              workspaceId: workspaceId,
              createdBy: userId,
            },
          }).unwrap();
        }

        if (bankDetailsState.addUpiIdDrawerOpen) {
          createUpiIdReq({
            body: {
              workspaceId: workspaceId,
              upiId: bankDetailsState.addUpiIdsData.upiId,
              mobileNo: bankDetailsState.addUpiIdsData.phoneNumber,
              upiAccountHolderName:
                bankDetailsState.addUpiIdsData.upiHolderName,
              // isDefault: bankDetailsState.addUpiIdsData.isDefaultUpi,
              cfaCode: bankDetailsState.addUpiIdsData.cfa.name,
              paymentNotificationtype:
                bankDetailsState.addUpiIdsData.notificationType,
              createdBy: userId,
            },
            params: { sellerWorkspaceId: workspaceId },
          }).unwrap();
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
    getCFAList();
  }, [getCFAList, workspaceId]);

  useEffect(() => {
    console.log('bankDetailsState: ', bankDetailsState);
  }, [bankDetailsState]);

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
          ifscCode: getOneAccountRes?.data?.IFSCCode || '',
          bankName: getOneAccountRes?.data?.bankName || '',
          // isDefaultBankAccount: getOneAccountRes?.data?.isDefault || false,
          cfa: {
            name: getOneAccountRes?.data?.cfaCode || 'ALL',
            label:
              getOneAccountRes?.data?.fulfillmentLocation?.supplierName ||
              'ALL',
          },
          notificationType: getOneAccountRes?.data?.paymentNotificationtype,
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
          phoneNumber: getOneAccountRes?.data?.mobileNo || '',
          upiHolderName: getOneAccountRes?.data?.upiAccountHolderName || '',
          // isDefaultUpi: getOneAccountRes?.data?.isDefault || false,
          cfa: {
            name: getOneAccountRes?.data?.cfaCode || 'ALL',
            label:
              getOneAccountRes?.data?.fulfillmentLocation?.supplierName ||
              'ALL',
          },
          notificationType: getOneAccountRes?.data?.paymentNotificationtype,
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
          Boolean(addBankDetailsData.ifscCode?.trim()) &&
          Boolean(addBankDetailsData.bankName?.trim()),

        isAddUpiIdAllowed:
          Boolean(addUpiIdsData.upiId?.trim()) &&
          Boolean(addUpiIdsData.upiHolderName?.trim()) &&
          Boolean(addUpiIdsData.phoneNumber?.trim()),
      };
    });
  }, [
    bankDetailsState.addBankDetailsData.accountHolderName,
    bankDetailsState.addBankDetailsData.accountNumber,
    bankDetailsState.addBankDetailsData.ifscCode,
    bankDetailsState.addBankDetailsData.bankName,
    bankDetailsState.addUpiIdsData.qrCodeImage,
    bankDetailsState.addUpiIdsData.upiId,
    bankDetailsState.addUpiIdsData.upiHolderName,
    bankDetailsState.addUpiIdsData.phoneNumber,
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
        msg: 'Cannot apply settings',
        title: 'Error',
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
        msg: 'Cannot apply settings',
        title: 'Error',
      });
    }
  }, [createUpiIdRes, editDetails]);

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
    isPaymentAdviseChecked,
    paymentAdviseClick,
    isPaymentRemindersChecked,
    paymentReminderClick,
    cfaOptions,
    selectedCfaOption,
    setSelectedCfaOption,
    setToastMsg,
    toastMsg,
  };
};
