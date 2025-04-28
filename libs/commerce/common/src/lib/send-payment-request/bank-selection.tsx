import React, { useState } from 'react';
import './send-payment.scss';
import { GetString, KebabMenu } from '@zonofi/zo-components';
import {
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
import {
  BankAccountsEmptyState,
  UpiIdsEmptyState,
} from '@zonofi/bank-details-stack';

// Define TypeScript Interfaces
export interface BankSelectionUPIAccount {
  id: string;
  name: string;
  upiId: string;
  qrCodeUrl?: string;
}

export interface BankSelectionAccount {
  id: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  branchCode: string;
}

interface BankSelectionProps {
  upiAccounts: BankSelectionUPIAccount[];
  bankAccounts: BankSelectionAccount[];
  setSelectedUPI: React.Dispatch<React.SetStateAction<string>>;
  setSelectedBank: React.Dispatch<React.SetStateAction<string>>;
  selectedUPI: string;
  selectedBank: string;
  upiActions: {
    text: string;
    icon: string;
    onClick: (id: any) => void;
  }[];
  bankActions: {
    text: string;
    icon: string;
    onClick: (id: any) => void;
  }[];
  getAccountsLoading: boolean;
  onOpenDrawer: () => void;
}

export const BankSelection: React.FC<BankSelectionProps> = ({
  upiAccounts,
  bankAccounts,
  setSelectedUPI,
  setSelectedBank,
  selectedUPI,
  selectedBank,
  upiActions,
  bankActions,
  getAccountsLoading,
  onOpenDrawer,
}) => {
  const setBank = (id: string) => {
    if (selectedBank === id) {
      setSelectedBank('');
    } else {
      setSelectedBank(id);
    }
  };

  const setUpi = (id: string) => {
    if (selectedUPI === id) {
      setSelectedUPI('');
    } else {
      setSelectedUPI(id);
    }
  };

  return (
    <div className="container">
      {/* UPI Section */}
      <div className="section">
        {(upiAccounts?.length > 0 || bankAccounts?.length > 0) && (
          <GetString
            text="Upi & BANK ACCOUNTS"
            fontSize="12px"
            fontStyle="regular"
            className="title"
          />
        )}
        {(upiAccounts?.length > 0 || bankAccounts?.length > 0) && (
          <div className="note-strip">
            <img
              src={SHARED_SVGS.InfoIcon}
              style={{ width: 12, height: 12, ...globalStyles.mR12 }}
            />
            <GetString
              text={`Note: You can select only one UPI and one bank account.`}
              fontSize="12px"
            />
          </div>
        )}
        <div
          style={{
            height: 'auto',
            overflow: 'scroll',
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcFlexStart,
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          {getAccountsLoading ? (
            <TableSkeleton columnCount={3} />
          ) : upiAccounts?.length > 0 || bankAccounts?.length > 0 ? (
            <>
              {upiAccounts.map((upi) => (
                <div
                  key={upi.id}
                  className={`upiItem ${
                    selectedUPI === upi.id ? 'selected' : ''
                  }`}
                >
                  <div className="upiDetails" onClick={() => setUpi(upi.id)}>
                    <div
                      className="image-avatar"
                      onClick={() => setUpi(upi.id)}
                    >
                      <img src={SHARED_PNGS.QRAvatar} alt="" />
                    </div>
                    {/* <div className="upiHeader">
                            {upi.default && (
                              <GetString text="Default" className="defaultBadge" />
                            )}
                            {upi.verified && (
                              <GetString text="Verified" className="verifiedBadge" />
                            )}
                          </div> */}
                    <GetString text="UPI" fontSize="12px" />
                    <GetString
                      text={upi.name}
                      fontStyle="semibold"
                      className="upiName"
                    />
                    <GetString
                      text={upi.upiId}
                      fontColor="gray"
                      className="upiId"
                    />
                  </div>
                  <div style={{ marginLeft: 'auto', cursor: 'pointer' }}>
                    {/* <KebabMenu options={upiActions} CamId={upi.id} /> */}
                    {selectedUPI === upi.id ? (
                      <img
                        src={SHARED_SVGS.BulletIcon}
                        alt=""
                        className="pointer"
                        onClick={() => setUpi(upi.id)}
                      />
                    ) : (
                      <img
                        src={SHARED_SVGS.BulletDefault}
                        alt=""
                        className="pointer"
                        onClick={() => setUpi(upi.id)}
                      />
                    )}
                  </div>
                </div>
              ))}
              {bankAccounts.map((bank) => (
                <div
                  key={bank.id}
                  className={`bankItem ${
                    selectedBank === bank.id ? 'selected' : ''
                  }`}
                >
                  <div className="bankDetails" onClick={() => setBank(bank.id)}>
                    <div
                      className="image-avatar"
                      onClick={() => setBank(bank.id)}
                    >
                      <img src={SHARED_PNGS.BankAvatar} alt="" />
                    </div>
                    <div className="bankHeader">
                      <GetString
                        text={bank.bankName}
                        fontSize="12px"
                        className="bankName"
                      />
                      {/* {bank.default && (
                                <GetString text="Default" className="defaultBadge" />
                              )} */}
                    </div>
                    <GetString
                      text={bank.accountName}
                      fontStyle="semibold"
                      className="accountName"
                    />
                    <GetString
                      text={`${bank.accountNumber} • ${bank.branchCode}`}
                      fontColor="gray"
                      className="accountInfo"
                    />
                  </div>
                  <div style={{ marginLeft: 'auto', cursor: 'pointer' }}>
                    {/* <KebabMenu options={bankActions} CamId={bank.id} /> */}
                    {selectedBank === bank.id ? (
                      <img
                        src={SHARED_SVGS.BulletIcon}
                        alt=""
                        className="pointer"
                        onClick={() => setBank(bank.id)}
                      />
                    ) : (
                      <img
                        src={SHARED_SVGS.BulletDefault}
                        alt=""
                        className="pointer"
                        onClick={() => setBank(bank.id)}
                      />
                    )}
                  </div>
                </div>
              ))}
            </>
          ) : (
            <BankAccountsEmptyState onOpenDrawer={onOpenDrawer} />
          )}
        </div>
      </div>

      {/* Bank Account Section */}
      {/* <div className="section">
        <GetString text="BANK ACCOUNT" fontSize="12px" className="title" />
        <div
          style={{
            height: '98%',
            overflow: 'scroll',
            ...globalStyles.displayFlex,
            ...globalStyles.flexColumn,
          }}
        >
           {
            getAccountsLoading ? (
              <TableSkeleton columnCount={2} />
            ) : (
              bankAccounts?.length > 0 ? (
            
              ) : (
                <BankAccountsEmptyState />
              )
            )}
         
        </div>
      </div> */}
    </div>
  );
};

export default BankSelection;
