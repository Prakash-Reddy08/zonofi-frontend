import React, { useContext } from 'react';
import { CustomHeader, Z_SVGS } from '@zonofi/seller-design-system';
import { AllInclusiveTable, ThemeContext } from '@zonofi/shared';
import { ColumnMappingDropDown, TextPair } from '@zonofi/seller-components';
import { ERPGridView } from './grid-view';
import { ListData } from '@zonofi/seller-rtk-store';

interface ColumnMappingProps {
  isMapColumnDisable: boolean;
  onSubmit: () => any;
  listData: ListData[];
  onSelectValue: (selectedIndex: number, selectedValue: any) => any;
  columns: any;
  activeMaster: string;
  options: { label: string; value: string }[];
  columnData: string[];
  rowData: string[][];
  updatingMap: boolean;
}

export const ColumnMapping: React.FC<ColumnMappingProps> = ({
  isMapColumnDisable,
  onSubmit,
  listData,
  onSelectValue,
  columns,
  activeMaster,
  options,
  columnData,
  rowData,
  updatingMap,
}) => {
  const { theme } = useContext(ThemeContext);

  const getData = () => {
    return listData?.map((item, index) => {
      const firstText = item?.masterColumnLabel + (item?.required ? '*' : '');
      return {
        sNo: index + 1,
        masterColumns: (
          <div className="erp-mapping-master-column">
            <TextPair firstText={firstText} secondText={item?.type} />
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
      };
    });
  };

  return (
    <div className="erp-sync-column-mapping">
      <div className="erp-sync-column-mapping-map">
        <div className="erp-sync-column-mapping-custom-header">
          <CustomHeader
            customHeight={50}
            left={['heading']}
            right={[]}
            heading={{
              text: `Column Mapping - ${activeMaster}`,
            }}
            subHeading={{
              text: 'Map Zotok master data columns with file columns',
            }}
          />
        </div>
        <div className="erp-sync-column-mapping-body">
          <AllInclusiveTable
            columns={columns}
            data={getData() || []}
            overrideCellWidth={true}
          />
        </div>
        <div className="erp-column-mapping-footer">
          <div></div>
          <div
            className="erp-column-mapping-footer-btns"
            style={theme.fontConfig.semiBold}
          >
            <div
              className={`erp-footer-btn-primary ${
                isMapColumnDisable && 'erp-footer-btn-disabled'
              }`}
              onClick={updatingMap ? () => {} : onSubmit}
              aria-disabled={isMapColumnDisable}
            >
              {updatingMap ? 'Please wait' : 'Map Now'}
            </div>
          </div>
        </div>
      </div>
      <div className="erp-sync-column-mapping-preview">
        <div className="erp-sync-column-mapping-custom-header">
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
        <div className="erp-sync-column-mapping-grid">
          <ERPGridView columnData={columnData} rowData={rowData} />
        </div>
      </div>
    </div>
  );
};
