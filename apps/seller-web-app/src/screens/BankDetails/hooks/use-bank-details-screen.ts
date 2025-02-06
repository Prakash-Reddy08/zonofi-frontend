import React, { useState, useEffect } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { bankAccountsConfig } from '../config/bank-accounts-config';
import { upiIdsConfig } from '../config/upi-ids-config';
import { getDocumentAsync, SHARED_SVGS } from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetBankAccountsQuery,
} from '@zonofi/seller-rtk-store';
import { BankDetails, UpiIds } from './interface';

const addBankDetailsDataInitialState: BankDetails = {
  accountHolderName: '',
  accountNumber: '',
  ifscCode: '',
  bankName: '',
};

const addUpiIdsDataInitialState: UpiIds = {
  qrCodeImage: null,
  beneficiary: '',
  isBeneficiaryVerified: false,
  isDefaultUpi: false,
};

export const useBankDetailsScreen = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [isAddBankAccountAllowed, setIsAddBankAccountAllowed] =
    useState<boolean>(false);
  const [addBankAccountDrawerOpen, setAddbankAccountDrawerOpen] =
    useState<boolean>(false);
  const [addBankDetailsData, setAddBankDetailsData] = useState<BankDetails>(
    addBankDetailsDataInitialState
  );
  const [bankNameValue, setBankNameValue] = useState<string>('');
  const [addUpiIdDrawerOpen, setAddUpiIdDrawerOpen] = useState<boolean>(false);
  const [isAddUpiIdAllowed, setIsAddUpiIdAllowed] = useState<boolean>(false);
  const [addUpiIdsData, setAddUpiIdsData] = useState<UpiIds>(
    addUpiIdsDataInitialState
  );

  const workspaceId = useAppSelector(getWorkspaceId);
  const [getBankDetails, bankDetails] = useLazyGetBankAccountsQuery();

  const bankAccountsTableColumns = useReactTableCell(bankAccountsConfig);

  const upiIdsTableColumns = useReactTableCell(upiIdsConfig);

  const getData = async () => {
    await getBankDetails({
      id: workspaceId,
      isUsedForCashBack: true,
    });
  };

  const onButtonClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const onAddBankAccountClick = () => {
    setAddbankAccountDrawerOpen(true);
    setIsDropdownOpen(false);
  };

  const onAddUpiIdClick = () => {
    console.log(addUpiIdsData);
    setAddUpiIdDrawerOpen(true);
    setIsDropdownOpen(false);
  };

  const onCloseAddUpiId = () => {
    setAddUpiIdDrawerOpen(false);
    setAddUpiIdsData(addUpiIdsDataInitialState);
  };

  const onCloseAddbankAccount = () => {
    setAddbankAccountDrawerOpen(false);
    setAddBankDetailsData(addBankDetailsDataInitialState);
  };

  const onAddBankAccountDetails = () => {
    console.log(addBankDetailsData);
    onCloseAddbankAccount();
  };

  const onAddUpiIdDetails = () => {
    console.log(addUpiIdsData);
    onCloseAddUpiId();
    setAddUpiIdsData(addUpiIdsDataInitialState);
  };

  const onQRCodeImageUpload = () => {
    getDocumentAsync({ type: 'image/*' }).then((result) => {
      if (result) {
        const file = result?.output?.[0]?.file;
        setAddUpiIdsData((prevData) => ({
          ...prevData,
          qrCodeImage: file,
        }));
      }
    });
  };

  const dropdownItems = [
    {
      icon: SHARED_SVGS.BankAccount,
      text: 'Add Bank Account',
      onClick: onAddBankAccountClick,
    },
    {
      icon: SHARED_SVGS.Upi,
      text: 'Add UPI ID',
      onClick: onAddUpiIdClick,
    },
  ];

  useEffect(() => {
    if (workspaceId) {
      getData();
    }
  }, [workspaceId]);

  //useEffect to close the dropdown when clickedoutside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const dropdownElement = document.querySelector(
        '.bank-details-screen-header-components-right-dropdown'
      );
      const buttonElement = document.querySelector(
        '.bank-details-screen-header-components-right'
      );
      if (
        isDropdownOpen &&
        dropdownElement &&
        !dropdownElement.contains(event.target as Node) &&
        buttonElement &&
        !buttonElement.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  useEffect(() => {
    if (
      addBankDetailsData.accountHolderName.length > 0 &&
      addBankDetailsData.accountNumber.length > 0 &&
      addBankDetailsData.ifscCode.length > 0 &&
      addBankDetailsData.bankName.length > 0
    ) {
      setIsAddBankAccountAllowed(true);
    } else {
      setIsAddBankAccountAllowed(false);
    }

    console.log(addBankDetailsData);
  }, [addBankDetailsData]);

  useEffect(() => {
    if (
      addUpiIdsData.beneficiary.length > 0 &&
      addUpiIdsData.qrCodeImage &&
      addUpiIdsData.isBeneficiaryVerified
    ) {
      setIsAddUpiIdAllowed(true);
    } else {
      setIsAddUpiIdAllowed(false);
    }
  }, [addUpiIdsData]);

  const bankAccountsData = bankDetails?.data?.bankAccounts ?? [];

  return {
    getData,
    bankAccountsData,
    dropdownItems,
    onButtonClick,
    isDropdownOpen,
    addBankAccountDrawerOpen,
    bankNameValue,
    setBankNameValue,
    onCloseAddbankAccount,
    isAddBankAccountAllowed,
    onAddBankAccountDetails,
    setAddBankDetailsData,
    onCloseAddUpiId,
    onAddUpiIdDetails,
    addUpiIdDrawerOpen,
    isAddUpiIdAllowed,
    onQRCodeImageUpload,
    addUpiIdsData,
    setAddUpiIdsData,
    bankAccountsTableColumns,
    upiIdsTableColumns,
  };
};
