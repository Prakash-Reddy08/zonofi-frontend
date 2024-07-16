import React, { useContext } from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { EmptyView } from '@zonofi/seller-components';

interface ERPDataSyncListProps {
  goToSetup: () => any;
}

export const ERPDataSyncList: React.FC<ERPDataSyncListProps> = ({
  goToSetup,
}) => {
  const { theme } = useContext(ThemeContext);

  const NewSyncBtn = () => {
    return (
      <div
        className="erp-data-sync-new-btn"
        style={{ ...theme.fontConfig.semiBold }}
        onClick={() => goToSetup()}
      >
        <img
          src={SHARED_SVGS.AddCircle}
          alt="add-circle"
          width="12px"
          height="12px"
        />
        <span>New Data Sync</span>
      </div>
    );
  };

  return (
    <div className="erp-data-sync-list">
      <div style={{ padding: '0px 14px' }}>
        <CustomHeader
          left={['heading']}
          right={['other', 'break', 'pagination']}
          pagination={{
            startRecord: 0,
            endRecord: 0,
            totalRecords: 0,
            setPageNo: () => {},
            pageNo: 1,
            lastPage: 0,
            pageSize: 20,
            setPageSize: () => {},
          }}
          extraJSXElements={[<NewSyncBtn />]}
          heading={{
            text: 'ERP Data Sync',
          }}
        />
      </div>
      <EmptyView
        header="No records found"
        image={SHARED_SVGS.InfoIcon}
        subHeader="No data sync has been initiated yet. Click on the settings icon to set up automatic data sync from your ERP. To create a manual sync, click on the “New Data Sync” button."
      />
    </div>
  );
};
