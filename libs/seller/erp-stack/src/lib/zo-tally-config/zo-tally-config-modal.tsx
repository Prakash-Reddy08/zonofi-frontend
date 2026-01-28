import { Drawer } from '@mui/material';
import { NewSwitchTabs, SHARED_SVGS } from '@zonofi/shared';
import React, { useEffect } from 'react';
import './zo-tally-config-modal.scss';
import {
  getWorkspaceId,
  useAppSelector,
  useUpdateZosyncSettingsMutation,
} from '@zonofi/seller-rtk-store';
import { TallyTaxMappingView } from './tally-tax-mapping-view';
import { ZoButton } from '@zonofi/zo-components';
import { triggerToastMessage } from '@zonofi/seller-design-system';

interface ZoTallyConfigModalProps {
  onCloseDrawer: () => void;
}

export const ZoTallyConfigModal: React.FC<ZoTallyConfigModalProps> = ({
  onCloseDrawer,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedTab, setSelectedTab] = React.useState(0);
  const [mappedTaxRates, setMappedTaxRates] = React.useState<
    Record<string, string>
  >({ '': '' });
  const [updateZosyncSettingsAPI, updateZosyncSettingsAPIResponse] =
    useUpdateZosyncSettingsMutation();

  useEffect(() => {
    if (updateZosyncSettingsAPIResponse.isSuccess) {
      triggerToastMessage({
        message: 'Settings updated successfully',
        type: 'success',
      });
    } else if (updateZosyncSettingsAPIResponse.isError) {
      triggerToastMessage({
        message: 'Error updating settings',
        type: 'error',
      });
    }
  }, [updateZosyncSettingsAPIResponse]);
  return (
    <Drawer
      open={true}
      onClose={onCloseDrawer}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          overflowX: 'hidden',
          display: 'flex',
          flex: '1',
          flexDirection: 'column',
          backgroundColor: '#ECF0F5',
          zIndex: 999999,
        },
      }}
      style={{
        backdropFilter: 'blur(8px)',
      }}
      className="tally-integration-config-settings-modal"
    >
      <div className="tally-integration-config-settings-modal-header">
        <div className="tally-integration-config-settings-modal-header-top">
          <span className="tally-integration-config-settings-modal-header-title primary-font-semibold">
            Tally Settings
          </span>
          <img
            src={SHARED_SVGS.CloseIconNew}
            className={`tally-integration-config-settings-modal-header-close-button`}
            onClick={() => {
              onCloseDrawer();
            }}
            alt=""
          />
        </div>
        <div className="tally-integration-config-settings-modal-header-bottom">
          <NewSwitchTabs
            tabs={[
              {
                tabName: 'Tax Mapping',
              },
            ]}
            selectedTab={selectedTab}
            setSelectedTab={(num) => {
              setSelectedTab(num);
            }}
          />
        </div>
      </div>
      <div className="tally-integration-config-settings-modal-body">
        {selectedTab === 0 ? (
          <TallyTaxMappingView
            mappedTaxRates={mappedTaxRates}
            setMappedTaxRates={setMappedTaxRates}
          />
        ) : null}
      </div>
      <div className="tally-integration-config-settings-modal-footer">
        <ZoButton
          label={'Save'}
          onClick={() => {
            updateZosyncSettingsAPI({
              params: {
                sellerWorkspaceId: workspaceId,
              },
              body: {
                tax_mapping: mappedTaxRates,
              },
            });
          }}
          style={{ width: '100%' }}
          isLoading={updateZosyncSettingsAPIResponse.isLoading}
          startIcon={<img src={SHARED_SVGS.SaveIconWhite} />}
        />
      </div>
    </Drawer>
  );
};
