import React, { useContext } from 'react';
import { CustomHeader, Z_SVGS } from '@zonofi/seller-design-system';
import { AllInclusiveTable, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { ERPGridView } from './grid-view';
import { FieldMappingsData, ListData } from '@zonofi/seller-rtk-store';
import { LinearProgress } from '@mui/material';
import './column-mapping-layout.scss';
import { ColumnMappingDropDown, MappingInputRow, TextPair } from '../helpers';
import { ZoInputText, ZoTooltip } from '@zonofi/zo-components';

interface ColumnMappingProps {
  onSubmit: () => any;
  listData: ListData[];
  onSelectValue: (selectedIndex: number, selectedValue: any) => any;
  columns: any;
  activeMaster: string;
  options: { label: string; value: string }[];
  headerColumnData: string[];
  columnData: string[];
  rowData: string[][];
  updatingMap: boolean;
  mappedValue: number;
  totalValue: number;
  percentage: number;
  rowNumber: number;
  onRowNumberChange: (rowNumber: number) => void;
  fieldMappingsData?: FieldMappingsData;
  onChangeFieldMapping?: (val: string, item: ListData, index: number) => void;
}

export const ColumnMappingLayout: React.FC<ColumnMappingProps> = ({
  onSubmit,
  listData,
  onSelectValue,
  columns,
  activeMaster,
  options,
  headerColumnData,
  columnData,
  rowData,
  updatingMap,
  mappedValue = 0,
  totalValue = 0,
  percentage = 0,
  rowNumber,
  onRowNumberChange,
  fieldMappingsData,
  onChangeFieldMapping,
}) => {
  const { theme } = useContext(ThemeContext);

  const getData = () => {
    const result: any = [];
    listData?.forEach((item, index) => {
      const firstText = item?.masterColumnLabel + (item?.required ? '*' : '');
      result.push({
        sNo: index + 1,
        masterColumns: (
          <div className="mapping-master-column">
            <TextPair
              firstText={firstText}
              secondText={item?.type}
              style={{ display: 'flex', flexDirection: 'column' }}
            />
            <img src={Z_SVGS.RightArrow} />
          </div>
        ),
        fileColumns: (
          <ColumnMappingDropDown
            options={options}
            value={item?.selectedFileColumn}
            onChange={(e, selectedValue) => {
              onSelectValue(index, selectedValue);
            }}
            itemIndex={index}
            error={item?.error}
          />
        ),
      });
      if (
        item?.columnDbName &&
        fieldMappingsData &&
        fieldMappingsData[item?.columnDbName]
      ) {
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
                    onChangeFieldMapping &&
                      onChangeFieldMapping(newValue, item, fieldIndex);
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
  };

  return (
    <div className="column-mapping">
      <div className="column-mapping-map">
        <div className="column-mapping-custom-header">
          <CustomHeader
            customHeight={50}
            left={['heading']}
            right={['other']}
            heading={{
              text: activeMaster
                ? `${activeMaster} Column Mapping`
                : 'Column Mapping',
            }}
            subHeading={{
              text: 'Map Zotok master data columns with uploaded file columns',
            }}
            extraJSXElements={[
              <ZoInputText
                name=""
                onBlur={() => {}}
                title="Header starts from Row"
                inputFieldProps={{
                  name: '',
                  value: rowNumber,
                  onChange: (e) => {
                    onRowNumberChange?.(e.target.valueAsNumber);
                  },
                  type: 'number',
                }}
                required
                endAdornment={
                  <ZoTooltip
                    title={
                      '👉 It means which row in your sheet should be treated as the header row (the row that contains the column names or titles, like “Customer Name, Mobile Number, Firm Name, etc...”).'
                    }
                    placement="bottom"
                  >
                    <img src={SHARED_SVGS.Info} width={20} alt="" />
                  </ZoTooltip>
                }
              />,
            ]}
          />
        </div>
        <div className="row-number-info-warning primary-font-regular">
          <img src={SHARED_SVGS.InfoIconBlack} width={16} height={16} alt="" />{' '}
          Enter the row number on the top right from where column mapping should
          begin
        </div>
        <div className="column-mapping-body">
          <AllInclusiveTable
            columns={columns}
            data={getData() || []}
            overrideCellWidth={true}
          />
        </div>
        <div className="column-mapping-footer">
          <div className="column-mapping-footer-progress">
            <span className="column-mapping-progress-text primary-font-regular">{`${mappedValue}/${totalValue} Mapped`}</span>
            <span className="column-mapping-progress-text">•</span>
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
            <span className="column-mapping-progress-percentage primary-font-semibold">
              {percentage}%
            </span>
          </div>
          <div
            className="column-mapping-footer-btns"
            style={theme.fontConfig.semiBold}
          >
            <div
              className={`erp-footer-btn-primary `}
              onClick={updatingMap ? () => {} : onSubmit}
            >
              {updatingMap ? 'Please wait' : 'Map & Continue'}
            </div>
          </div>
        </div>
      </div>
      <div className="column-mapping-preview">
        <div className="column-mapping-custom-header">
          <CustomHeader
            customHeight={50}
            left={['heading']}
            right={[]}
            heading={{
              text: 'Preview',
            }}
            subHeading={{
              text: 'Preview of the column mapping and its data',
            }}
          />
        </div>
        <div className="column-mapping-grid">
          <ERPGridView
            headerColumnData={headerColumnData}
            columnData={columnData}
            rowData={rowData}
          />
        </div>
      </div>
    </div>
  );
};
