import { useState, useCallback, useEffect } from 'react';
import { TxnRow, TransactionType } from './interface';
import {
  dispatch,
  getWorkspaceId,
  MultiToastType,
  TransactionTypeEnum,
  updateActionToastData,
  useAppSelector,
  useDeleteTransactionTypeMapMutation,
  useLazyGetTransactionTypeMapQuery,
  useUpdateWorkspaceTransactionTypeMapMutation,
  useValidateTransactionTypeMapMutation,
} from '@zonofi/seller-rtk-store';
import { boolean } from 'zod';

const EMPTY_ROW = (): TxnRow => ({
  id: '',
  rowId: crypto.randomUUID(),
  type: null,
  txnType: null,
  name: '',
  description: '',
  displayName: '',
  code: '',
  canBeEdited: true,
  hasDuplicate: false,
});

export const useLedgerSettingsDrawer = () => {
  const transactionTypes: TransactionType[] = [
    {
      id: 'inv',
      type: TransactionTypeEnum.INVOICE,
      txnType: 'DN',
      name: 'Sales Invoice',
      description:
        'Debit entry - Records a customer invoice raised for goods/services.',
    },
    {
      id: 'pymnt',
      type: TransactionTypeEnum.PAYMENT,
      txnType: 'CN',
      name: 'Payment',
      description: 'Credit entry - Records money received from a customer.',
    },
    {
      id: 'dn',
      type: TransactionTypeEnum.DEBITNOTE,
      txnType: 'DN',
      name: 'Debit Note',
      description: 'Debit entry - Additional charge.',
    },
    {
      id: 'cn',
      type: TransactionTypeEnum.CREDITNOTE,
      txnType: 'CN',
      name: 'Credit Note',
      description: 'Credit entry - Reduction in amount due.',
    },
    {
      id: 'spmnt',
      type: TransactionTypeEnum.SELLERPAYMENT,
      txnType: 'DN',
      name: 'Seller Payment',
      description: 'Debit entry - Vendor payment.',
    },
    {
      id: 'pinv',
      type: TransactionTypeEnum.PURCHASEINVOICE,
      txnType: 'CN',
      name: 'Purchase Invoice',
      description: 'Credit entry - Supplier bill.',
    },
    {
      id: 'jdr',
      type: TransactionTypeEnum.JOURNALDEBIT,
      txnType: 'DN',
      name: 'Journal Debit',
      description: 'Debit journal entry.',
    },
    {
      id: 'jcr',
      type: TransactionTypeEnum.JOURNALCREDIT,
      txnType: 'CN',
      name: 'Journal Credit',
      description: 'Credit journal entry.',
    },
    {
      id: 'adj',
      type: TransactionTypeEnum.ADJUSTMENT,
      txnType: 'both',
      name: 'Adjustment',
      description:
        'Manual correction entry used to increase or decrease a ledger balance. Can be Debit or Credit depending on the adjustment direction.',
    },
  ];

  const workspaceId = useAppSelector(getWorkspaceId);

  const [viewRows, setViewRows] = useState<TxnRow[]>([]);
  const [editRows, setEditRows] = useState<TxnRow[]>([]);
  const [mode, setMode] = useState<'view' | 'edit'>('view');
  const [deleteTransactionType, setDeleteTransactionType] = useState<{
    openDialog: boolean;
    transactionType: TransactionTypeEnum | null;
    transactionTypeId: string;
  }>({ openDialog: false, transactionType: null, transactionTypeId: '' });

  const [getTransactionTypeMapReq, getTransactionTypeMapRes] =
    useLazyGetTransactionTypeMapQuery();
  const [updateWorkspaceTransactionTypeReq, updateWorkspaceTransactionTypeRes] =
    useUpdateWorkspaceTransactionTypeMapMutation();
  const [deleteWorkspaceTransactionTypeReq, deleteWorkspaceTransactionTypeRes] =
    useDeleteTransactionTypeMapMutation();
  const [validateTransactionTypeMapReq, validateTransactionTypeMapRes] =
    useValidateTransactionTypeMapMutation();

  const viewRowMap = new Map<string, TxnRow>();

  const addRow = () => {
    setEditRows((prev) => [...prev, EMPTY_ROW()]);
  };

  const deleteRow = (id: string, type: TransactionTypeEnum | null) => {
    setDeleteTransactionType({
      openDialog: true,
      transactionType: type,
      transactionTypeId: id,
    });
  };

  const updateRow = <K extends keyof TxnRow>(
    rowId: string,
    key: K,
    value: TxnRow[K]
  ) => {
    setEditRows((prev) =>
      prev.map((row) => (row.rowId === rowId ? { ...row, [key]: value } : row))
    );
  };

  const updateType = (rowId: string, type: TransactionTypeEnum | null) => {
    const meta = transactionTypes.find((t) => t.type === type);
    if (!meta) return;

    setEditRows((prev) =>
      prev.map((row) =>
        row.rowId === rowId
          ? {
              ...row,
              type,
              txnType: meta.txnType,
              name: meta.name,
              description: meta.description,
            }
          : row
      )
    );
  };

  const validateDuplicates = useCallback(() => {
    setViewRows((prev) => {
      const seen = new Map<string, number>();

      prev.forEach((row) => {
        if (!row.code) return;
        seen.set(row.code, (seen.get(row.code) ?? 0) + 1);
      });

      return prev.map((row) => ({
        ...row,
        hasDuplicate: !!row.code && (seen.get(row.code) ?? 0) > 1,
      }));
    });
  }, []);

  const enterEditMode = () => {
    setEditRows(structuredClone(viewRows));
    setMode('edit');
  };

  const cancelEdit = () => {
    setEditRows([]);
    setMode('view');
  };

  const isRowChanged = (edit: TxnRow, view?: TxnRow) => {
    if (!view) return true; // new row

    return (
      edit.type !== view.type ||
      edit.code !== view.code ||
      edit.displayName !== view.displayName
    );
  };

  viewRows.forEach((row) => {
    const key = row.id || row.code;
    if (key) {
      viewRowMap.set(key, row);
    }
  });

  const onSaveSettings = () => {
    const changedRows = editRows.filter((editRow) => {
      const key = editRow.id || editRow.code;
      const viewRow = key ? viewRowMap.get(key) : undefined;
      return isRowChanged(editRow, viewRow);
    });

    if (changedRows.length === 0) {
      setMode('view');
      return;
    }

    updateWorkspaceTransactionTypeReq({
      workspaceId,
      body: {
        transactionTypes: changedRows.map((txnRow) => ({
          ...(txnRow.id ? { id: txnRow.id } : {}),
          erpTransactionType: txnRow.code || '',
          externalDescription: txnRow.displayName || '',
          transactionType: txnRow.type,
          workspaceId,
        })),
      },
    });
  };

  const onDeleteTransactionType = (transactiontypeId: string) => {
    const id = viewRows.find((row) => row.rowId === transactiontypeId)?.id;
    if (viewRows.find((row) => row.id === id)) {
      deleteWorkspaceTransactionTypeReq({
        workspaceId: workspaceId,
        transactionTypeId: id || '',
      });
    } else {
      setEditRows((prev) => prev.filter((r) => r.rowId !== transactiontypeId));
      setDeleteTransactionType({
        openDialog: false,
        transactionType: null,
        transactionTypeId: '',
      });
    }
  };

  const cancelDeleteTransactionType = () => {
    setDeleteTransactionType({
      openDialog: false,
      transactionType: null,
      transactionTypeId: '',
    });
  };

  useEffect(() => {
    getTransactionTypeMapReq({ workspaceId: workspaceId });
  }, [workspaceId]);

  useEffect(() => {
    if (updateWorkspaceTransactionTypeRes?.isSuccess) {
      setMode('view');
      getTransactionTypeMapReq({ workspaceId: workspaceId });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Success',
          description: 'The Ledger settings are updated successfully',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (updateWorkspaceTransactionTypeRes?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Error',
          description: 'Error occured while updating the ledger settings',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [updateWorkspaceTransactionTypeRes]);

  useEffect(() => {
    if (getTransactionTypeMapRes?.isSuccess) {
      const rows = getTransactionTypeMapRes?.data?.data?.map((row) => {
        const txnMeta = transactionTypes?.find(
          (item) => item?.type === row?.transactionType
        );
        return {
          id: row?.id ?? '',
          rowId: crypto.randomUUID(),
          type: row?.transactionType ?? null,
          txnType: txnMeta?.txnType ?? null,
          name: txnMeta?.name ?? '',
          description: txnMeta?.description ?? '',
          displayName: row?.externalDescription ?? '',
          code: row?.erpTransactionType ?? '',
          canBeEdited: !row?.hasLedgerRecordExists,
          hasDuplicate: false,
        };
      });
      setViewRows(rows ?? []);
    }
  }, [getTransactionTypeMapRes]);

  useEffect(() => {
    if (deleteWorkspaceTransactionTypeRes?.isSuccess) {
      setEditRows((prev) =>
        prev.filter((r) => r.rowId !== deleteTransactionType.transactionTypeId)
      );
      setDeleteTransactionType({
        openDialog: false,
        transactionType: null,
        transactionTypeId: '',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Success',
          description: 'The transaction type deleted successfully',
          type: MultiToastType.SUCCESS,
        })
      );
      getTransactionTypeMapReq({ workspaceId: workspaceId });
    } else if (deleteWorkspaceTransactionTypeRes?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Error',
          description: 'Error occured while deleting the transaction type',
          type: MultiToastType.ERROR,
        })
      );
      setDeleteTransactionType({
        openDialog: false,
        transactionType: null,
        transactionTypeId: '',
      });
    }
  }, [deleteWorkspaceTransactionTypeRes]);

  return {
    addRow,
    cancelEdit,
    cancelDeleteTransactionType,
    deleteRow,
    deleteTransactionType,
    enterEditMode,
    mode,
    onDeleteTransactionType,
    onSaveSettings,
    setMode,
    transactionTypes,
    txnRows: mode === 'edit' ? editRows : viewRows,
    updateRow,
    updateType,
    validateDuplicates,
  };
};
