import React, { useContext } from 'react';
import {
  ALL_ROUTES,
  ScreenStepper,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/seller-components';
import { useERPDataSyncPreview } from './hooks/use-erp-data-sync-preview';
import './erp-data-sync-preview.scss';
import { useNavigate } from 'react-router-dom';
import { clearAppliedFilter, dispatch } from '@zonofi/seller-rtk-store';
import { Skeleton } from '@mui/material';

export const ERPDataSyncPreview: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);

  const {
    steps,
    activeStep,
    getActiveStep,
    getErpStatusTag,
    erpBatchDetailsAPIResponse,
  } = useERPDataSyncPreview();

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
