import React, { useContext } from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AllInclusiveTable, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { ERPDataSyncCustomersConfig } from '../configs/customers';
import { ERPData } from '../model';
import { useReactTableCell } from '@zonofi/seller-utilities';

interface CustomersProps {
  erpData: ERPData;
}

export const Customers: React.FC<CustomersProps> = ({ erpData }) => {
  const { theme } = useContext(ThemeContext);
  const multiLine = (lines: { mainText: string; subText: string }) => {
    return (
      <div>
        <span>{lines?.mainText}</span>
        <span>{lines?.subText}</span>
      </div>
    );
  };

  const columns = useReactTableCell(
    ERPDataSyncCustomersConfig,
    () => {},
    '',
    () => {},
    ''
  );
  const getData = () => {
    return erpData?.customers?.map((item, index) => {
      return {
        sNo: index + 1,
        updateData: (
          <div>
            <img src={SHARED_SVGS.CheckBoxDefault} />
          </div>
        ),
        firmName: (
          <div>
            <span style={theme.fontConfig.semiBold}>
              {item?.uploadedFirmName}
            </span>
          </div>
        ),
        customerId: [item?.uploadedCustomerId, item?.customerId],
        phone: [item?.uploadedPhone, item?.phone],
        name: [item?.uploadedName, item?.name],
        gst: [item?.uploadedGst, item?.gst],
        mappingStatus: (
          <div>
            <div></div>
          </div>
        ),
      };
    });
  };
  return (
    <>
      <div className="erp-sync-preview-custom-header">
        <CustomHeader
          customHeight={50}
          left={['heading']}
          right={[]}
          heading={{
            text: 'Customers',
          }}
          subHeading={{
            text: 'Please map these below customers with the Zotok customers for synchronization and better experience.',
          }}
        />
      </div>
      <AllInclusiveTable
        columns={columns}
        data={getData() || []}
        wrapperClassName={'fixActionColumn'}
      />
    </>
  );
};
