import { Drawer, Dialog, Button } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import React, { useState, useEffect } from 'react';
import { ZoButton } from '@zonofi/zo-components';
import {
  useAppSelector,
  dispatch,
  getWorkspaceId,
  getSchemeType,
  updateSchemeType,
  useCreateConfigSettingsMutation,
  useLazyGetTurnoverConfigQuery,
  ConfigModule,
  Hierarchy,
} from '@zonofi/seller-rtk-store';
import {
  SlabSettingsTab,
  SlabSettingsTabFooter,
} from '../sequence-sort-order/slab-settings-tab';
import { SchemeConfigurationSection } from './components/scheme-configuration-section';
import '../sequence-sort-order/sequence-sort-order-modal.scss';

interface Props {
  onCloseDrawer: () => void;
  isLoading?: boolean;
  onSaveSuccess?: () => void;
  /** When provided, "config settings" link in slab tab opens this (e.g. open config/turnover drawer) instead of navigating. */
  onOpenConfigSettings?: () => void;
}

export const TurnoverSchemeSettingsDrawer: React.FC<Props> = ({
  onCloseDrawer,
  isLoading: isLoadingSchemes = false,
  onSaveSuccess,
  onOpenConfigSettings,
}) => {
  const [isSavingSlabs, setIsSavingSlabs] = useState(false);
  const [isSlabEditMode, setIsSlabEditMode] = useState(false);
  const [slabTypeChangeDialogOpen, setSlabTypeChangeDialogOpen] =
    useState(false);
  const [pendingSlabType, setPendingSlabType] = useState<
    'POINTS' | 'VALUE' | null
  >(null);
  const slabSettingsTabRef = React.useRef<any>(null);
  const workspaceId = useAppSelector(getWorkspaceId);
  const schemeType = useAppSelector(getSchemeType);

  // RTK hooks for scheme type update
  const [createConfigSettings] = useCreateConfigSettingsMutation();
  const [triggerGetTurnoverConfig] = useLazyGetTurnoverConfigQuery();

  // State for scheme configuration
  const [localSlabType, setLocalSlabType] = useState<'POINTS' | 'VALUE'>(
    schemeType || 'VALUE'
  );
  const [invoicesToInclude, setInvoicesToInclude] = useState<
    'PRIMARY' | 'SECONDARY' | 'BOTH'
  >('SECONDARY');

  // Sync local state with redux state when schemeType changes
  useEffect(() => {
    if (schemeType) {
      setLocalSlabType(schemeType);
    }
  }, [schemeType]);

  // Handle slab type change - show confirmation modal first
  const handleSlabTypeChange = (value: 'POINTS' | 'VALUE') => {
    // Show confirmation modal when changing slab type as it will delete existing slabs
    if (value !== localSlabType) {
      setPendingSlabType(value);
      setSlabTypeChangeDialogOpen(true);
    } else {
      setLocalSlabType(value);
      dispatch(updateSchemeType(value));
    }
  };

  // Handle confirmation of slab type change
  const handleSlabTypeChangeConfirm = () => {
    if (pendingSlabType) {
      setLocalSlabType(pendingSlabType);
      dispatch(updateSchemeType(pendingSlabType));
      setPendingSlabType(null);
    }
    setSlabTypeChangeDialogOpen(false);
  };

  // Handle cancellation of slab type change
  const handleSlabTypeChangeCancel = () => {
    setPendingSlabType(null);
    setSlabTypeChangeDialogOpen(false);
  };

  // Handle edit mode change from slab settings tab
  const handleSlabEditModeChange = (isEdit: boolean) => {
    setIsSlabEditMode(isEdit);
  };

  return (
    <Drawer
      open
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          overflowX: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#ECF0F5',
        },
      }}
      onClose={onCloseDrawer}
      className="sequence-sort-order-modal"
    >
      <div className="sequence-sort-order-modal-header">
        <div className="sequence-sort-order-modal-header-text">
          <div className="sequence-sort-order-modal-header-text-title primary-font-semibold">
            Turnover Schemes Settings
          </div>
        </div>
        <div className="sequence-sort-order-modal-header-right">
          {!isSlabEditMode && (
            <img
              src={SHARED_SVGS.EditBlackIcon}
              alt=""
              onClick={() => {
                if (slabSettingsTabRef.current) {
                  slabSettingsTabRef.current.handleEdit();
                }
              }}
              className="sequence-sort-order-modal-header-right-edit-button"
            />
          )}
          <div className="sequence-sort-order-modal-header-right-line" />
          <img
            src={SHARED_SVGS.CloseIconNew}
            className="sequence-sort-order-modal-header-right-close-button"
            onClick={onCloseDrawer}
            alt=""
          />
        </div>
      </div>

      <div className="sequence-sort-order-modal-body">
        <SchemeConfigurationSection
          isEditMode={isSlabEditMode}
          slabType={localSlabType}
          invoicesToInclude={invoicesToInclude}
          onSlabTypeChange={handleSlabTypeChange}
          onInvoicesToIncludeChange={setInvoicesToInclude}
        />

        <SlabSettingsTab
          ref={slabSettingsTabRef}
          schemeType={localSlabType}
          onSaveSuccess={onSaveSuccess}
          onEditModeChange={handleSlabEditModeChange}
          onOpenConfigSettings={onOpenConfigSettings}
        />
      </div>

      {isSlabEditMode && (
        <div className="sequence-sort-order-modal-footer">
          <SlabSettingsTabFooter
            onCancel={() => {
              if (slabSettingsTabRef.current) {
                slabSettingsTabRef.current.handleCancel();
                setIsSlabEditMode(false);
              }
            }}
            onSave={async () => {
              if (slabSettingsTabRef.current) {
                setIsSavingSlabs(true);
                try {
                  // First, update scheme type in config settings
                  await createConfigSettings({
                    config: {
                      schema_type:
                        localSlabType === 'POINTS'
                          ? 'Point based'
                          : 'Value based',
                      selection_type: invoicesToInclude,
                    },
                    module: ConfigModule.TURNOVER,
                    hierarchy: Hierarchy.WORKSPACE,
                    workspaceId,
                  }).unwrap();

                  // Then save slabs
                  await slabSettingsTabRef.current.handleSave();

                  // After successful updates, refresh turnover config to update scheme type in store
                  await triggerGetTurnoverConfig({ workspaceId });

                  setIsSlabEditMode(false);
                } finally {
                  setIsSavingSlabs(false);
                }
              }
            }}
            isSaving={isSavingSlabs}
          />
        </div>
      )}

      {/* Slab Type Change Confirmation Dialog */}
      <Dialog
        open={slabTypeChangeDialogOpen}
        onClose={handleSlabTypeChangeCancel}
        PaperProps={{
          sx: {
            borderRadius: '8px',
            padding: '24px',
            minWidth: '400px',
          },
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div
            style={{
              fontSize: '18px',
              fontFamily: 'Segoe-UI-SemiBold',
              color: '#101828',
            }}
            className="primary-font-semibold"
          >
            Change Slab Type
          </div>
          <div
            style={{
              fontSize: '14px',
              fontFamily: 'Segoe-UI-Regular',
              color: '#667085',
            }}
            className="primary-font-regular"
          >
            Changing the slab type from{' '}
            <span style={{ fontFamily: 'Segoe-UI-SemiBold' }}>
              {localSlabType === 'POINTS' ? 'Points Based' : 'Value Based'}
            </span>{' '}
            to{' '}
            <span style={{ fontFamily: 'Segoe-UI-SemiBold' }}>
              {pendingSlabType === 'POINTS' ? 'Points Based' : 'Value Based'}
            </span>{' '}
            will delete all existing slabs. This action cannot be undone.
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '12px',
              marginTop: '8px',
            }}
          >
            <Button
              onClick={handleSlabTypeChangeCancel}
              sx={{
                textTransform: 'none',
                color: '#667085',
                fontFamily: 'Segoe-UI-Regular',
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSlabTypeChangeConfirm}
              variant="contained"
              sx={{
                textTransform: 'none',
                backgroundColor: '#DD360C',
                fontFamily: 'Segoe-UI-SemiBold',
                '&:hover': {
                  backgroundColor: '#C02E0A',
                },
              }}
            >
              Change Type
            </Button>
          </div>
        </div>
      </Dialog>
    </Drawer>
  );
};
