import {
  LinearProgress,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
} from '@mui/material';
import { MasterEnum } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import React from 'react';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import { useErpSyncConfigMapping } from '../hooks/use-erp-sync-config-mapping';

interface MappingProps {
  onMappingComplete: () => void;
  defaultSelectedMaster?: MasterEnum;
}

export const ERPSyncConfigMapping: React.FC<MappingProps> = ({
  onMappingComplete,
  defaultSelectedMaster,
}) => {
  const {
    selectedMaster,
    setSelectedMaster,
    getErpColumnMappingResponse,
    error,
    rowNumber,
    setRowNumber,
    getColumnMapping,
    SHARED_SVGS,
    columns,
    tableData,
    mappedValue,
    totalValue,
    percentage,
    updateColumnMappingAPIResponse,
    onSubmit,
    mastersDropdownOptions,
  } = useErpSyncConfigMapping({
    defaultSelectedMaster,
    onMappingComplete,
  });

  return (
    <div className="erp-config-mapping">
      <div className="erp-config-mapping-select-master">
        <div className="erp-config-mapping-select-master-title">
          <span className="primary-font-semibold">Column Mapping</span>
          <span className="primary-font-regular">
            Select the master from the dropdown to view the column mapping.
          </span>
        </div>
        <div>
          <Select
            name=""
            value={selectedMaster}
            onChange={(e) => setSelectedMaster(e.target.value)}
            input={
              <OutlinedInput label="" sx={{ fontSize: 13 }} placeholder="" />
            }
            MenuProps={{
              PaperProps: {
                style: { fontSize: 13 },
              },
            }}
            sx={{
              borderRadius: 1.5, // 6px = 1.5 * 4
              minWidth: 300,
              fontSize: 14,
            }}
            className="primary-font-regular"
          >
            {mastersDropdownOptions.map(({ key, label, value }) => (
              <MenuItem key={key} value={value || label}>
                <ListItemText disableTypography primary={label} sx={{ m: 0 }} />
              </MenuItem>
            ))}
          </Select>
        </div>
      </div>
      {getErpColumnMappingResponse?.isLoading ? (
        <TableSkeleton columnCount={3} />
      ) : error ? (
        <div className="erp-config-error">
          <span className="primary-font-regular">Something went wrong!</span>
        </div>
      ) : (
        <>
          <div className="column-mapping-row-input primary-font-regular">
            <img src={SHARED_SVGS.InfoIconBlack} alt="" />
            Header starts from Row
            <ZoInputText
              customZoInputContainerStyle={{
                width: '44px',
              }}
              name=""
              onBlur={() => {}}
              inputFieldProps={{
                onChange: (e) => {
                  setRowNumber(e.target.valueAsNumber);
                  if (e.target.valueAsNumber && e.target.valueAsNumber > 0) {
                    getColumnMapping(e.target.valueAsNumber);
                  }
                },
                type: 'number',
                value: rowNumber,
              }}
            />
          </div>
          <div className="erp-config-mapping-table">
            <AllInclusiveTable
              columns={columns}
              data={tableData || []}
              overrideCellWidth={true}
            />
          </div>
          <div className="mapping-footer">
            <div className="mapping-footer-progress">
              <span className="mapping-progress-text primary-font-regular">{`${mappedValue}/${totalValue} Mapped`}</span>
              <span className="mapping-progress-text">•</span>
              <LinearProgress
                variant="determinate"
                value={percentage}
                sx={{
                  height: '12px',
                  borderRadius: '30px',
                  width: '100%',
                  [`&.MuiLinearProgress-colorPrimary`]: {
                    backgroundColor: '#F1F2F4',
                  },
                  [`& .MuiLinearProgress-bar1Determinate`]: {
                    borderRadius: 5,
                    backgroundColor: '#32A7E8',
                  },
                }}
              />
              <span className="mapping-progress-percentage primary-font-semibold">
                {percentage}%
              </span>
            </div>
            <div className="mapping-footer-btns primary-font-semibold">
              <ZoButton
                onClick={onSubmit}
                isLoading={updateColumnMappingAPIResponse?.isLoading}
                label="Map Now"
                disabled={updateColumnMappingAPIResponse?.isLoading}
                style={{
                  width: 'max-content',
                }}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
};
