import React from 'react';
import { SVGS } from '../Assets';
import './manage-account.scss';
import { ZoButton, ZoDatePicker, ZoToast } from '@zonofi/zo-components';
import { useManageAccount } from './hooks/use-manage-account';
import { DataFlushEnum, DeleteStatusEnum } from '@zonofi/seller-rtk-store';
import { DeleteModal } from './common';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  IndividualCustomersDeletions,
  IndividualProductsDeletions,
} from '@zonofi/seller-design-system';

interface ManageAccountProps {}

export const ManageAccount: React.FC<ManageAccountProps> = ({}) => {
  const {
    selectedSection,
    selectedSubType,
    setSelectedSubType,
    onSectionClick,
    onDeleteClick,
    closeDeleteModal,
    onOpenDeleteModal,
    openDeleteModal,
    companyDetails,
    dateRange,
    setDateRange,
    threadsDateRange,
    setThreadsDateRange,
    toastObj,
    isDataBeingFlushed,
    drawerOpen,
    setDrawerOpen,
    deletionStatus,
    setDeletionStatus,
  } = useManageAccount();

  console.log('deletionStatus', deletionStatus);

  return (
    <div className="manage-account-container">
      <div className="manage-account primary-font-regular">
        <div className="manage-account-section">
          <div
            className="manage-account-section-header"
            onClick={() => onSectionClick(DataFlushEnum.TRANSACTIONS)}
          >
            <div className="manage-account-section-header-left">
              <img
                src={SVGS.Transactions}
                alt=""
                className="manage-account-section-header-left-icon"
              />
              <div className="manage-account-section-header-left-text">
                <span className="manage-account-section-header-left-text-heading primary-font-semibold">
                  Transactions
                </span>
                <span className="manage-account-section-header-left-text-subheading primary-font-regular">
                  Delete orders, invoices, payments
                </span>
              </div>
            </div>
            <div className="manage-account-section-header-right">
              <img
                src={
                  selectedSection === DataFlushEnum.TRANSACTIONS
                    ? SVGS.ArrowUp
                    : SVGS.ArrowDown
                }
                alt=""
                className="manage-section-header-right-icon"
              />
            </div>
          </div>
          {selectedSection === DataFlushEnum.TRANSACTIONS && (
            <div className="manage-account-section-body">
              <div className="manage-account-section-body-header">
                <span className="manage-account-section-body-header-left primary-font-semibold">
                  Select date range to delete
                </span>
                {/* <div className="manage-account-section-body-header-right">
                  <span className="header-right-text">Total Orders: 12</span>•
                  <span className="header-right-text">Total Invoices: 12</span>•
                  <span className="header-right-text">Total Payments: 12</span>
                </div> */}
              </div>
              <div className="manage-account-section-body-content">
                <ZoDatePicker
                  label={''}
                  onChange={(val) => {
                    setDateRange((prev) => ({
                      ...prev,
                      startDate: val,
                    }));
                  }}
                  placeholder="Start Date"
                  title="Start Date"
                  value={dateRange.startDate}
                  startAdornment={
                    <img
                      src={SHARED_SVGS.CalendarIcon}
                      className="field-date-calendar"
                    />
                  }
                />
                <img src={SVGS.RightArrowBlack} alt="" />
                <ZoDatePicker
                  label={''}
                  onChange={(val) => {
                    setDateRange((prev) => ({
                      ...prev,
                      endDate: val,
                    }));
                  }}
                  placeholder="End Date"
                  title="End Date"
                  value={dateRange.endDate}
                  startAdornment={
                    <img
                      src={SHARED_SVGS.CalendarIcon}
                      className="field-date-calendar"
                    />
                  }
                />
              </div>
              <div className="manage-account-section-body-warning">
                <div className="manage-account-section-body-warning-content">
                  <img
                    src={SVGS.InfoBlack}
                    alt=""
                    className="manage-account-section-body-warning-content-icon"
                  />
                  <span className="manage-account-section-body-warning-content-text seller-font-size-regular">
                    Warning: This will permanently delete all order, invoice,
                    and payment data for the selected period. This action cannot
                    be undone.
                  </span>
                </div>
                <ZoButton
                  onClick={() => {
                    if (dateRange.startDate && dateRange.endDate)
                      onOpenDeleteModal();
                  }}
                  label={'Delete'}
                  className="manage-account-section-body-warning-button"
                />
              </div>
            </div>
          )}
        </div>
        <div className="manage-account-section">
          <div
            className="manage-account-section-header"
            onClick={() => onSectionClick(DataFlushEnum.CUSTOMERS)}
          >
            <div className="manage-account-section-header-left">
              <img
                src={SVGS.CustomersBlack}
                alt=""
                className="manage-account-section-header-left-icon"
              />
              <div className="manage-account-section-header-left-text">
                <span className="manage-account-section-header-left-text-heading primary-font-semibold">
                  Customers
                </span>
                <span className="manage-account-section-header-left-text-subheading primary-font-regular">
                  Delete Trial/All customers
                </span>
              </div>
            </div>
            <div className="manage-account-section-header-right">
              <img
                src={
                  selectedSection === DataFlushEnum.CUSTOMERS
                    ? SVGS.ArrowUp
                    : SVGS.ArrowDown
                }
                alt=""
                className="manage-section-header-right-icon"
              />
            </div>
          </div>
          {selectedSection === DataFlushEnum.CUSTOMERS && (
            <div className="manage-account-section-body">
              <div className="manage-account-section-body-header">
                <span className="manage-account-section-body-header-left primary-font-semibold">
                  Choose which customers you want to delete?
                </span>
              </div>
              <div className="manage-account-section-body-content">
                <div
                  className={`manage-account-section-body-content-option${
                    selectedSubType === DataFlushEnum.TRAILCUSTOMERS
                      ? '-selected'
                      : ''
                  }`}
                  onClick={() =>
                    setSelectedSubType(DataFlushEnum.TRAILCUSTOMERS)
                  }
                >
                  <img
                    src={
                      selectedSubType === DataFlushEnum.TRAILCUSTOMERS
                        ? SVGS.SelectedRadio
                        : SVGS.UnselectedRadio
                    }
                    width={20}
                    height={20}
                    alt=""
                    className="manage-account-section-body-content-option-radio"
                  />
                  <div className="manage-account-section-body-content-option-text">
                    <span className="heading">{`Trial Customers`}</span>
                    <span className="sub-heading">
                      Customers created for demo purposes
                    </span>
                  </div>
                </div>
                <div
                  className={`manage-account-section-body-content-option${
                    selectedSubType === DataFlushEnum.ALLCUSTOMERS
                      ? '-selected'
                      : ''
                  }`}
                  onClick={() => setSelectedSubType(DataFlushEnum.ALLCUSTOMERS)}
                >
                  <img
                    src={
                      selectedSubType === DataFlushEnum.ALLCUSTOMERS
                        ? SVGS.SelectedRadio
                        : SVGS.UnselectedRadio
                    }
                    width={20}
                    height={20}
                    alt=""
                    className="manage-account-section-body-content-option-radio"
                  />
                  <div className="manage-account-section-body-content-option-text">
                    <span className="heading">{`All Customers`}</span>
                    <span className="sub-heading">
                      Customers created for demo and personal
                    </span>
                  </div>
                </div>
                <div
                  className={`manage-account-section-body-content-option${
                    deletionStatus === DeleteStatusEnum.INDIVIDUALCUSTOMER
                      ? '-individualselected'
                      : ''
                  }`}
                  onClick={() => {
                    setDeletionStatus(DeleteStatusEnum.INDIVIDUALCUSTOMER);
                    setSelectedSubType(null);
                    setDrawerOpen({
                      action: true,
                      status: DeleteStatusEnum.INDIVIDUALCUSTOMER,
                    });
                  }}
                >
                  <div className="manage-account-section-body-content-option-text">
                    <span className="heading">{`Select Individual customer`}</span>
                    <span className="sub-heading">
                      Select individual customers to delete
                    </span>
                  </div>
                </div>
              </div>
              <div className="manage-account-section-body-warning">
                <div className="manage-account-section-body-warning-content">
                  <img
                    src={SVGS.InfoBlack}
                    alt=""
                    className="manage-account-section-body-warning-content-icon"
                  />
                  <span className="manage-account-section-body-warning-content-text seller-font-size-regular">
                    Warning: This will permanently delete selected customers.
                    This action cannot be undone.
                  </span>
                </div>
                <ZoButton
                  onClick={() => {
                    selectedSubType && onOpenDeleteModal();
                  }}
                  label={'Delete'}
                  className="manage-account-section-body-warning-button"
                />
              </div>
            </div>
          )}
        </div>
        <div className="manage-account-section">
          <div
            className="manage-account-section-header"
            onClick={() => onSectionClick(DataFlushEnum.PRODUCTS)}
          >
            <div className="manage-account-section-header-left">
              <img
                src={SVGS.ProductsBlack}
                alt=""
                className="manage-account-section-header-left-icon"
              />
              <div className="manage-account-section-header-left-text">
                <span className="manage-account-section-header-left-text-heading primary-font-semibold">
                  Products
                </span>
                <span className="manage-account-section-header-left-text-subheading primary-font-regular">
                  Delete Trial/All products
                </span>
              </div>
            </div>
            <div className="manage-account-section-header-right">
              <img
                src={
                  selectedSection === DataFlushEnum.PRODUCTS
                    ? SVGS.ArrowUp
                    : SVGS.ArrowDown
                }
                alt=""
                className="manage-section-header-right-icon"
              />
            </div>
          </div>
          {selectedSection === DataFlushEnum.PRODUCTS && (
            <div className="manage-account-section-body">
              <div className="manage-account-section-body-header">
                <span className="manage-account-section-body-header-left primary-font-semibold">
                  Choose which products you want to delete?
                </span>
              </div>
              <div className="manage-account-section-body-content">
                <div
                  className={`manage-account-section-body-content-option${
                    selectedSubType === DataFlushEnum.TRAILPRODUCTS
                      ? '-selected'
                      : ''
                  }`}
                  onClick={() =>
                    setSelectedSubType(DataFlushEnum.TRAILPRODUCTS)
                  }
                >
                  <img
                    src={
                      selectedSubType === DataFlushEnum.TRAILPRODUCTS
                        ? SVGS.SelectedRadio
                        : SVGS.UnselectedRadio
                    }
                    width={20}
                    height={20}
                    alt=""
                    className="manage-account-section-body-content-option-radio"
                  />
                  <div className="manage-account-section-body-content-option-text">
                    <span className="heading">{`Trial Products`}</span>
                    <span className="sub-heading">
                      Products created for demo purposes
                    </span>
                  </div>
                </div>
                <div
                  className={`manage-account-section-body-content-option${
                    selectedSubType === DataFlushEnum.ALLPRODUCTS
                      ? '-selected'
                      : ''
                  }`}
                  onClick={() => setSelectedSubType(DataFlushEnum.ALLPRODUCTS)}
                >
                  <img
                    src={
                      selectedSubType === DataFlushEnum.ALLPRODUCTS
                        ? SVGS.SelectedRadio
                        : SVGS.UnselectedRadio
                    }
                    width={20}
                    height={20}
                    alt=""
                    className="manage-account-section-body-content-option-radio"
                  />
                  <div className="manage-account-section-body-content-option-text">
                    <span className="heading">{`All Products`}</span>
                    <span className="sub-heading">
                      Products created for demo and personal
                    </span>
                  </div>
                </div>
                <div
                  className={`manage-account-section-body-content-option${
                    deletionStatus === DeleteStatusEnum.INDIVIDUALPRODUCT
                      ? '-individualselected'
                      : ''
                  }`}
                  onClick={() => {
                    setDeletionStatus(DeleteStatusEnum.INDIVIDUALPRODUCT);
                    setSelectedSubType(null);
                    setDrawerOpen({
                      action: true,
                      status: DeleteStatusEnum.INDIVIDUALPRODUCT,
                    });
                  }}
                >
                  <div className="manage-account-section-body-content-option-text">
                    <span className="heading">{`Select Individual Products`}</span>
                    <span className="sub-heading">
                      Select individual products to delete
                    </span>
                  </div>
                </div>
              </div>
              <div className="manage-account-section-body-warning">
                <div className="manage-account-section-body-warning-content">
                  <img
                    src={SVGS.InfoBlack}
                    alt=""
                    className="manage-account-section-body-warning-content-icon"
                  />
                  <span className="manage-account-section-body-warning-content-text seller-font-size-regular">
                    Warning: This will permanently delete selected products.
                    This action cannot be undone.
                  </span>
                </div>
                <ZoButton
                  onClick={() => {
                    selectedSubType && onOpenDeleteModal();
                  }}
                  label={'Delete'}
                  className="manage-account-section-body-warning-button"
                />
              </div>
            </div>
          )}
        </div>
        <div className="manage-account-section">
          <div
            className="manage-account-section-header"
            onClick={() => onSectionClick(DataFlushEnum.CHANNELDATA)}
          >
            <div className="manage-account-section-header-left">
              <img
                src={SVGS.ThreadsIcon}
                alt=""
                className="manage-account-section-header-left-icon"
              />
              <div className="manage-account-section-header-left-text">
                <span className="manage-account-section-header-left-text-heading primary-font-semibold">
                  Threads
                </span>
                <span className="manage-account-section-header-left-text-subheading primary-font-regular">
                  Delete all thread conversations.
                </span>
              </div>
            </div>
            <div className="manage-account-section-header-right">
              <img
                src={
                  selectedSection === DataFlushEnum.CHANNELDATA
                    ? SVGS.ArrowUp
                    : SVGS.ArrowDown
                }
                alt=""
                className="manage-section-header-right-icon"
              />
            </div>
          </div>
          {selectedSection === DataFlushEnum.CHANNELDATA && (
            <div className="manage-account-section-body">
              <div className="manage-account-section-body-header">
                <span className="manage-account-section-body-header-left primary-font-semibold">
                  Select date range to delete
                </span>
              </div>
              <div className="manage-account-section-body-content">
                <ZoDatePicker
                  label={''}
                  onChange={(val) => {
                    setThreadsDateRange((prev) => ({
                      ...prev,
                      startDate: val,
                    }));
                  }}
                  placeholder="Start Date"
                  title="Start Date"
                  value={threadsDateRange.startDate}
                  startAdornment={
                    <img
                      src={SHARED_SVGS.CalendarIcon}
                      className="field-date-calendar"
                    />
                  }
                />
                <img src={SVGS.RightArrowBlack} alt="" />
                <ZoDatePicker
                  label={''}
                  onChange={(val) => {
                    setThreadsDateRange((prev) => ({
                      ...prev,
                      endDate: val,
                    }));
                  }}
                  placeholder="End Date"
                  title="End Date"
                  value={threadsDateRange.endDate}
                  startAdornment={
                    <img
                      src={SHARED_SVGS.CalendarIcon}
                      className="field-date-calendar"
                    />
                  }
                />
              </div>
              <div className="manage-account-section-body-warning">
                <div className="manage-account-section-body-warning-content">
                  <img
                    src={SVGS.InfoBlack}
                    alt=""
                    className="manage-account-section-body-warning-content-icon"
                  />
                  <span className="manage-account-section-body-warning-content-text seller-font-size-regular">
                    This will permanently delete all thread conversation data
                    for all customers within the selected period. WhatsApp
                    conversation data will remain unaffected. This action cannot
                    be undone.
                  </span>
                </div>
                <ZoButton
                  onClick={() => {
                    if (threadsDateRange.startDate && threadsDateRange.endDate)
                      onOpenDeleteModal();
                  }}
                  label={'Delete'}
                  className="manage-account-section-body-warning-button"
                />
              </div>
            </div>
          )}
        </div>
        {/* <div className="manage-account-section">
          <div
            className="manage-account-section-header"
            onClick={() => onSectionClick(DataFlushEnum.ALLDATA)}
          >
            <div className="manage-account-section-header-left">
              <img
                src={SVGS.UserBlack}
                alt=""
                className="manage-account-section-header-left-icon"
              />
              <div className="manage-account-section-header-left-text">
                <span className="manage-account-section-header-left-text-heading primary-font-semibold">
                  Delete Account
                </span>
                <span className="manage-account-section-header-left-text-subheading primary-font-regular">
                  Permanently delete your account
                </span>
              </div>
            </div>
            <div className="manage-account-section-header-right">
              <img
                src={
                  selectedSection === DataFlushEnum.ALLDATA
                    ? SVGS.ArrowUp
                    : SVGS.ArrowDown
                }
                alt=""
                className="manage-section-header-right-icon"
              />
            </div>
          </div>
          {selectedSection === DataFlushEnum.ALLDATA && (
            <div className="manage-account-section-body">
              <div className="manage-account-section-body-warning">
                <div className="manage-account-section-body-warning-content">
                  <img
                    src={SVGS.InfoBlack}
                    alt=""
                    className="manage-account-section-body-warning-content-icon"
                  />
                  <span className="manage-account-section-body-warning-content-text seller-font-size-regular">
                    When you delete your account your entire data will be
                    permanently removed
                  </span>
                </div>
              </div>
              <div className="manage-account-delete-body-content">
                <img
                  src=""
                  alt=""
                  className="manage-account-delete-body-content-image"
                />
                <div className="manage-account-delete-body-content-text">
                  <span className="heading primary-font-semibold">
                    {companyDetails?.companyName}
                  </span>
                  <span className="sub-heading primary-font-regular">
                    {companyDetails?.gstIn ?? '-'}
                  </span>
                </div>
                <ZoButton
                  label={'Delete'}
                  onClick={() => {
                    selectedSection === DataFlushEnum.ALLDATA &&
                      onOpenDeleteModal();
                  }}
                  className="manage-account-delete-body-content-button"
                />
              </div>
            </div>
          )}
        </div> */}
      </div>
      {drawerOpen?.action &&
        (() => {
          const isCustomer =
            drawerOpen?.status === DeleteStatusEnum.INDIVIDUALCUSTOMER;
          const Component = isCustomer
            ? IndividualCustomersDeletions
            : IndividualProductsDeletions;

          const handleClose = () =>
            setDrawerOpen({
              action: false,
              status: null,
            });

          return (
            <Component
              drawerOpen={drawerOpen.action}
              onClose={handleClose}
              type={deletionStatus}
              setDeletionStatus={setDeletionStatus}
            />
          );
        })()}

      <ZoToast
        displayToast={toastObj.displayToast}
        toastMessage={toastObj.toastMessage}
        startAdornment={<SHARED_SVGS.VerificationSuccess />}
      />
      {openDeleteModal && (
        <DeleteModal
          type={selectedSubType ?? selectedSection}
          onDeleteClick={onDeleteClick}
          onClose={closeDeleteModal}
          isLoading={isDataBeingFlushed}
        />
      )}
    </div>
  );
};
