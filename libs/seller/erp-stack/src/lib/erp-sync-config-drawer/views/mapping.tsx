import {
  LinearProgress,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
} from '@mui/material';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  ListData,
  MasterEnum,
  codeToMaster,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useGetErpColumnMappingMutation,
  useUpdateColumnMappingMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import { camelCase, isEmpty, isUndefined, startCase } from 'lodash';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ERPDataSyncColumnMappingConfig } from '../hooks/mapping';
import { useLocation } from 'react-router-dom';
import { ColumnMappingDropDown, TextPair } from '../../helpers';
import { ZoInputText } from '@zonofi/zo-components';

interface MappingProps {
  onMappingComplete: () => any;
  defaultSelectedMaster?: MasterEnum;
}

export const Mapping: React.FC<MappingProps> = ({
  onMappingComplete,
  defaultSelectedMaster,
}) => {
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
  const [rowNumber, setRowNumber] = useState<number>(1);
  const [getErpColumnMappingRequest, getErpColumnMappingResponse] =
    useGetErpColumnMappingMutation();
  const [updateColumnMappingAPI, updateColumnMappingAPIResponse] =
    useUpdateColumnMappingMutation();
  const isInitialRender = useRef(true);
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
        error: false,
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
  const filteredOptions = useMemo(() => {
    const selectedValues = listData
      .map((d) => d.selectedFileColumn?.value)
      .filter((value) => value && value.trim() !== '');

    return options.filter((option) => !selectedValues.includes(option.value));
  }, [options, listData]);
  const getData = () => {
    return listData?.map((item, index) => {
      const firstText = item?.masterColumnLabel + (item?.required ? '*' : '');
      return {
        sNo: index + 1,
        masterColumns: (
          <div className="erp-mapping-master-column">
            <TextPair
              firstText={firstText}
              secondText={item?.type}
              style={{ display: 'flex', flexDirection: 'column' }}
            />
          </div>
        ),
        arrow: <img src={Z_SVGS.RightArrow} />,
        fileColumns: (
          // item?.selectedFileColumn?.value !== '+ Add Custom' ? (
          <div className="erp-mapping-input-container">
            <ColumnMappingDropDown
              options={filteredOptions}
              value={item?.selectedFileColumn}
              onChange={(e, selectedValue) => {
                onSelectValue(index, selectedValue);
              }}
              itemIndex={index}
              error={item?.error}
              errorMessage={
                item?.error ? 'This is a required column' : undefined
              }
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
        //           fontFamily: 'Segoe-UI-VF',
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
      if (
        getErpColumnMappingResponse?.data?.headerRowNumber &&
        isInitialRender.current
      ) {
        setRowNumber(getErpColumnMappingResponse?.data?.headerRowNumber);
        isInitialRender.current = false;
      }
      return Object.entries(
        getErpColumnMappingResponse?.data?.masterColumnNames || {}
      ).length;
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
      if (i?.required && isEmpty(i?.selectedFileColumn?.value)) {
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
        columnMapping[
          (getErpColumnMappingResponse?.data?.masterColumnNames || {})[
            i?.masterColumn
          ]
        ] = i?.selectedFileColumn?.value;
      }
    });

    const customAttributes: Record<string, any> = {};
    listData
      ?.filter((i) => {
        return i?.type === 'custom';
      })
      ?.forEach((i) => {
        if (i?.selectedFileColumn?.value) {
          customAttributes[i?.masterColumn] = i?.selectedFileColumn?.value;
        }
      });

    updateColumnMappingAPI({
      params: {
        master: selectedMaster.endsWith('Beat Plan')
          ? codeToMaster['BeatPlan']
          : selectedMaster.startsWith('Trial')
            ? codeToMaster['TrialBalance']
            : // @ts-ignore
              codeToMaster[selectedMaster?.split(' ')?.[0]],
        workspaceId,
      },
      body: {
        companyCode: workspaceCode,
        columnMapping: columnMapping,
        customAttributes: customAttributes,
        headerRowNumber: rowNumber,
      },
    });
  };

  const getColumnMapping = (headerRowNumber: number) => {
    const params = new URLSearchParams(location.search);
    const latestErpId = params.get('id');
    let master = selectedMaster?.split(' ')?.[0];
    let beatType = null;
    if (selectedMaster.endsWith('Beat Plan')) {
      master = 'BeatPlan';
      beatType = selectedMaster?.split(' ')?.[0]?.toLowerCase();
    } else if (selectedMaster.startsWith('Trial')) {
      master = 'TrialBalance';
    }

    getErpColumnMappingRequest({
      params: {
        // @ts-ignore
        master: codeToMaster[master],
        workspaceId,
        ...(beatType ? { beatPlanType: beatType } : {}),
        ...(latestErpId ? { erpSyncBatchId: latestErpId } : {}),
        headerRowNumber,
      },
    });
  };
  useEffect(() => {
    getColumnMapping(rowNumber);
  }, [selectedMaster]);

  useEffect(() => {
    if (defaultSelectedMaster) {
      const master = () => {
        switch (defaultSelectedMaster) {
          case MasterEnum.CUSTOMER_MASTER:
            return 'Customer Master';
          case MasterEnum.PRODUCT_MASTER:
            return 'Product Master';
          case MasterEnum.INVOICE_INBOUND:
            return 'Invoice Master';
          case MasterEnum.LEDGER_DETAILS:
            return 'Ledger Master';
          case MasterEnum.PRICE_LIST:
            return 'Price List';
          case MasterEnum.CART_INBOUND:
            return 'Cart Order Master';
          case MasterEnum.ORDER_INBOUND:
            return 'Order Master';
          default:
            return 'Customer Master';
        }
      };
      setSelectedMaster(master());
    }
  }, [defaultSelectedMaster]);

  useEffect(() => {
    if (!getErpColumnMappingResponse) return;

    const { isSuccess, isError, data } = getErpColumnMappingResponse;

    if (isError) {
      setError(true);
      return;
    }

    if (isSuccess) {
      const {
        columnMapping,
        fileColumnNames,
        masterColumnNames,
        mandatoryColumns,
      } = data || {};

      if (!Object.values(masterColumnNames).length) {
        setError(true);
        return;
      }
      setError(false);

      const combinedOptions = [
        ...(columnMapping ? Object.values(columnMapping) : []).filter(
          (item) => {
            return typeof item !== 'object';
          }
        ),
        ...(fileColumnNames ? fileColumnNames : []),
      ];

      setOptions(
        combinedOptions.map((option, index) => ({
          label: option,
          value: option,
          type: 'option',
        }))
      );

      const requiredColumnsSet = new Set(
        mandatoryColumns?.mandatoryColumns || []
      );

      const newListData = Object.entries(masterColumnNames)
        ?.filter(([i, value]) => {
          return i !== 'customAttributes';
        })
        ?.map(([columnLabel, columnDBName], index) => {
          if (columnMapping) {
            return {
              id: index,
              masterColumn: columnLabel,
              masterColumnLabel: columnLabel,
              selectedFileColumn: {
                label: columnMapping[columnDBName] || '',
                value: columnMapping[columnDBName] || '',
              },
              type: '',
              required: requiredColumnsSet.has(columnDBName),
              error: false,
            };
          }
          return {
            id: index,
            masterColumn: columnLabel,
            masterColumnLabel: columnLabel,
            selectedFileColumn: {
              label: '',
              value: '',
            },
            type: '',
            required: requiredColumnsSet.has(columnDBName),
            error: false,
          };
        });

      let customAttributesFields: {
        id: number;
        masterColumn: string;
        masterColumnLabel: string;
        selectedFileColumn: { label: any; value: any };
        type: string;
        required: boolean;
        error: boolean;
      }[] = [];

      if (masterColumnNames['customAttributes']) {
        customAttributesFields = Object?.entries?.(
          masterColumnNames['customAttributes']
        )?.map(([column, value], index) => {
          if (columnMapping) {
            return {
              id: index,
              masterColumn: column,
              masterColumnLabel: column,
              selectedFileColumn: {
                label: columnMapping?.['customAttributes']?.[value] || '',
                value: columnMapping?.['customAttributes']?.[value] || '',
              },
              type: 'custom',
              required: requiredColumnsSet.has(value),
              error: false,
            };
          }
          return {
            id: index,
            masterColumn: column,
            masterColumnLabel: column,
            selectedFileColumn: {
              label: '',
              value: '',
            },
            type: 'custom',
            required: requiredColumnsSet.has(value),
            error: false,
          };
        });
      }
      setListData([...newListData, ...customAttributesFields]);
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
            <MenuItem key={'pricelist'} value={'PriceList'}>
              <ListItemText
                disableTypography
                primary={'Price List'}
                sx={{ margin: 0 }}
              />
            </MenuItem>
            <MenuItem key={'order'} value={'Order Master'}>
              <ListItemText
                disableTypography
                primary={'Order Master'}
                sx={{ margin: 0 }}
              />
            </MenuItem>
            <MenuItem key={'cart'} value={'Cart Order Master'}>
              <ListItemText
                disableTypography
                primary={'Cart Order Master'}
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
