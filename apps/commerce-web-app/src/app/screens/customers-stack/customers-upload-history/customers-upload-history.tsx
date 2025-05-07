import React from 'react';
import './customers-upload-history.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { CustomersUploadHistoryList } from '@zonofi/commerce-customers-stack';
import { ZoButton } from '@zonofi/zo-components';
import { useCustomerUploadHistory } from './use-customer-upload-history';
import { useNavigate } from 'react-router-dom';

export const CustomersUploadHistory: React.FC = () => {
  const navigate = useNavigate();
  const {
    pagination,
    pageSize,
    pageNo,
    setPageNo,
    onClickBack,
    onSelectPage,
    getCustomersBulkUploads,
    getCustomersBulkUploadAPIResponse,
  } = useCustomerUploadHistory();

  return (
    <div className="customers-upload-history">
      <div className="customers-upload-history-header">
        <CustomHeader
          left={['action', 'heading']}
          right={['other', 'pagination']}
          actionJsxElement={
            <img
              src={SHARED_SVGS.LeftArrow}
              className="customers-upload-history-back-icon"
              onClick={onClickBack}
            />
          }
          heading={{
            text: 'Bulk Upload History',
            fontSize: 16,
          }}
          headingStyle={{
            fontSize: 16,
          }}
          extraJSXElements={[
            <ZoButton
              variant="secondary"
              label={'New Upload'}
              onClick={() => {
                navigate(ALL_ROUTES.CUSTOMERS_UPLOAD.path);
              }}
              className="customers-upload-history-new-upload-btn"
              startIcon={<img src={SHARED_SVGS.FileUploadBlue} alt="" />}
            />,
            <ZoButton
              variant="secondary"
              label={'Refresh'}
              onClick={() => {
                getCustomersBulkUploads();
              }}
              className="customers-upload-history-new-upload-btn"
            />,
          ]}
          pagination={{
            startRecord:
              getCustomersBulkUploadAPIResponse?.data?.startRecord ?? 0,
            endRecord: getCustomersBulkUploadAPIResponse?.data?.endRecord ?? 0,
            totalRecords:
              getCustomersBulkUploadAPIResponse?.data?.totalRecords ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              getCustomersBulkUploadAPIResponse?.data?.totalRecords / pageSize
            ),
            setPageSize: onSelectPage,
            pageSize: pageSize,
          }}
        />
      </div>
      <CustomersUploadHistoryList
        data={getCustomersBulkUploadAPIResponse?.data?.records}
        startRecord={getCustomersBulkUploadAPIResponse?.data?.startRecord}
        isLoading={
          getCustomersBulkUploadAPIResponse?.isLoading ||
          getCustomersBulkUploadAPIResponse?.isFetching
        }
      />
    </div>
  );
};
