import React, {
  useState,
  useEffect,
  useImperativeHandle,
  forwardRef,
} from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import { GetString, ZoInputText } from '@zonofi/zo-components';
import { Button } from '@mui/material';
import {
  useGetWorkspaceSlabsQuery,
  useUpsertWorkspaceSlabsMutation,
} from '@zonofi/graph-ql-store';
import { useAppSelector, getWorkspaceId } from '@zonofi/seller-rtk-store';
import './slab-settings-tab.scss';

interface SlabSettingsTabProps {
  schemeType: 'POINTS' | 'VALUE';
  onSaveSuccess?: () => void;
  onEditModeChange?: (isEditMode: boolean) => void;
}

export interface SlabSettingsTabRef {
  isEditMode: boolean;
  handleEdit: () => void;
  handleCancel: () => void;
  handleSave: () => Promise<void>;
}

interface Slab {
  id: string;
  name: string;
  amount?: string;
  points?: string;
  reward: string;
  rewardType?: string;
}

export const SlabSettingsTab = forwardRef<
  SlabSettingsTabRef,
  SlabSettingsTabProps
>(({ schemeType, onSaveSuccess, onEditModeChange }, ref) => {
  const isPointBased = schemeType === 'POINTS';
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isEditMode, setIsEditMode] = useState(false);
  const [slabs, setSlabs] = useState<Slab[]>([]);
  const [originalSlabs, setOriginalSlabs] = useState<Slab[]>([]);
  const schemeTypeText = isPointBased ? 'point based' : 'amount based';

  // Fetch workspace slabs
  const {
    data: workspaceSlabs = [],
    isLoading: isLoadingSlabs,
    refetch: refetchSlabs,
  } = useGetWorkspaceSlabsQuery(
    {
      sellerWorkspaceId: workspaceId,
      workspaceId: workspaceId,
    },
    {
      skip: !workspaceId,
    }
  );

  const [upsertSlabs, { isLoading: isSaving }] =
    useUpsertWorkspaceSlabsMutation();

  // Convert workspace slabs to component Slab format
  useEffect(() => {
    if (workspaceSlabs && workspaceSlabs.length > 0) {
      const convertedSlabs: Slab[] = workspaceSlabs.map((ws, index) => ({
        id: ws.id,
        name: `Slab ${index + 1}`,
        amount: isPointBased ? undefined : String(ws.contribution),
        points: isPointBased ? String(ws.contribution) : undefined,
        reward: ws.reward || '',
      }));
      setSlabs(convertedSlabs);
    } else if (!isLoadingSlabs) {
      // If no slabs exist, initialize with empty array
      setSlabs([]);
    }
  }, [workspaceSlabs, isLoadingSlabs, isPointBased]);

  // Initialize original slabs when entering edit mode
  useEffect(() => {
    if (isEditMode && originalSlabs.length === 0) {
      setOriginalSlabs([...slabs]);
    }
  }, [isEditMode]);

  const handleEdit = () => {
    setIsEditMode(true);
    setOriginalSlabs([...slabs]);
    if (onEditModeChange) {
      onEditModeChange(true);
    }
  };

  const handleCancel = () => {
    setIsEditMode(false);
    setSlabs([...originalSlabs]);
    setOriginalSlabs([]);
    if (onEditModeChange) {
      onEditModeChange(false);
    }
  };

  const handleSave = async () => {
    if (!workspaceId) {
      console.error('Workspace ID is required to save slabs');
      return;
    }

    try {
      // Convert component Slab format to API WorkspaceSlabInput format
      const slabsToSave = slabs
        .filter((slab) => {
          // Filter out empty slabs
          const contribution = isPointBased ? slab.points : slab.amount;
          return contribution && contribution.trim() !== '';
        })
        .map((slab) => {
          const contribution = isPointBased
            ? parseFloat(slab.points || '0')
            : parseFloat(slab.amount?.replace(/[^0-9.]/g, '') || '0');

          return {
            contribution,
            reward: slab.reward || null,
          };
        });

      await upsertSlabs({
        sellerWorkspaceId: workspaceId,
        workspaceId: workspaceId,
        slabs: slabsToSave,
      }).unwrap();

      // Refetch slabs to get updated data with new IDs
      await refetchSlabs();

      setIsEditMode(false);
      setOriginalSlabs([]);
      if (onEditModeChange) {
        onEditModeChange(false);
      }
      if (onSaveSuccess) {
        onSaveSuccess();
      }
    } catch (error) {
      console.error('Error saving slabs:', error);
      // Optionally show error toast/notification
      throw error; // Re-throw to let parent handle error state
    }
  };

  // Notify parent when edit mode changes
  useEffect(() => {
    if (onEditModeChange) {
      onEditModeChange(isEditMode);
    }
  }, [isEditMode, onEditModeChange]);

  // Expose methods via ref
  useImperativeHandle(ref, () => ({
    isEditMode,
    handleEdit,
    handleCancel,
    handleSave,
  }));

  const handleAddSlab = () => {
    const newId = `temp-${Date.now()}-${slabs.length}`;
    const newSlabs = [
      ...slabs,
      {
        id: newId,
        name: `Slab ${slabs.length + 1}`,
        amount: isPointBased ? undefined : '',
        points: isPointBased ? '' : undefined,
        reward: '',
      },
    ];
    // Update names for all slabs to ensure correct numbering
    const updatedSlabs = newSlabs.map((slab, index) => ({
      ...slab,
      name: `Slab ${index + 1}`,
    }));
    setSlabs(updatedSlabs);
  };

  const handleDeleteSlab = (id: string) => {
    if (slabs.length > 1) {
      const filteredSlabs = slabs.filter((slab) => slab.id !== id);
      // Update names for all remaining slabs to ensure correct numbering
      const updatedSlabs = filteredSlabs.map((slab, index) => ({
        ...slab,
        name: `Slab ${index + 1}`,
      }));
      setSlabs(updatedSlabs);
    }
  };

  const updateSlab = (
    id: string,
    field: 'amount' | 'points' | 'reward',
    value: string
  ) => {
    setSlabs(
      slabs.map((slab) => (slab.id === id ? { ...slab, [field]: value } : slab))
    );
  };

  const formatAmount = (value: string) => {
    if (!value) return '';
    const numValue = value.replace(/[^0-9]/g, '');
    if (!numValue) return '';
    return `₹${Number(numValue).toLocaleString('en-IN')}`;
  };

  // Show loading state while fetching
  if (isLoadingSlabs) {
    return (
      <div className="slab-settings-tab">
        <div style={{ padding: '20px', textAlign: 'center' }}>
          Loading slabs...
        </div>
      </div>
    );
  }

  return (
    <div className="slab-settings-tab">
      <div className="slab-settings-tab-info">
        <img
          src={SHARED_SVGS.InfoIcon as string}
          alt="info"
          width={16}
          height={16}
          style={{ display: 'block' }}
        />
        <GetString
          text={`Configured ${schemeTypeText} slabs in config settings. To change go to `}
          fontSize="12px"
          fontColor="#262626"
          style={{ lineHeight: '16px' }}
        />
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            // TODO: Navigate to config settings
            console.log('Navigate to config settings');
          }}
          className="slab-settings-tab-link"
        >
          config settings
        </a>
      </div>

      <div className="slab-settings-tab-table-container">
        <div className="slab-settings-tab-table">
          {/* Header */}
          <div className="slab-settings-tab-table-header">
            <div className="slab-settings-tab-table-header-cell">
              <GetString
                text="Slabs"
                fontSize="12px"
                fontStyle="semibold"
                fontColor="#8C8C8C"
              />
            </div>
            <div className="slab-settings-tab-table-header-cell">
              <GetString
                text={isPointBased ? 'Points' : 'Amount'}
                fontSize="12px"
                fontStyle="semibold"
                fontColor="#8C8C8C"
              />
            </div>
            <div className="slab-settings-tab-table-header-cell slab-settings-tab-table-header-cell-reward">
              <GetString
                text="Reward"
                fontSize="12px"
                fontStyle="semibold"
                fontColor="#8C8C8C"
              />
            </div>
          </div>

          {/* Rows */}
          {slabs.length === 0 && !isEditMode ? (
            <div
              style={{
                padding: '20px',
                textAlign: 'center',
                color: '#8C8C8C',
              }}
            >
              No slabs configured. Click Edit to add slabs.
            </div>
          ) : (
            slabs.map((slab, index) => (
              <div
                key={slab.id}
                className={`slab-settings-tab-table-row ${
                  index === slabs.length - 1 ? 'last-row' : ''
                }`}
              >
                <div className="slab-settings-tab-table-cell">
                  <GetString
                    text={slab.name}
                    fontSize="14px"
                    fontColor="#262626"
                  />
                </div>
                <div className="slab-settings-tab-table-cell">
                  {isEditMode ? (
                    <ZoInputText
                      name={`${isPointBased ? 'points' : 'amount'}-${slab.id}`}
                      title=""
                      value={
                        isPointBased ? slab.points || '' : slab.amount || ''
                      }
                      placeholder=""
                      onBlur={() => {}}
                      onFocus={() => {}}
                      customZoInputContainerStyle={{
                        width: '73px',
                      }}
                      textFeildStyleProps={{
                        height: '28px',
                      }}
                      inputFieldProps={{
                        name: `${isPointBased ? 'points' : 'amount'}-${slab.id}`,
                        value: isPointBased
                          ? slab.points || ''
                          : slab.amount || '',
                        onChange: (e) =>
                          updateSlab(
                            slab.id,
                            isPointBased ? 'points' : 'amount',
                            e.target.value
                          ),
                        type: 'text',
                        style: {
                          padding: '4px 8px',
                          fontSize: '14px',
                        },
                      }}
                    />
                  ) : (
                    <GetString
                      text={
                        isPointBased
                          ? slab.points || ''
                          : slab.amount
                            ? formatAmount(slab.amount)
                            : ''
                      }
                      fontSize="14px"
                      fontColor="#454545"
                    />
                  )}
                </div>
                <div className="slab-settings-tab-table-cell slab-settings-tab-table-cell-reward">
                  {isEditMode ? (
                    <div className="slab-settings-tab-reward-input-wrapper">
                      <div className="slab-settings-tab-reward-input-container">
                        <div className="slab-settings-tab-reward-icon-selector">
                          <img
                            src={SHARED_SVGS.ZoCoinIcon as string}
                            alt="coin"
                            width={20}
                            height={20}
                          />
                          <img
                            src={SHARED_SVGS.SelectArrowDown as string}
                            alt="dropdown"
                            width={10}
                            height={10}
                          />
                        </div>
                        <div className="slab-settings-tab-reward-divider" />
                        <input
                          type="text"
                          className="slab-settings-tab-reward-text-input"
                          placeholder="✏️ Input text"
                          value={slab.reward}
                          onChange={(e) =>
                            updateSlab(slab.id, 'reward', e.target.value)
                          }
                        />
                      </div>
                      {slabs.length > 1 && (
                        <img
                          src={SHARED_SVGS.CloseIconSmall as string}
                          alt="delete"
                          width={16}
                          height={16}
                          className="slab-settings-tab-delete-icon"
                          onClick={() => handleDeleteSlab(slab.id)}
                        />
                      )}
                    </div>
                  ) : (
                    <GetString
                      text={slab.reward}
                      fontSize="14px"
                      fontColor="#454545"
                    />
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {isEditMode && (
        <Button
          variant="outlined"
          startIcon={
            <img
              src={
                (SHARED_SVGS as any).AddCircleBlueOutlined ||
                (SHARED_SVGS.AddCircle as string)
              }
              width={20}
              height={20}
              alt=""
            />
          }
          onClick={handleAddSlab}
          sx={{
            color: '#32A7E8',
            textTransform: 'none',
            backgroundColor: '#EBF6FD',
            borderColor: '#32A7E8',
            fontSize: '14px',
            marginTop: '12px',
            padding: '6px 12px',
            borderRadius: '4px',
            fontFamily: "'Segoe-UI-VF-semiBold', sans-serif",
            fontWeight: 600,
            '&:hover': {
              backgroundColor: '#EBF6FD',
              borderColor: '#32A7E8',
            },
          }}
        >
          Add Slab
        </Button>
      )}
    </div>
  );
});

export const SlabSettingsTabFooter: React.FC<{
  onCancel: () => void;
  onSave: () => void;
  isSaving?: boolean;
}> = ({ onCancel, onSave, isSaving = false }) => {
  return (
    <>
      <Button
        variant="outlined"
        onClick={onCancel}
        disabled={isSaving}
        sx={{
          textTransform: 'none',
          color: '#DD360C',
          borderColor: '#DD360C',
          fontFamily: "'Segoe-UI-VF', sans-serif",
          fontSize: '14px',
          padding: '10px 24px',
          borderRadius: '4px',
          '&:hover': {
            borderColor: '#DD360C',
            backgroundColor: 'transparent',
          },
        }}
      >
        Cancel
      </Button>
      <Button
        variant="contained"
        onClick={onSave}
        disabled={isSaving}
        sx={{
          textTransform: 'none',
          backgroundColor: '#32A7E8',
          fontFamily: "'Segoe-UI-VF', sans-serif",
          fontSize: '14px',
          padding: '10px 24px',
          borderRadius: '4px',
          '&:hover': {
            backgroundColor: '#2a8fc7',
          },
        }}
      >
        {isSaving ? 'Saving...' : 'Save'}
      </Button>
    </>
  );
};
