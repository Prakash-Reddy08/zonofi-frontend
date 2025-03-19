import React, { useState } from 'react';
import './send-payment.scss';
import { GetString, KebabMenu } from '@zonofi/zo-components';
import { SHARED_PNGS, SHARED_SVGS, globalStyles } from '@zonofi/shared';

// Define TypeScript Interfaces
interface UPIAccount {
  id: string;
  name: string;
  upiId: string;
  verified: boolean;
  default: boolean;
}

interface BankAccount {
  id: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  branchCode: string;
  default: boolean;
}

interface BankSelectionProps {
  upiAccounts: UPIAccount[];
  bankAccounts: BankAccount[];
  setSelectedUPI: React.Dispatch<React.SetStateAction<string>>;
  setSelectedBank: React.Dispatch<React.SetStateAction<string>>;
  selectedUPI: string;
  selectedBank: string;
}

export const BankSelection: React.FC<BankSelectionProps> = ({
  upiAccounts,
  bankAccounts,
  setSelectedUPI,
  setSelectedBank,
  selectedUPI,
  selectedBank,
}) => {
  const upiActions = [
    {
      text: 'View',
      icon: SHARED_SVGS.EyeSvg,
      onClick: (id) => {},
    },
    {
      text: 'Edit',
      icon: SHARED_SVGS.EditPencilIcon,
      onClick: (id) => {},
    },
    {
      text: 'Set as Default',
      icon: SHARED_SVGS.RightBlack,
      onClick: (id) => {},
    },
  ];
  const bankActions = [
    {
      text: 'Edit',
      icon: SHARED_SVGS.EditPencilIcon,
      onClick: (id) => {},
    },
    {
      text: 'Delete',
      icon: SHARED_SVGS.DeleteIcon,
      onClick: (id) => {},
    },
    {
      text: 'Set as Default',
      icon: SHARED_SVGS.RightBlack,
      onClick: (id) => {},
    },
  ];
  return (
    <div className="container">
      {/* UPI Section */}
      <div className="section">
        <GetString
          text="UPI"
          fontSize="12px"
          fontStyle="regular"
          className="title"
        />
        {upiAccounts.map((upi) => (
          <div
            key={upi.id}
            className={`upiItem ${selectedUPI === upi.id ? 'selected' : ''}`}
          >
            {selectedUPI === upi.id ? (
              <img
                src={SHARED_SVGS.BulletIcon}
                alt=""
                className="pointer"
                onClick={() => setSelectedUPI(upi.id)}
              />
            ) : (
              <img
                src={SHARED_SVGS.BulletDefault}
                alt=""
                className="pointer"
                onClick={() => setSelectedUPI(upi.id)}
              />
            )}
            <div
              className="image-avatar"
              onClick={() => setSelectedUPI(upi.id)}
            >
              <img src={SHARED_PNGS.QRAvatar} alt="" />
            </div>

            <div className="upiDetails" onClick={() => setSelectedUPI(upi.id)}>
              {/* <div className="upiHeader">
                {upi.default && (
                  <GetString text="Default" className="defaultBadge" />
                )}
                {upi.verified && (
                  <GetString text="Verified" className="verifiedBadge" />
                )}
              </div> */}
              <GetString
                text={upi.name}
                fontStyle="semibold"
                className="upiName"
              />
              <GetString text={upi.upiId} fontColor="gray" className="upiId" />
            </div>
            <div style={{ marginLeft: 'auto', cursor: 'pointer' }}>
              <KebabMenu options={upiActions} CamId={upi.id} />
            </div>
          </div>
        ))}
      </div>

      {/* Bank Account Section */}
      <div className="section">
        <GetString text="Bank Account" fontSize="12px" className="title" />
        {bankAccounts.map((bank) => (
          <div
            key={bank.id}
            className={`bankItem ${selectedBank === bank.id ? 'selected' : ''}`}
          >
            {selectedBank === bank.id ? (
              <img
                src={SHARED_SVGS.BulletIcon}
                alt=""
                className="pointer"
                onClick={() => setSelectedBank(bank.id)}
              />
            ) : (
              <img
                src={SHARED_SVGS.BulletDefault}
                alt=""
                className="pointer"
                onClick={() => setSelectedBank(bank.id)}
              />
            )}

            <div
              className="image-avatar"
              onClick={() => setSelectedBank(bank.id)}
            >
              <img src={SHARED_PNGS.BankAvatar} alt="" />
            </div>

            <div
              className="bankDetails"
              onClick={() => setSelectedBank(bank.id)}
            >
              <div className="bankHeader">
                <GetString
                  text={bank.bankName}
                  fontStyle="bold"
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
              <KebabMenu options={bankActions} CamId={bank.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BankSelection;
