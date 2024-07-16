import React, { useContext } from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';

export const ERPDataSyncList: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const NewSyncBtn = () => {
    return (
      <div
        className="erp-data-sync-new-btn"
        style={{ ...theme.fontConfig.semiBold }}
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
          right={['other']}
          extraJSXElements={[<NewSyncBtn />]}
          heading={{
            text: 'ERP Data Sync',
          }}
        />
      </div>
    </div>
  );
};
