import { CustomHeader } from '@zonofi/seller-design-system';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';

interface ColumnMappingProps {
  isMapColumnDisable: boolean;
  onMapColumns: () => any;
}

export const ColumnMapping: React.FC<ColumnMappingProps> = ({
  isMapColumnDisable,
  onMapColumns,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className='erp-sync-column-mapping'>
      <div className="erp-sync-column-mapping-map">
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
  );
};
