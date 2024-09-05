import React, { useContext, useEffect } from 'react';
import {
  ALL_ROUTES,
  ScreenStepper,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/seller-components';
import { useERPDataSyncPreview } from './hooks/use-erp-data-sync-preview';
import './erp-data-sync-preview.scss';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ListErpUploadsStatus,
  clearAppliedFilter,
  dispatch,
  useErpUploadBatchDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { Skeleton } from '@mui/material';

export const ERPDataSyncPreview: React.FC = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { theme } = useContext(ThemeContext);
  const erpBatchId = params?.get('batchId');
  const erpBatchStatus = params?.get('status') as ListErpUploadsStatus;

  const [erpBatchDetailsAPI, erpBatchDetailsAPIResponse] =
    useErpUploadBatchDetailsMutation();

  const { steps, activeStep, getActiveStep, getErpStatusTag } =
    useERPDataSyncPreview(
      erpBatchDetailsAPIResponse?.data,
      erpBatchDetailsAPIResponse?.isSuccess
    );

  useEffect(() => {
    if (erpBatchId) {
      erpBatchDetailsAPI({
        erpBatchId,
        params: {
          pageNo: 1,
          pageSize: 20,
        },
      });
    }
  }, []);

  return (
    <div className="erp-data-sync-preview">
      <div className="erp-sync-preview-header">
        <div
          className="erp-sync-preview-back-section"
          style={{ ...theme.fontConfig.semiBold, cursor: 'pointer' }}
          onClick={() => {
            navigate(ALL_ROUTES.BULK_IMPORTS.path, {
              state: 'erp',
            });
            dispatch(clearAppliedFilter());
          }}
        >
          <img alt="back-btn" src={SVGS.BackArrowLT} height={14} width={14} />
          Back
          {/* {getErpStatusTag(erpBatchStatus)} */}
        </div>
        <div>
          {erpBatchDetailsAPIResponse?.isLoading ? (
            <Skeleton animation="wave" variant="text" width={100} />
          ) : (
            <ScreenStepper steps={steps} activeStep={activeStep} />
          )}
        </div>
        <div></div>
      </div>
      <div
        className="erp-sync-preview-body"
        style={{
          backgroundColor: activeStep === 'Column Mapping' ? 'initial' : '#fff',
        }}
      >
        {erpBatchDetailsAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : erpBatchDetailsAPIResponse?.isError ? (
          <div className="erp-error-screen">
            <span style={theme.fontConfig.regular}>Something went wrong!</span>
          </div>
        ) : (
          getActiveStep(activeStep)
        )}
      </div>
    </div>
  );
};
