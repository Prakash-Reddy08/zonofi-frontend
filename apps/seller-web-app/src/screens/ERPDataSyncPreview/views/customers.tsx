import React, { useContext } from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AllInclusiveTable, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { ERPDataSyncCustomersConfig } from '../configs/customers';
import { ERPData } from '../model';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { MappingStatusTag } from './mapping-status-tag';

interface CustomersProps {
  erpData: ERPData;
  onSkipStep: () => any;
  onContinue: () => any;
}

export const Customers: React.FC<CustomersProps> = ({
  erpData,
  onSkipStep,
  onContinue,
}) => {
  const { theme } = useContext(ThemeContext);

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
        mappingStatus: <MappingStatusTag status={item?.mappingStatus} />,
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
      <div className="erp-sync-preview-footer">
        <div></div>
        <div
          className="erp-sync-preview-footer-btns"
          style={theme.fontConfig.semiBold}
        >
          <div className="erp-footer-btn-secondary" onClick={onSkipStep}>
            Skip
          </div>
          <div className="erp-footer-btn-primary" onClick={onContinue}>
            Confirm & Continue
          </div>
        </div>
      </div>
    </>
  );
};
