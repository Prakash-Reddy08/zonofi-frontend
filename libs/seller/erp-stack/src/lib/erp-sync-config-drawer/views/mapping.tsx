import {
  LinearProgress,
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
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useGetErpColumnMappingMutation,
  useUpdateColumnMappingMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import { camelCase, isEmpty, isUndefined, startCase } from 'lodash';
import React, { useEffect, useMemo, useState } from 'react';
import { ERPDataSyncColumnMappingConfig } from '../hooks/mapping';
import { useLocation } from 'react-router-dom';

interface MappingProps {
  onMappingComplete: () => any;
}

export const Mapping: React.FC<MappingProps> = ({ onMappingComplete }) => {
  const location = useLocation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;

  const [selectedMaster, setSelectedMaster] = useState('Customer Master');
  const [error, setError] = useState(false);
  const [listData, setListData] = useState<ListData[]>([]);
  const [options, setOptions] = useState<
    {
      label: string;
      value: string;
    }[]
  >([]);

  const [getErpColumnMappingRequest, getErpColumnMappingResponse] =
    useGetErpColumnMappingMutation();
  const [updateColumnMappingAPI, updateColumnMappingAPIResponse] =
    useUpdateColumnMappingMutation();

  const columns = useReactTableCell(
    ERPDataSyncColumnMappingConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const onSelectValue = (selectedIndex: number, selectedValue: any) => {
    setListData((prevState) => {
      let tempArr = [...prevState];
      let temp = { ...tempArr?.[selectedIndex] };
      temp = {
        ...temp,
        selectedFileColumn: selectedValue,
      };
      tempArr[selectedIndex] = temp;
      return tempArr;
    });

    // if (getErpColumnMappingResponse?.data?.fileColumnNames) {
    //   let temp = [...getErpColumnMappingResponse?.data?.fileColumnNames];
    //   listData?.forEach((i, index) => {
    //     if (
    //       i?.selectedFileColumn &&
    //       !isNull(selectedValue) &&
    //       selectedIndex !== index
    //     ) {
    //       temp = temp?.filter((j) => j !== i?.selectedFileColumn?.value);
    //     }
    //   });
    //   temp = temp?.filter((i) => i !== selectedValue?.value);
    //   setOptions((prevState) => {
    //     return temp?.map((i, index) => {
    //       return {
    //         label: i,
    //         value: i,
    //       };
    //     });
    //   });
    // }
  };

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
          // item?.selectedFileColumn?.value !== '+ Add Custom' ? (
          <div className="erp-mapping-input-container">
            <ColumnMappingDropDown
              options={options}
              value={item?.selectedFileColumn}
              onChange={(e, selectedValue) => {
                onSelectValue(index, selectedValue);
              }}
              itemIndex={index}
              error={item?.error}
            />
          </div>
        ),
        // ) : (
        //   <div className="erp-mapping-dual-input-container">
        //     <ColumnMappingDropDown
        //       options={options}
        //       value={item?.selectedFileColumn}
        //       onChange={(e, selectedValue) => {
        //         onSelectValue(index, selectedValue);
        //       }}
        //       itemIndex={index}
        //       error={item?.error}
        //     />
        //     <TextField
        //       onChange={() => {}}
        //       style={{
        //         flex: 1,
        //       }}
        //       inputProps={{
        //         style: { fontSize: 13 },
        //       }}
        //       InputLabelProps={{
        //         shrink: true,
        //         style: { fontSize: 13 },
        //       }}
        //       InputProps={{
        //         sx: { borderRadius: '10px' },
        //         style: {
        //           paddingLeft: 0,
        //           fontSize: 16,
        //           fontFamily: 'Segoe-UI',
        //         },
        //       }}
        //     />
        //   </div>
        // ),
      };
    });
  };

  const mappedValue = useMemo(() => {
    if (listData?.length !== 0) {
      return listData?.filter((i) => !isEmpty(i?.selectedFileColumn?.value))
        ?.length;
    }
    return 0;
  }, [JSON.stringify(listData)]);

  const totalValue = useMemo(() => {
    if (getErpColumnMappingResponse?.isSuccess) {
      return getErpColumnMappingResponse?.data?.masterColumnNames?.length;
    }
    return 0;
  }, [getErpColumnMappingResponse]);

  const percentage = useMemo(() => {
    return Math.round((mappedValue / totalValue) * 100);
  }, [mappedValue, totalValue]);

  const onSubmit = () => {
    // Check all required fields mapped
    let requiredFieldsMapped = true;
    let temp = [...listData];

    temp = temp?.map((i) => {
      if (i?.required && !i?.selectedFileColumn) {
        requiredFieldsMapped = false;
        return { ...i, error: true };
      }
      return {
        ...i,
        error: false,
      };
    });

    if (!requiredFieldsMapped) {
      setListData(temp);
      return;
    }

    const columnMapping: Record<string, any> = {};
    listData?.forEach((i) => {
      if (i?.selectedFileColumn?.value) {
        columnMapping[i?.masterColumn] = i?.selectedFileColumn?.value;
      }
    });

    updateColumnMappingAPI({
      params: {
        master: selectedMaster?.toUpperCase()?.replace(' ', '_'),
        workspaceId,
      },
      body: {
        companyCode: workspaceCode,
        columnMapping: columnMapping,
      },
    });
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const latestErpId = params.get('id');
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
      const response = getErpColumnMappingResponse?.data;
      if (
        // !response?.fileColumnNames ||
        !response?.masterColumnNames
        // !response?.columnMapping
        // ||
        // !getErpColumnMappingResponse?.data?.mandatoryColumns ||
        // !getErpColumnMappingResponse?.data?.fileData
      ) {
        setError(true);
        return;
      }

      let tempOptions: any[] = [];

      if (
        response?.columnMapping &&
        Object?.keys(response?.columnMapping)?.length !== 0
      ) {
        tempOptions = [
          ...Object?.keys(response?.columnMapping)?.map(
            //@ts-ignore
            (key) => response?.columnMapping[key]
          ),
        ];
      }

      if (response?.fileColumnNames) {
        tempOptions = [...tempOptions, ...response?.fileColumnNames];
      }

      // tempOptions = [...tempOptions, '+ Add Custom'];

      setOptions(() => {
        return tempOptions?.map((i, index) => {
          return {
            label: i,
            value: i,
          };
        });
      });

      if (response?.masterColumnNames) {
        const requiredColumns = response?.mandatoryColumns?.mandatoryColumns;
        setListData(() => {
          return response?.masterColumnNames?.map((i, index) => {
            return {
              id: index,
              masterColumn: i,
              masterColumnLabel: startCase(camelCase(i)),
              selectedFileColumn: {
                // @ts-ignore
                label: response?.columnMapping?.[i] || '',
                // @ts-ignore
                value: response?.columnMapping?.[i] || '',
              },
              // type: 'Type: Value - 13 Char',
              type: '',
              required: requiredColumns?.includes(i),
              error: false,
            };
          });
        });
      }
    }
    if (getErpColumnMappingResponse?.isError) {
      setError(true);
    }
  }, [getErpColumnMappingResponse]);

  useEffect(() => {
    if (updateColumnMappingAPIResponse?.isSuccess) {
      onMappingComplete();
    }
  }, [updateColumnMappingAPIResponse]);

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
      ) : error ? (
        <div className="erp-config-error">
          <span className="primary-font-regular">Something went wrong!</span>
        </div>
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
