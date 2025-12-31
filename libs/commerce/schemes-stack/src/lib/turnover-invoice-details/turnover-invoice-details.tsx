import {
  AllInclusiveTable,
  CFA_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
} from '@zonofi/shared';
import React, { useMemo } from 'react';
import { useTurnoverInvoiceDetails } from './hooks';
import { ZoButton, ZoInputTextArea, ZoTooltip } from '@zonofi/zo-components';
import './turnover-invoice-details.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { InvoiceStatusEnum } from '@zonofi/seller-rtk-store';
import {
  EditableCell,
  InvoiceStatusChip,
  ParsingStatusChip,
} from './components';
import Menu from '@mui/material/Menu';

export const TurnoverInvoiceDetails: React.FC = () => {
  const {
    buyerDetails,
    closeRejectPopup,
    columns,
    currentInvoicedItems,
    distributorDetails,
    invoiceObj,
    openRejectPopup,
    pageNo,
    pageSize,
    pagination,
    popupAnchor,
    rejectPopupOpen,
    setPageNo,
    setPageSize,
    summary,
    updateItem,
    navigate,
  } = useTurnoverInvoiceDetails();

  const getColumnData = useMemo(() => {
    return currentInvoicedItems?.map((item) => {
      return {
        skuCode: (
          <EditableCell
            rowId={item?.rowId}
            field={'skuCode'}
            value={item?.skuCode}
            updateItem={updateItem}
          />
        ),
        productName: (
          <div className="product">
            <span className="product-name primary-font-regular">
              {item?.productName}
            </span>
            <span className="text-btn primary-font-semibold">
              Replace Product
            </span>
          </div>
        ),
        hsn: (
          <EditableCell
            rowId={item?.rowId}
            field={'hsn'}
            value={item?.hsn}
            updateItem={updateItem}
          />
        ),
        qty: (
          <EditableCell
            rowId={item?.rowId}
            field={'qty'}
            value={item?.qty}
            updateItem={updateItem}
          />
        ),
        appliedScheme: item?.appliedScheme || '-',
        price: (
          <EditableCell
            rowId={item?.rowId}
            field={'price'}
            value={item?.price}
            updateItem={updateItem}
          />
        ),
        discount: (
          <EditableCell
            rowId={item?.rowId}
            field={'discount'}
            value={item?.discount}
            updateItem={updateItem}
          />
        ),
        totalAmount: (
          <EditableCell
            rowId={item?.rowId}
            field={'totalAmount'}
            value={item?.totalAmount}
            updateItem={updateItem}
          />
        ),
        parsingStatus: <ParsingStatusChip status={item?.parsingStatus} />,
      };
    });
  }, [currentInvoicedItems]);

  return (
    <div className="turnover-invoice-details">
      <div className="turnover-invoice-details-header">
        <div className="turnover-invoice-details-header-left">
          <img
            src={SHARED_SVGS.LeftArrowIcon}
            alt=""
            className="left-arrow-icon"
            onClick={() => {
              navigate(CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICES);
            }}
          />
          <span className="invoice-name primary-font-semibold">
            {invoiceObj?.name ?? '-'}
          </span>
          <InvoiceStatusChip
            status={invoiceObj?.status ?? InvoiceStatusEnum.PAYMENT_PENDING}
          />
        </div>
        <div className="turnover-invoice-details-header-right">
          <div className="submitted-by">
            <span className="submitted-by-heading primary-font-semibold">
              Submitted by:
            </span>
            <span className="submitted-by-name primary-font-regular">
              {invoiceObj?.submittedBy ?? '-'};{' '}
              {invoiceObj?.submittedDate ?? '-'}
            </span>
          </div>
          <div className="header-right-separator" />
          <ZoTooltip
            title={
              <ul>
                <li className="primary-font-regular">
                  Open in a new tab with a click.
                </li>
                <li className="primary-font-regular">
                  Right-click and choose Split view to see pages side by side.
                </li>
              </ul>
            }
            hideIcon={true}
          >
            <a className="view-invoice-btn" href={''} target="_blank">
              <span className="view-invoice-btn-text primary-font-regular">
                View Invoice
              </span>
              <img src={SHARED_SVGS.Navigation} alt="" />
            </a>
          </ZoTooltip>
          {invoiceObj?.status !== InvoiceStatusEnum.PAYMENT_PENDING && (
            <img src={SHARED_SVGS.EditIconBlack} alt="" className="edit-icon" />
          )}
        </div>
      </div>
      <div className="turnover-invoice-details-summary">
        <div className="summary-card">
          <div className="summary-card-header">
            <span className="summary-card-header-text primary-font-bold">
              Distributor / CFA Details
            </span>
            <ZoButton
              label={'Remap'}
              onClick={() => {}}
              startIcon={<img src={SHARED_SVGS.ReplaceBlueIcon} alt="" />}
              className="remap-btn"
            />
          </div>
          <div className="summary-card-body">
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Firm Name:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {distributorDetails?.name}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Address:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {distributorDetails?.address}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Phone Number:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {distributorDetails.phone}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Email ID:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {distributorDetails?.emailId}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                GST Number:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {distributorDetails?.gstNumber}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Invoice Number:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {distributorDetails?.invoiceNumber}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Invoice Date:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {distributorDetails?.invoiceDate}
              </span>
            </div>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-card-header">
            <span className="summary-card-header-text primary-font-bold">
              Buyer Details
            </span>
            <ZoButton
              label={'Remap'}
              onClick={() => {}}
              startIcon={<img src={SHARED_SVGS.ReplaceBlueIcon} alt="" />}
              className="remap-btn"
            />
          </div>
          <div className="summary-card-body">
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Firm Name:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {buyerDetails?.name}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Address:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {buyerDetails?.address}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Phone Number:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {buyerDetails.phone}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Email ID:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {buyerDetails?.emailId}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                GST Number:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {buyerDetails?.gstNumber}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Ordered Date:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {buyerDetails?.invoiceDate}
              </span>
            </div>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-card-header">
            <span className="summary-card-header-text primary-font-bold">
              Summary
            </span>
          </div>
          <div className="summary-card-amount">
            <div className="amount-container">
              <div className="amount-container-item">
                <span className="amount-container-item-heading primary-font-semibold">
                  Total Invoice Amount
                </span>
                <span className="amount-container-item-text primary-font-bold">
                  {summary?.totalAmount}
                </span>
              </div>
              <div className="amount-container-item">
                <span className="amount-container-item-heading primary-font-semibold">
                  Our Products Amount
                </span>
                <span className="amount-container-item-text primary-font-bold">
                  {summary?.productsAmount}
                </span>
              </div>
            </div>
          </div>
          <div className="contribution-amount">
            <span className="contribution-amount-header primary-font-semibold">
              Contribution amount
            </span>
            <span className="contribution-amount-content primary-font-bold">
              {summary?.contributedAmount}
            </span>
          </div>
        </div>
      </div>
      <div className="turnover-invoice-details-table">
        <div className="turnover-invoice-details-table-header">
          <CustomHeader
            left={['heading']}
            right={['search', 'filter', 'columns', 'break', 'pagination']}
            pagination={{
              startRecord: pagination.startRecord,
              endRecord: pagination.endRecord,
              lastPage: pagination.totalRecords / pageSize,
              pageNo: pageNo,
              setPageNo: setPageNo,
              totalRecords: pagination.totalRecords,
              pageSize: pageSize,
              setPageSize: setPageSize,
            }}
            search={{
              placeholderText: 'Search Invoice Items',
              handleKeyEnter: () => {},
              showEnterIcon: true,
            }}
            filter={{}}
            columnsFilter={{ columns: [] }}
          />
        </div>
        <AllInclusiveTable columns={columns} data={getColumnData} />
      </div>
      {invoiceObj?.status === InvoiceStatusEnum.PAYMENT_PENDING && (
        <div className="turnover-invoice-details-footer">
          <Menu
            open={rejectPopupOpen}
            anchorEl={popupAnchor}
            onClose={closeRejectPopup}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            sx={{
              '& .MuiList-root': {
                padding: '0px',
              },
            }}
          >
            <div className="reject-popup">
              <div className="reject-popup-header">
                <span className="reject-popup-header-text primary-font-semibold">
                  Reason for Rejection
                </span>
                <img src="" alt="" />
              </div>
              <div className="reject-popup-body">
                <ZoInputTextArea
                  onChange={(
                    e: React.ChangeEvent<HTMLTextAreaElement>
                  ): void => {}}
                  placeholder="Enter"
                  minRows={3}
                  inputTextAreaStyle={{
                    resize: 'none',
                  }}
                />
              </div>
              <div className="reject-popup-buttons">
                <ZoButton
                  onClick={() => {}}
                  className="reject-btn"
                  label={'Reject'}
                />
                <ZoButton
                  onClick={closeRejectPopup}
                  className="cancel-btn"
                  label={'Cancel'}
                />
              </div>
            </div>
          </Menu>
          <ZoButton
            onClick={openRejectPopup}
            label={'Reject'}
            className="reject-btn"
            startIcon={<img src={SHARED_SVGS.CloseWhiteIcon} alt="" />}
          />
          <ZoButton
            onClick={() => {}}
            label={'Approve'}
            className="approve-btn"
            startIcon={<img src={SHARED_SVGS.WhiteTick} alt="" />}
          />
        </div>
      )}
    </div>
  );
};
