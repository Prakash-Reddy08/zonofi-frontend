import {
  ALL_ROUTES,
  ScreenStepper,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './erp-column-mapping.scss';
import { clearAppliedFilter, dispatch } from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/seller-components';
import { Skeleton } from '@mui/material';
import { ColumnMapping } from './views/column-mapping';

export const ERPColumnMapping: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const [params] = useSearchParams();
  const [steps, setSteps] = useState<string[]>([]);
  const [activeStep, setActiveStep] = useState<string>('');
  const erpBatchId = params?.get('batchId');

  return (
    <div className="erp-column-mapping">
      <div className="erp-column-mapping-header">
        <div
          className="erp-column-mapping-back-section"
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
        </div>
        <div>
          {false ? (
            <Skeleton animation="wave" variant="text" width={100} />
          ) : (
            <ScreenStepper steps={steps} activeStep={activeStep} />
          )}
        </div>
        <div></div>
      </div>
      <div className="erp-column-mapping-body">
        {false ? (
          <TableSkeleton columnCount={5} />
        ) : false ? (
          <div className="erp-error-screen">
            <span style={theme.fontConfig.regular}>Something went wrong!</span>
          </div>
        ) : (
          <ColumnMapping onMapColumns={() => {}} isMapColumnDisable={false} />
        )}
      </div>
    </div>
  );
};
