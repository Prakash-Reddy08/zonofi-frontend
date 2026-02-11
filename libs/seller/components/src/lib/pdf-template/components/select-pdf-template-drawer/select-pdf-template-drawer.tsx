import React, { useMemo, useState } from 'react';
import { Drawer } from '@mui/material';
import './select-pdf-template-drawer.scss';
import {
  AllInclusiveTable,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
} from '@zonofi/shared';
import { GetString, ZoAvatar } from '@zonofi/zo-components';
import { AvatarSizeVariants } from '@zonofi/zo-components';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { getFormattedAmount } from '@zonofi/common';
import { useSelectPdfTemplate } from './useSelectPdfTemplate';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  dispatch,
  DocumentType,
  TEMPLATE_TO_DOCUMENT_TYPE,
  updateSearchKey,
  UserSelectedZoFileResponse,
} from '@zonofi/seller-rtk-store';

interface SelectPdfTemplateDrawerProps {
  open: boolean;
  onClose: () => void;
  onSelectDocumentNumber: (number: string) => void;
  setSelectedDocumentNumber: (number: string) => void;
  documentType?: string;
  isFetchingDocument?: boolean;
  selectedDocumentNumber?: string | null;
}

const tableConfig = {
  sno: {
    name: 'S.no',
    isVisible: true,
    alignment: 'flex-start',
  },
  invoice: {
    name: 'Invoice',
    isVisible: true,
    alignment: 'flex-start',
  },
  dueDate: {
    name: 'Due Date',
    isVisible: true,
    alignment: 'flex-start',
  },
  invoiceAmount: {
    name: 'Invoice Amount',
    isVisible: true,
    alignment: 'flex-start',
  },
  customerName: {
    name: 'Customer Name',
    isVisible: true,
    alignment: 'flex-start',
  },
  actions: {
    name: 'Actions',
    isVisible: true,
    alignment: 'center',
  },
};

export const SelectPdfTemplateDrawer = ({
  open,
  onClose,
  onSelectDocumentNumber,
  documentType,
  setSelectedDocumentNumber,
  isFetchingDocument = false,
  selectedDocumentNumber = null,
}: SelectPdfTemplateDrawerProps) => {
  const {
    invoices,
    isLoading,
    pageNo,
    pageSize,
    setPageNo,
    onSelectPageSize,
    totalCount,
    startRecord,
    endRecord,
    searchText,
    handleSearch,
  } = useSelectPdfTemplate();

  const columns = useReactTableCell(tableConfig as any);

  const handleSelectInvoiceRow = (invoice: any) => {
    setSelectedDocumentNumber(invoice.invoiceNumber);
    onSelectDocumentNumber(invoice.invoiceNumber);
    onClose();
  };

  const tableData = useMemo(() => {
    return invoices.map((inv, index) => {
      const serialNumber = (pageNo - 1) * pageSize + index + 1;

      return {
        id: inv.id,
        sno: (
          <GetString
            text={serialNumber.toString()}
            fontSize="14px"
            fontColor="#262626"
          />
        ),
        invoice: (
          <GetString
            text={inv.invoiceNumber}
            fontSize="14px"
            fontColor="#262626"
          />
        ),
        dueDate: (
          <GetString text={inv.dueDate} fontSize="14px" fontColor="#262626" />
        ),
        invoiceAmount: (
          <GetString
            text={getFormattedAmount(inv.invoiceAmount)}
            fontSize="14px"
            fontColor="#262626"
          />
        ),
        customerName: (
          <div className="select-pdf-customer-cell">
            <ZoAvatar
              title={inv.customerName}
              shape="round"
              variant={AvatarSizeVariants.MEDIUM}
            />
            <GetString
              text={inv.customerName}
              fontSize="14px"
              fontColor="#262626"
            />
          </div>
        ),
        actions: (
          <button
            className="select-pdf-select-button"
            onClick={() => handleSelectInvoiceRow(inv)}
          >
            {'Select'}
          </button>
        ),
      };
    });
  }, [invoices, pageNo, pageSize, selectedDocumentNumber, isFetchingDocument]);

  const renderTable = () => {
    if (documentType === DocumentType.INVOICE) {
      return (
        <>
          {/* Header with CustomHeader */}
          <div className="add-tags-drawer-header">
            <div className="add-tags-drawer-header-left">
              <div className="add-tags-drawer-header-text primary-font-semibold">
                Select Invoice
              </div>
            </div>

            <div className="add-tags-drawer-header-right">
              <CustomHeader
                left={[]}
                right={['search', 'break', 'pagination', 'other']}
                search={{
                  renderSearchCard: () => null,
                  handleKeyEnter: () => {},
                  showSearchCard: false,
                  searchData: [],
                  isLoading: false,
                  showEnterIcon: false,
                  onCancelSearch: () => dispatch(updateSearchKey('')),
                  placeholderText: 'Search by invoice number, customer name',
                }}
                pagination={{
                  startRecord: startRecord,
                  endRecord: endRecord,
                  totalRecords: totalCount,
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage: Math.ceil(totalCount / pageSize),
                  pageSize: pageSize,
                  setPageSize: onSelectPageSize,
                }}
                extraJSXElements={[
                  <img
                    key="close-icon"
                    src={SHARED_SVGS.CloseCrossIcon}
                    className="add-tags-drawer-header-icon"
                    onClick={onClose}
                    alt="close"
                    style={{ cursor: 'pointer' }}
                  />,
                ]}
              />
            </div>
          </div>

          {/* Body - Table */}
          <div className="add-tags-drawer-body">
            {isLoading ? (
              <div className="select-pdf-loading">
                <span className="primary-font-regular">
                  Loading invoices...
                </span>
              </div>
            ) : invoices.length === 0 ? (
              <div className="add-tags-drawer-body-content">
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.NoInvoicesImage}
                  text="No Invoices Available"
                />
              </div>
            ) : (
              <div className="add-tags-drawer-body-content">
                <AllInclusiveTable
                  columns={columns}
                  data={tableData || []}
                  overrideCellWidth={true}
                  customStyles={{
                    borderTop: '0px',
                    borderBottom: '0px',
                    fontColor: '#262626',
                  }}
                  wrapperClassName="select-pdf-template-table"
                />
              </div>
            )}
          </div>
        </>
      );
    } else {
      return (
        <div className="add-tags-drawer-body">
          <div className="select-pdf-loading">
            <span className="primary-font-regular">Work in progress!</span>
          </div>{' '}
        </div>
      );
    }
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <div className="add-tags-drawer">{renderTable()}</div>
    </Drawer>
  );
};

export default SelectPdfTemplateDrawer;
