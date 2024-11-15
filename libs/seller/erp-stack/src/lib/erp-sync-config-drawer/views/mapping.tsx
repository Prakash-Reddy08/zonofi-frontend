import {
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
} from '@mui/material';
import { ColumnMappingDropDown, TextPair } from '@zonofi/seller-components';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  ListData,
  getWorkspaceId,
  useAppSelector,
  useGetErpColumnMappingMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, TableSkeleton, ThemeContext } from '@zonofi/shared';
import { camelCase, startCase } from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import { ERPDataSyncColumnMappingConfig } from '../hooks/mapping';
import { useLocation } from 'react-router-dom';

export const Mapping: React.FC = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const latestErpId = params.get('id');
  console.log('latestErpId: ', latestErpId);

  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [selectedMaster, setSelectedMaster] = useState('Customer Master');
  const [listData, setListData] = useState<ListData[]>([]);

  const [getErpColumnMappingRequest, getErpColumnMappingResponse] =
    useGetErpColumnMappingMutation();

  const columns = useReactTableCell(
    ERPDataSyncColumnMappingConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getData = () => {
    return listData?.map((item, index) => {
      const firstText = item?.masterColumnLabel + (item?.required ? '*' : '');
      return {
        sNo: index + 1,
        masterColumns: (
          <div className="erp-mapping-master-column">
            <TextPair firstText={firstText} secondText={item?.type} />
          </div>
        ),
        arrow: <img src={Z_SVGS.RightArrow} />,
        fileColumns: (
          <ColumnMappingDropDown
            options={[]}
            value={item?.selectedFileColumn}
            onChange={(e, selectedValue) => {
              //   onSelectValue(index, selectedValue);
            }}
            itemIndex={index}
            error={item?.error}
          />
        ),
      };
    });
  };

  useEffect(() => {
    getErpColumnMappingRequest({
      params: {
        master: selectedMaster?.toUpperCase()?.replace(' ', '_'),
        workspaceId,
        ...(latestErpId ? { erpSyncBatchId: latestErpId } : {}),
      },
    });
  }, [selectedMaster]);

  useEffect(() => {
    if (getErpColumnMappingResponse?.isSuccess) {
      //   if (
      //     !getErpColumnMappingResponse?.data?.fileColumnNames ||
      //     !getErpColumnMappingResponse?.data?.masterColumnNames ||
      //     // !getErpColumnMappingResponse?.data?.mandatoryColumns ||
      //     // !getErpColumnMappingResponse?.data?.fileData
      //   ) {
      //     // setActiveStep('ERROR');
      //     return;
      //   }
      //   setOptions(() => {
      //     return getErpColumnMappingResponse?.data?.fileColumnNames?.map(
      //       (i, index) => {
      //         return {
      //           label: i,
      //           value: i,
      //         };
      //       }
      //     );
      //   });
      if (getErpColumnMappingResponse?.data?.masterColumnNames) {
        const requiredColumns =
          getErpColumnMappingResponse?.data?.mandatoryColumns?.mandatoryColumns;
        setListData(() => {
          return getErpColumnMappingResponse?.data?.masterColumnNames?.map(
            (i, index) => {
              return {
                id: index,
                masterColumn: i,
                masterColumnLabel: startCase(camelCase(i)),
                selectedFileColumn: { label: '', value: '' },
                type: 'Type: Value - 13 Char',
                required: requiredColumns?.includes(i),
                error: false,
              };
            }
          );
        });
      }
    }
    if (getErpColumnMappingResponse?.isError) {
      //   setActiveStep('ERROR');
    }
  }, [getErpColumnMappingResponse]);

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
          </Select>
        </div>
      </div>
      {getErpColumnMappingResponse?.isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : (
        <>
          {/* <div className="erp-config-mapping-search">
            <span className="primary-font-semibold">{selectedMaster}</span>
            <div>
              <TextField
                variant="outlined"
                inputProps={{
                  style: { fontSize: 13 },
                }}
                InputLabelProps={{ style: { fontSize: 13 } }}
                InputProps={{
                  sx: {
                    borderRadius: '6px',
                    minWidth: 300,
                  },
                  //   startAdornment: (
                  //     <InputAdornment position="start">
                  //       <span style={{ fontSize: '13px' }}>&#8377;</span>
                  //     </InputAdornment>
                  //   ),
                }}
                placeholder={'Select column name'}
                onChange={(e) => {}}
                value={''}
                style={{
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
              />
            </div>
          </div> */}
          <div className="erp-config-mapping-table">
            <AllInclusiveTable
              columns={columns}
              data={getData() || []}
              overrideCellWidth={true}
            />
          </div>
        </>
      )}
    </div>
  );
};
