import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  ColumnConfig,
  FieldMappingsData,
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
import { SHARED_SVGS } from '@zonofi/shared';
import { isEmpty } from 'lodash';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ColumnMappingDropDown, TextPair } from '../../helpers';
import { ZoInputText } from '@zonofi/zo-components';
import { MappingInputRow } from '../../helpers/field-mapping';

const ERPDataSyncColumnMappingConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No.',
  },
  masterColumns: {
    name: 'Master data columns',
    field: 'component',
  },
  arrow: {
    name: '',
    field: 'component',
  },
  fileColumns: {
    name: 'Uploaded file columns',
    field: 'component',
  },
};

export const useErpSyncConfigMapping = ({
  onMappingComplete,
  defaultSelectedMaster,
}: {
  onMappingComplete: () => void;
  defaultSelectedMaster?: MasterEnum;
}) => {
  const location = useLocation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;

  const [selectedMaster, setSelectedMaster] = useState('Customer Master');
  const [error, setError] = useState(false);
  const [listData, setListData] = useState<ListData[]>([]);
  const [fieldMappingsData, setFieldMappingsData] = useState<FieldMappingsData>(
    {}
  );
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
  };

  const mastersDropdownOptions = useMemo(() => {
    return [
      { key: 'customer', label: 'Customer Master' },
      { key: 'product', label: 'Product Master' },
      { key: 'invoice', label: 'Invoice Master' },
      { key: 'ledger', label: 'Ledger Master' },
      { key: 'pricelist', label: 'Price List', value: 'PriceList' },
      { key: 'order', label: 'Order Inbound' },
      { key: 'cart', label: 'Cart Inbound' },
      { key: 'cfa', label: 'Cfa Master' },
      { key: 'division', label: 'Division Master' },
      { key: 'customer beat plan', label: 'Customer Beat Plan' },
      { key: 'route beat plan', label: 'Route Beat Plan' },
      { key: 'trial balance', label: 'Trial Balance' },
      { key: 'dispatch inbound', label: 'Dispatch Inbound' },
    ];
  }, []);

  const filteredOptions = useMemo(() => {
    const selectedValues = listData
      .map((d) => d.selectedFileColumn?.value)
      .filter((v) => !!v && v.trim() !== '');
    return options.filter(
      (opt, i, self) =>
        !selectedValues.includes(opt.value) &&
        i === self.findIndex((o) => o.value === opt.value)
    );
  }, [options, listData]);
  const tableData = useMemo(() => {
    const result: any = [];
    listData?.forEach((item, index) => {
      const firstText = item?.masterColumnLabel + (item?.required ? '*' : '');

      // Main Mapping Row
      result.push({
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
        arrow: <img src={Z_SVGS.RightArrow} alt="" />,
        fileColumns: (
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
      });

      if (item?.columnDbName && fieldMappingsData[item?.columnDbName]) {
        fieldMappingsData[item?.columnDbName]?.forEach((field, fieldIndex) => {
          result.push({
            sNo: '',
            masterColumns: (
              <div className="erp-mapping-master-column">
                <TextPair
                  firstText={field?.label + (field?.required ? '*' : '')}
                  style={{ display: 'flex', flexDirection: 'column' }}
                />
              </div>
            ),
            arrow: <img src={Z_SVGS.RightArrow} alt="" />,
            fileColumns: (
              <div className="erp-mapping-input-container">
                <MappingInputRow
                  value={field?.value}
                  onChange={(newValue) => {
                    const columnDbName = item?.columnDbName;
                    if (!columnDbName) return;

                    setFieldMappingsData((prevState) => ({
                      ...prevState,
                      [columnDbName]:
                        prevState[columnDbName]?.map((f, i) =>
                          i === fieldIndex
                            ? { ...f, error: false, value: newValue }
                            : f
                        ) ?? [],
                    }));
                  }}
                  error={field?.error}
                />
              </div>
            ),
          });
        });
      }
    });
    return result;
  }, [listData, fieldMappingsData, filteredOptions]);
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
      return listData?.length;
    }
    return 0;
  }, [getErpColumnMappingResponse, listData]);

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
    const updatedFieldMappingsData = Object.fromEntries(
      Object.entries(fieldMappingsData).map(([key, value]) => {
        return [
          key,
          value?.map((i) => {
            if (i?.required && isEmpty(i?.value)) {
              requiredFieldsMapped = false;
              return { ...i, error: true };
            }
            return {
              ...i,
              error: false,
            };
          }),
        ];
      })
    );
    if (!requiredFieldsMapped) {
      setListData(temp);
      setFieldMappingsData(updatedFieldMappingsData);
      return;
    }

    const columnMapping: Record<string, any> = {};
    listData?.forEach((i) => {
      if (i?.selectedFileColumn?.value) {
        columnMapping[
          getErpColumnMappingResponse?.data?.masterColumnNames[i?.masterColumn]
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
    const fieldMapping: Record<string, Record<string, string>> = {};
    Object.entries(fieldMappingsData).forEach(([key, value]) => {
      fieldMapping[key] = Object.fromEntries(
        value
          .filter((i) => !isEmpty(i?.value))
          ?.map((i) => [i?.masterKey, i?.value])
      );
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
        headerRowNumber: rowNumber,
        ...(selectedMaster === 'Order Inbound'
          ? { orderNotes: customAttributes }
          : { customAttributes: customAttributes }),
        fieldMapping,
      },
    });
  };

  console.log('selectedMaster: ', selectedMaster);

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
    } else if (selectedMaster.startsWith('Dispatch')) {
      master = 'Dispatch';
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
            return 'Cart Inbound';
          case MasterEnum.ORDER_INBOUND:
            return 'Order Inbound';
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
        orderNotes,
        fieldMappings,
        mandatoryFields,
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

      let newListData = [];

      const baseListData = Object.entries(masterColumnNames)
        ?.filter(([i, value]) => {
          return i !== 'customAttributes' && i !== 'orderNotes';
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
              columnDbName: columnDBName,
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
            columnDbName: columnDBName,
            error: false,
          };
        });

      newListData = [...baseListData];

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
              id: index + newListData?.length,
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

      newListData = [...newListData, ...customAttributesFields];

      let orderNotesFields: {
        id: number;
        masterColumn: string;
        masterColumnLabel: string;
        selectedFileColumn: { label: any; value: any };
        type: string;
        required: boolean;
        error: boolean;
      }[] = [];

      if (masterColumnNames['orderNotes']) {
        orderNotesFields = Object?.entries?.(
          masterColumnNames['orderNotes']
        )?.map(([column, value], index) => {
          if (columnMapping) {
            return {
              id: index + newListData?.length,
              masterColumn: column,
              masterColumnLabel: column,
              selectedFileColumn: {
                label: orderNotes?.[value] || '',
                value: orderNotes?.[value] || '',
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

      newListData = [...newListData, ...orderNotesFields];

      setListData([...newListData]);
      const convertedFieldMappingData: FieldMappingsData = {};
      if (fieldMappings) {
        Object.entries(fieldMappings).forEach(([key, value]) => {
          const requiredFields = mandatoryFields?.mandatoryFields[key];
          convertedFieldMappingData[key] = Object.entries(value).map(
            ([subKey, subValue]) => ({
              label: subKey,
              masterKey: subValue,
              value: columnMapping
                ? 'fieldMapping' in columnMapping
                  ? (columnMapping?.fieldMapping?.[key]?.[subValue] ?? '')
                  : ''
                : '',
              error: false,
              required: requiredFields?.includes(subValue),
            })
          );
        });
      }
      setFieldMappingsData(convertedFieldMappingData);
    }
  }, [getErpColumnMappingResponse]);

  useEffect(() => {
    if (updateColumnMappingAPIResponse?.isSuccess) {
      onMappingComplete();
    }
  }, [updateColumnMappingAPIResponse]);

  console.log('listData: ', listData);

  return {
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
  };
};
