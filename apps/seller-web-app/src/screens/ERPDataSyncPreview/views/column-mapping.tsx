import { CustomHeader, Z_SVGS } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { ERPDataSyncColumnMappingConfig } from '../configs/column-mapping';
import { TextPair } from '../common';

interface ColumnMappingProps {
  isMapColumnDisable: boolean;
  onMapColumns: () => any;
}

export const ColumnMapping: React.FC<ColumnMappingProps> = ({
  isMapColumnDisable,
  onMapColumns,
}) => {
  const { theme } = useContext(ThemeContext);

  const columns = useReactTableCell(
    ERPDataSyncColumnMappingConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getData = () => {
    return [
      {
        sNo: 1,
        masterColumns: (
          <div className="erp-mapping-master-column">
            <TextPair
              firstText={'Phone*'}
              secondText={'Type: Value - 13 Char'}
            />
            <img src={Z_SVGS.RightArrow} />
          </div>
        ),
        fileColumns: <div>Select</div>,
      },
    ];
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
              text: 'Column Mapping',
            }}
            subHeading={{
              text: 'Map Zotok master data columns with Xml file columns',
            }}
          />
        </div>
        <div className="erp-sync-column-mapping-body">
          <AllInclusiveTable columns={columns} data={getData() || []} />
        </div>
        <div className="erp-sync-preview-footer">
          <div></div>
          <div
            className="erp-sync-preview-footer-btns"
            style={theme.fontConfig.semiBold}
          >
            <div
              className={`erp-footer-btn-primary ${
                isMapColumnDisable && 'erp-footer-btn-disabled'
              }`}
              onClick={onMapColumns}
              aria-disabled={isMapColumnDisable}
            >
              Map Now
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
      </div>
    </div>
  );
};
