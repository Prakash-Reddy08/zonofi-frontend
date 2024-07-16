import { Z_PNGS, Z_SVGS } from '@zonofi/seller-design-system';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useState } from 'react';

interface ERPDataSyncSetupProps {
  onClickUploadSync: () => any;
}

export const ERPDataSyncSetup: React.FC<ERPDataSyncSetupProps> = ({
  onClickUploadSync,
}) => {
  const { theme } = useContext(ThemeContext);
  const [selectedErp, setSelectedErp] = useState<string>('');

  const erps: {
    id: string;
    icon: string;
    disable: boolean;
  }[] = [
    {
      id: 'tally',
      icon: '',
      disable: false,
    },
    {
      id: 'marg',
      icon: Z_PNGS.ERP2,
      disable: true,
    },
    {
      id: 'bizom',
      icon: Z_PNGS.ERP3,
      disable: true,
    },
    {
      id: 'sap',
      icon: Z_PNGS.ERP4,
      disable: true,
    },
    {
      id: 'busy',
      icon: Z_PNGS.ERP5,
      disable: true,
    },
    {
      id: 'Other',
      icon: '',
      disable: false,
    },
  ];

  return (
    <div className="erp-data-sync-setup">
      <div className="erp-data-sync-setup-title-section">
        <span
          className="erp-setup-heading"
          style={{ ...theme.fontConfig.semiBold }}
        >
          ERP Data Sync
        </span>
        <span
          className="erp-setup-sub-heading"
          style={{ ...theme.fontConfig.regular }}
        >
          Select the ERP software you use and choose the sync type. This helps
          you keep your data synced with your ERP and the platform.
        </span>
      </div>
      <div className="erp-data-sync-body">
        <span style={theme.fontConfig.semiBold}>
          What ERP software are you currently using?
        </span>
        <div className="erp-data-sync-erp-list">
          {erps?.map((erp) => {
            const isSelected = selectedErp === erp?.id;
            return (
              <div
                key={erp.id}
                className={`erp-data-sync-erp-box`}
                onClick={() => !erp?.disable && setSelectedErp(erp?.id)}
              >
                <img
                  src={erp?.icon}
                  className={`erp-data-sync-erp-img ${
                    erp?.disable && ' erp-data-sync-disabled'
                  } ${isSelected && ' erp-data-sync-active-erp'}`}
                />
                {isSelected && (
                  <img
                    src={Z_SVGS.AcceptTick}
                    className="erp-data-sync-selected-tick"
                  />
                )}
              </div>
            );
          })}
        </div>
        <div className="erp-data-sync-type">
          <span style={theme.fontConfig.semiBold}>Select the sync type</span>
        </div>
      </div>
    </div>
  );
};
