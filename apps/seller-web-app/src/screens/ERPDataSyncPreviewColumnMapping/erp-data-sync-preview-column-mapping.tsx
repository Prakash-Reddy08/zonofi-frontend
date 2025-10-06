import React, { useContext } from 'react';
import {
  ALL_ROUTES,
  ScreenStepper,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import './erp-data-sync-preview-column-mapping.scss';
import { clearAppliedFilter, dispatch } from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/seller-components';
import { Skeleton } from '@mui/material';
import { ColumnMappingLayout } from '@zonofi/seller-erp-stack';
import { useERPDataSyncPreviewColumnMapping } from './hooks/use-erp-data-sync-preview-column-mapping';

export const ERPDataSyncPreviewColumnMapping: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const {
    listData,
    setListData,
    columns,
    onSelectValue,
    steps,
    setSteps,
    activeStep,
    setActiveStep,
    isScreenLoading,
    options,
    setOptions,
    headerColumnData,
    columnData,
    rowData,
    onSubmit,
    updateColumnMappingAPIResponse,
    mappedValue,
    totalValue,
    percentage,
    rowNumber,
    onRowNumberChange,
  } = useERPDataSyncPreviewColumnMapping();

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
          {isScreenLoading ? (
            <Skeleton animation="wave" variant="text" width={100} />
          ) : (
            <ScreenStepper steps={steps} activeStep={activeStep} />
          )}
        </div>
        <div></div>
      </div>
      <div className="erp-column-mapping-body">
        {isScreenLoading ? (
          <TableSkeleton columnCount={5} />
        ) : activeStep === 'ERROR' ? (
          <div className="erp-column-mapping-error-screen">
            <span style={theme.fontConfig.regular}>Something went wrong!</span>
          </div>
        ) : (
          <ColumnMappingLayout
            onSubmit={onSubmit}
            columns={columns}
            listData={listData}
            onSelectValue={onSelectValue}
            activeMaster={activeStep}
            options={options}
            headerColumnData={headerColumnData}
            columnData={columnData}
            rowData={rowData}
            updatingMap={updateColumnMappingAPIResponse?.isLoading}
            mappedValue={mappedValue}
            totalValue={totalValue}
            percentage={percentage}
            rowNumber={rowNumber}
            onRowNumberChange={onRowNumberChange}
          />
        )}
      </div>
    </div>
  );
};
