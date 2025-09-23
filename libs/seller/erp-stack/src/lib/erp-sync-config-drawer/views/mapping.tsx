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
import { ZoInputText } from '@zonofi/zo-components';
import { useMapping } from '../hooks/use-mapping';

interface MappingProps {
  onMappingComplete: () => void;
  defaultSelectedMaster?: MasterEnum;
}

export const Mapping: React.FC<MappingProps> = ({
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
    getData,
    mappedValue,
    totalValue,
    percentage,
    updateColumnMappingAPIResponse,
    onSubmit,
  } = useMapping({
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
            onChange={(e) => {
              setSelectedMaster(e?.target?.value);
            }}
            input={
              <OutlinedInput
                label={''}
                sx={{ fontSize: 13 }}
                placeholder={''}
              />
            }
            MenuProps={{
              PaperProps: {
                style: {
                  fontSize: 13,
                },
              },
            }}
            style={{
              borderRadius: 6,
              minWidth: 300,
            }}
          >
            <MenuItem key={'customer'} value={'Customer Master'}>
              <ListItemText
                disableTypography
                primary={'Customer Master'}
                sx={{ margin: 0 }}
              />
            </MenuItem>
            <MenuItem key={'product'} value={'Product Master'}>
              <ListItemText
                disableTypography
                primary={'Product Master'}
                sx={{ margin: 0 }}
              />
            </MenuItem>
            <MenuItem key={'invoice'} value={'Invoice Master'}>
              <ListItemText
                disableTypography
                primary={'Invoice Master'}
                sx={{ margin: 0 }}
              />
            </MenuItem>
            <MenuItem key={'ledger'} value={'Ledger Master'}>
              <ListItemText
                disableTypography
                primary={'Ledger Master'}
                sx={{ margin: 0 }}
              />
            </MenuItem>
            <MenuItem key={'pricelist'} value={'PriceList'}>
              <ListItemText
                disableTypography
                primary={'Price List'}
                sx={{ margin: 0 }}
              />
            </MenuItem>
            <MenuItem key={'order'} value={'Order Inbound'}>
              <ListItemText
                disableTypography
                primary={'Order Inbound'}
                sx={{ margin: 0 }}
              />
            </MenuItem>
            <MenuItem key={'cart'} value={'Cart Inbound'}>
              <ListItemText
                disableTypography
                primary={'Cart Inbound'}
                sx={{ margin: 0 }}
              />
            </MenuItem>
            <MenuItem key={'cfa'} value={'Cfa Master'}>
              <ListItemText
                disableTypography
                primary={'Cfa Master'}
                sx={{ margin: 0 }}
              />
            </MenuItem>
            <MenuItem key={'division'} value={'Division Master'}>
              <ListItemText
                disableTypography
                primary={'Division Master'}
                sx={{ margin: 0 }}
              />
            </MenuItem>
            <MenuItem key={'customer beat plan'} value={'Customer Beat Plan'}>
              <ListItemText
                disableTypography
                primary={'Customer Beat Plan'}
                sx={{ margin: 0 }}
              />
            </MenuItem>
            <MenuItem key={'route beat plan'} value={'Route Beat Plan'}>
              <ListItemText
                disableTypography
                primary={'Route Beat Plan'}
                sx={{ margin: 0 }}
              />
            </MenuItem>
            <MenuItem key={'trial balance'} value={'Trial Balance'}>
              <ListItemText
                disableTypography
                primary={'Trial Balance'}
                sx={{ margin: 0 }}
              />
            </MenuItem>
          </Select>
        </div>
      </div>
      {getErpColumnMappingResponse?.isLoading ? (
        <TableSkeleton columnCount={5} />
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
              data={getData() || []}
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
              <div
                className={`erp-footer-btn-primary `}
                onClick={
                  updateColumnMappingAPIResponse?.isLoading
                    ? () => {}
                    : onSubmit
                }
              >
                {updateColumnMappingAPIResponse?.isLoading
                  ? 'Please wait'
                  : 'Map Now'}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
