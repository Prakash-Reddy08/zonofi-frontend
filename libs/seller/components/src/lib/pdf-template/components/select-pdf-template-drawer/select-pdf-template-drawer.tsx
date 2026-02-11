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
import {
  useAppSelector,
  getWorkspaceId,
  usePreviewDocumentMutation,
  UserSelectedZoFileResponse,
} from '@zonofi/seller-rtk-store';
import { triggerToastMessage } from '@zonofi/seller-design-system';
import moment from 'moment';
import { useSelectPdfTemplate } from './useSelectPdfTemplate';

interface SelectPdfTemplateDrawerProps {
  open: boolean;
  onClose: () => void;
  activeTemplate: UserSelectedZoFileResponse;
  setActiveTemplate: (template: any) => void;
  setContent: (content: string) => void;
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
  activeTemplate,
  setActiveTemplate,
  setContent,
}: SelectPdfTemplateDrawerProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [previewDocument, { isLoading: isPreviewLoading }] =
    usePreviewDocumentMutation();

  const [selectedInvoiceId, setSelectedInvoiceId] = useState();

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

  // Handle invoice selection and preview
  const handleSelectInvoice = async (invoice: any) => {
    if (!workspaceId) {
      triggerToastMessage({
        message: 'Workspace ID not found',
        type: 'error',
      });
      return;
    }
    setSelectedInvoiceId(invoice?.id);
    try {
      const response = await previewDocument({
        params: {
          workspaceId: workspaceId,
        },
        body: {
          documentType: 'invoice',
          documentNumber: invoice.invoiceNumber,
        },
      }).unwrap();

      setActiveTemplate({
        ...activeTemplate,
        selectedDocumentNumber: invoice.invoiceNumber,
      });
      setContent(response.data.html);

      triggerToastMessage({
        message: 'Invoice selected successfully',
        type: 'success',
      });

      onClose();
    } catch (error: any) {
      console.error('Error previewing document:', error);
      triggerToastMessage({
        message: error?.data?.message || 'Failed to preview invoice',
        type: 'error',
      });
    } finally {
      setSelectedInvoiceId(null);
    }
  };

  const tableData = useMemo(() => {
    return invoices.map((inv, index) => {
      const serialNumber = (pageNo - 1) * pageSize + index + 1;
      const isSelecting = selectedInvoiceId === inv.id;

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
            onClick={() => handleSelectInvoice(inv)}
            disabled={isSelecting || isPreviewLoading}
          >
            {isSelecting ? 'Selecting...' : 'Select'}
          </button>
        ),
      };
    });
  }, [invoices, pageNo, pageSize, selectedInvoiceId, isPreviewLoading]);

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <div className="add-tags-drawer">
        {/* Header */}
        <div className="add-tags-drawer-header">
          <div className="add-tags-drawer-header-left">
            <div className="add-tags-drawer-header-text primary-font-semibold">
              Select Invoice
            </div>
          </div>

          <div className="add-tags-drawer-header-right">
            <img
              src={SHARED_SVGS.searchIcon}
              className="add-tags-drawer-header-icon"
              alt="search"
            />

            <img
              src={SHARED_SVGS.ArrowLeft}
              className="add-tags-drawer-header-icon"
              onClick={() => setPageNo(Math.max(1, pageNo - 1))}
              style={{
                cursor: pageNo === 1 ? 'not-allowed' : 'pointer',
                opacity: pageNo === 1 ? 0.4 : 1,
              }}
              alt="previous"
            />

            <img
              src={SHARED_SVGS.ArrowRight}
              className="add-tags-drawer-header-icon"
              onClick={() => {
                if (pageNo < Math.ceil(totalCount / pageSize)) {
                  setPageNo(pageNo + 1);
                }
              }}
              style={{
                cursor:
                  pageNo >= Math.ceil(totalCount / pageSize)
                    ? 'not-allowed'
                    : 'pointer',
                opacity: pageNo >= Math.ceil(totalCount / pageSize) ? 0.4 : 1,
              }}
              alt="next"
            />

            <span className="add-tags-drawer-header-pagination primary-font-regular">
              {startRecord} - {endRecord} of {totalCount}
            </span>

            <select
              value={pageSize}
              onChange={(e) => onSelectPageSize(Number(e.target.value))}
              className="add-tags-drawer-header-page-select primary-font-regular"
            >
              <option value={20}>20 / Page</option>
              <option value={50}>50 / Page</option>
              <option value={100}>100 / Page</option>
            </select>

            <img
              src={SHARED_SVGS.CloseCrossIcon}
              className="add-tags-drawer-header-icon"
              onClick={onClose}
              alt="close"
            />
          </div>
        </div>

        {/* Body - Table */}
        <div className="add-tags-drawer-body">
          {isLoading ? (
            <div className="select-pdf-loading">
              <span className="primary-font-regular">Loading invoices...</span>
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
      </div>
    </Drawer>
  );
};

export default SelectPdfTemplateDrawer;
