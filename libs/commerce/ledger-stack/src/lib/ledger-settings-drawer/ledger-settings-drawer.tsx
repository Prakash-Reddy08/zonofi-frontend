import React from 'react';
import './ledger-settings-drawer.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import Dialog from '@mui/material/Dialog';
import Drawer from '@mui/material/Drawer';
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
    cancelDeleteTransactionType,
    deleteRow,
    deleteTransactionType,
    enterEditMode,
    mode,
    onDeleteTransactionType,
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
      <div className="ledger-settings-drawer primary-font-regular">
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
              Map your ledger transaction types with Zotok transaction types.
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
              <span className="primary-font-semibold">Your Txn Code</span>
              <span className="primary-font-semibold">Zotok Txn. Types</span>
              <span className="primary-font-semibold">
                Display Name in Ledger
              </span>
              {mode === 'edit' && <span />}
            </div>

            {txnRows.map((txnRow) => (
              <div className="row primary-font-regular" key={txnRow.rowId}>
                {mode === 'edit' ? (
                  <ZoInputText
                    name=""
                    onBlur={() => {}}
                    inputFieldProps={{
                      value: txnRow.code,
                      onChange: (e) => {
                        const value = e.target.value;
                        const sanitized = value
                          .toUpperCase()
                          .replace(/[^A-Z]/g, '')
                          .slice(0, 5);
                        updateRow(txnRow.rowId, 'code', sanitized);
                      },
                      placeholder: 'Code',
                    }}
                    disabled={!txnRow?.canBeEdited}
                  />
                ) : (
                  <span className="primary-font-regular">{txnRow.code}</span>
                )}

                {mode === 'edit' ? (
                  <TransactionTypeSelectionDropdown
                    transactionTypes={transactionTypes}
                    txnRow={txnRow}
                    updateType={updateType}
                  />
                ) : (
                  <div className="txntype primary-font-semibold">
                    <div
                      className={
                        txnRow?.txnType === 'both'
                          ? 'both-txn-indicator'
                          : txnRow?.txnType === 'CN'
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
                  <span className="primary-font-regular">
                    {txnRow.displayName}
                  </span>
                )}

                {mode === 'edit' && (
                  <img
                    src={SHARED_SVGS.TrashIconNew}
                    alt="delete"
                    onClick={() => {
                      txnRow?.canBeEdited &&
                        deleteRow(txnRow.rowId, txnRow.type);
                    }}
                    className={`txntype-delete ${!txnRow?.canBeEdited ? 'disabled' : ''}`}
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
      <Dialog
        open={deleteTransactionType?.openDialog}
        onClose={cancelDeleteTransactionType}
      >
        <div className="delete-confirmation-modal">
          <span className="delete-confirmation-modal-header primary-font-semibold">
            Are you sure you want to delete this transaction type?
          </span>
          <div className="delete-confirmation-modal-buttons">
            <ZoButton
              onClick={() => {
                cancelDeleteTransactionType();
              }}
              label={'Cancel'}
              className="cancel-btn"
            />
            <ZoButton
              onClick={() =>
                onDeleteTransactionType(deleteTransactionType.transactionTypeId)
              }
              label={'Delete'}
              className="delete-btn"
            />
          </div>
        </div>
      </Dialog>
    </Drawer>
  );
};
