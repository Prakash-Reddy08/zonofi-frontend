import React from 'react';
import './ledger-settings-drawer.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { Drawer } from '@mui/material';
import { height } from '@mui/system';
import { useLedgerSettingsDrawer } from './use-ledger-settings-drawer';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import { TransactionTypeSelectionDropdown } from './transaction-type-selection-dropdown/transaction-type-selection-dropdown';
import { MultiToast } from '@zonofi/seller-design-system';
import {
  dispatch,
  getActionToastData,
  updateActionToastDataVisibility,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface LedgerSettingsDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const LedgerSettingsDrawer: React.FC<LedgerSettingsDrawerProps> = ({
  open,
  onClose,
}) => {
  const {
    addRow,
    cancelEdit,
    deleteRow,
    enterEditMode,
    mode,
    onSaveSettings,
    txnRows,
    transactionTypes,
    updateRow,
    updateType,
    validateDuplicates,
  } = useLedgerSettingsDrawer();

  const actionToastData = useAppSelector(getActionToastData);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: '640px',
          display: 'flex',
          flexDirectionn: 'column',
          overflow: 'hidden',
          height: '100%',
        },
      }}
      anchor="right"
    >
      <div className="ledger-settings-drawer">
        <div className="ledger-settings-drawer-header">
          <span className="ledger-settings-drawer-header-text primary-font-semibold">
            Ledger Settings
          </span>
          <div className="ledger-settings-drawer-header-icons">
            {mode !== 'edit' && (
              <img
                src={SHARED_SVGS.EditBlackIcon}
                alt=""
                className="header-icon"
                onClick={() => {
                  enterEditMode();
                }}
              />
            )}
            <img
              src={SHARED_SVGS.CloseIconNew}
              alt=""
              className="header-icon"
              onClick={onClose}
            />
          </div>
        </div>
        <div className="ledger-settings-drawer-body">
          <div className="ledger-settings-drawer-body-info">
            <span className="ledger-settings-drawer-body-info-text primary-font-regular">
              Map your ledger transaction types with out transaction types.
            </span>
            <div className="ledger-settings-drawer-body-info-txn">
              <span className="txn primary-font-regular">
                <div className="debit-txn-indicator" />
                Debit Txn.
              </span>
              <span className="txn primary-font-regular">
                <div className="credit-txn-indicator" />
                Credit Txn.
              </span>
            </div>
          </div>
          <div
            className={`ledger-settings-drawer-body-types ${
              mode === 'edit' ? 'edit-mode' : 'view-mode'
            }`}
          >
            <div className="row header">
              <span>Your Txn Code</span>
              <span>Zotok Txn Code</span>
              <span>Display Name</span>
              {mode === 'edit' && <span />}
            </div>

            {txnRows.map((txnRow) => (
              <div className="row" key={txnRow.rowId}>
                {mode === 'edit' ? (
                  <ZoInputText
                    name=""
                    onBlur={() => {}}
                    inputFieldProps={{
                      value: txnRow.code,
                      onChange: (e) =>
                        updateRow(txnRow.rowId, 'code', e.target.value),
                      placeholder: 'Code',
                    }}
                  />
                ) : (
                  <span>{txnRow.code}</span>
                )}

                {mode === 'edit' ? (
                  <TransactionTypeSelectionDropdown
                    transactionTypes={transactionTypes}
                    txnRow={txnRow}
                    updateType={updateType}
                  />
                ) : (
                  <div className="txntype">
                    <div
                      className={
                        txnRow?.txnType === 'CN'
                          ? 'credit-txn-indicator'
                          : 'debit-txn-indicator'
                      }
                      style={{ marginTop: '8px' }}
                    />
                    {txnRow?.type}
                  </div>
                )}

                {mode === 'edit' ? (
                  <ZoInputText
                    name=""
                    onBlur={() => {}}
                    inputFieldProps={{
                      value: txnRow.displayName,
                      onChange: (e) =>
                        updateRow(txnRow.rowId, 'displayName', e.target.value),
                      placeholder: 'Display Name',
                    }}
                  />
                ) : (
                  <span>{txnRow.displayName}</span>
                )}

                {mode === 'edit' && (
                  <img
                    src={SHARED_SVGS.TrashIconNew}
                    alt="delete"
                    onClick={() => deleteRow(txnRow.rowId)}
                    style={{
                      cursor: 'pointer',
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {mode === 'edit' && (
            <ZoButton
              label={'Add New Type'}
              onClick={() => {
                addRow();
              }}
              startIcon={<img src={SHARED_SVGS.AddCircleBlueOutlined} alt="" />}
              className="add-new-btn"
            />
          )}
        </div>
        {mode === 'edit' && (
          <div className="ledger-settings-drawer-footer">
            <ZoButton
              onClick={() => {
                cancelEdit();
              }}
              label={'Cancel'}
              className="cancel-btn"
            />
            <ZoButton
              onClick={onSaveSettings}
              label={'Save Settings'}
              className="save-btn"
            />
          </div>
        )}
        {actionToastData.visibility && (
          <MultiToast
            toastsInfoList={[
              {
                open: actionToastData.visibility,
                onClose: () => dispatch(updateActionToastDataVisibility(false)),
                toastType: actionToastData.type,
                title: actionToastData.title,
                description: actionToastData.description,
                showButton: false,
              },
            ]}
          />
        )}
      </div>
    </Drawer>
  );
};
