import React, {
  useState,
  useEffect,
  useImperativeHandle,
  forwardRef,
  useRef,
} from 'react';
import { createPortal } from 'react-dom';
import { SHARED_SVGS, PRINCIPAL_COMMERCE_APP_ROUTES } from '@zonofi/shared';
import { GetString, ZoInputText } from '@zonofi/zo-components';
import { useNavigate } from 'react-router-dom';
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
  /** When provided, clicking "config settings" opens this callback (e.g. open config drawer) instead of navigating. */
  onOpenConfigSettings?: () => void;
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
  emoji?: string;
  isRewardDropdownOpen?: boolean;
}

export interface RewardOption {
  label?: string;
  value: string;
  icon?: string;
  emoji?: string;
  type: 'emoji' | 'icon';
}

// Emoji options (first row)
const EMOJI_OPTIONS: RewardOption[] = [
  { value: 'diamond', emoji: '💎', type: 'emoji' },
  { value: 'chip', emoji: '⛃', type: 'emoji' },
  { value: 'coin-emoji', emoji: '🪙', type: 'emoji' },
  { value: 'gift', emoji: '🎁', type: 'emoji' },
  { value: 'heart-gift', emoji: '💝', type: 'emoji' },
  { value: 'rocket', emoji: '🚀', type: 'emoji' },
  { value: 'trophy', emoji: '🏆', type: 'emoji' },
  { value: 'package', emoji: '📦', type: 'emoji' },
  { value: 'airplane', emoji: '✈️', type: 'emoji' },
  { value: 'map', emoji: '🗺️', type: 'emoji' },
  { value: 'briefcase', emoji: '🧳', type: 'emoji' },
];

// Icon options (second row)
const ICON_OPTIONS: RewardOption[] = [
  { value: 'coin-gold', icon: SHARED_SVGS.ZoCoinIcon, type: 'icon' },
  { value: 'coin-silver', icon: SHARED_SVGS.ZoCoinIcon, type: 'icon' },
  { value: 'coin-star', icon: SHARED_SVGS.ZoCoinIcon, type: 'icon' },
  { value: 'scooter', icon: SHARED_SVGS.ZoCoinIcon, type: 'icon' },
  { value: 'motorcycle', icon: SHARED_SVGS.ZoCoinIcon, type: 'icon' },
  { value: 'car', icon: SHARED_SVGS.ZoCoinIcon, type: 'icon' },
  { value: 'refrigerator', icon: SHARED_SVGS.ZoCoinIcon, type: 'icon' },
  { value: 'television', icon: SHARED_SVGS.ZoCoinIcon, type: 'icon' },
];

const ALL_REWARD_OPTIONS = [...EMOJI_OPTIONS, ...ICON_OPTIONS];

export const SlabSettingsTab = forwardRef<
  SlabSettingsTabRef,
  SlabSettingsTabProps
>(
  (
    { schemeType, onSaveSuccess, onEditModeChange, onOpenConfigSettings },
    ref
  ) => {
    const isPointBased = schemeType === 'POINTS';
    const workspaceId = useAppSelector(getWorkspaceId);
    const navigate = useNavigate();
    const [isEditMode, setIsEditMode] = useState(false);
    const [slabs, setSlabs] = useState<Slab[]>([]);
    const [originalSlabs, setOriginalSlabs] = useState<Slab[]>([]);
    const schemeTypeText = isPointBased ? 'point based' : 'amount based';
    const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
    const [dropdownPositions, setDropdownPositions] = useState<{
      [key: string]: { top: number; left: number; width: number };
    }>({});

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
    // Only run when NOT in edit mode to prevent overwriting user changes
    useEffect(() => {
      if (isEditMode) return; // Don't overwrite slabs while editing

      if (workspaceSlabs && workspaceSlabs.length > 0) {
        const convertedSlabs: Slab[] = workspaceSlabs.map((ws, index) => {
          // Derive rewardType from emoji if available
          let rewardType = '';
          if (ws.emoji) {
            const matchingOption = ALL_REWARD_OPTIONS.find(
              (opt) => opt.emoji === ws.emoji
            );
            if (matchingOption) {
              rewardType = matchingOption.value;
            }
          }

          return {
            id: ws.id,
            name: `Slab ${index + 1}`,
            amount: isPointBased ? undefined : String(ws.contribution),
            points: isPointBased ? String(ws.contribution) : undefined,
            reward: ws.reward || '',
            rewardType,
            emoji: ws.emoji || undefined,
            isRewardDropdownOpen: false,
          };
        });
        setSlabs(convertedSlabs);
      } else if (!isLoadingSlabs) {
        // If no slabs exist, initialize with empty array
        setSlabs([]);
      }
    }, [workspaceSlabs, isLoadingSlabs, isPointBased, isEditMode]);

    // Initialize original slabs when entering edit mode
    useEffect(() => {
      if (isEditMode && originalSlabs.length === 0 && slabs.length > 0) {
        setOriginalSlabs([...slabs]);
      }
    }, [isEditMode, slabs.length]);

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

            // Get the emoji value from the selected reward option
            const selectedOption = ALL_REWARD_OPTIONS.find(
              (opt) => opt.value === slab.rewardType
            );
            const emojiValue =
              selectedOption?.type === 'emoji' ? selectedOption.emoji : null;

            return {
              contribution,
              reward: slab.reward || null,
              emoji: emojiValue,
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
          rewardType: '',
          emoji: undefined,
          isRewardDropdownOpen: false,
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
      field:
        | 'amount'
        | 'points'
        | 'reward'
        | 'rewardType'
        | 'isRewardDropdownOpen',
      value: string | boolean
    ) => {
      setSlabs(
        slabs.map((slab) =>
          slab.id === id ? { ...slab, [field]: value } : slab
        )
      );
    };

    const toggleRewardDropdown = (id: string, event?: React.MouseEvent) => {
      // Calculate position BEFORE state update to avoid stale event
      let newPosition: { top: number; left: number; width: number } | null =
        null;

      if (event) {
        const target = event.currentTarget as HTMLElement;
        if (target) {
          const rect = target.getBoundingClientRect();
          newPosition = {
            top: rect.bottom + 4,
            left: rect.left,
            width: 400,
          };
        }
      }

      setSlabs((prevSlabs) => {
        const currentSlab = prevSlabs.find((s) => s.id === id);
        const isOpening = !currentSlab?.isRewardDropdownOpen;

        // Update dropdown position if opening and we have a valid position
        if (isOpening && newPosition) {
          setDropdownPositions((prevPositions) => ({
            ...prevPositions,
            [id]: newPosition!,
          }));
        }

        return prevSlabs.map((slab) =>
          slab.id === id
            ? { ...slab, isRewardDropdownOpen: !slab.isRewardDropdownOpen }
            : { ...slab, isRewardDropdownOpen: false }
        );
      });
    };

    const getSelectedRewardOption = (slab: Slab) => {
      if (slab.rewardType) {
        return ALL_REWARD_OPTIONS.find((opt) => opt.value === slab.rewardType);
      }
      return null;
    };

    const getImageIcon = (src: string, size?: string) => {
      return (
        <img
          alt="icon"
          src={src}
          width={size || '20px'}
          height={size || '20px'}
          style={{ display: 'block' }}
        />
      );
    };

    // Close dropdowns when clicking outside, scrolling, or resizing
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        const target = event.target as HTMLElement;
        if (
          !target.closest('.slab-settings-tab-reward-input-wrapper') &&
          !target.closest('.reward-dropdown-menu-portal')
        ) {
          setSlabs((prevSlabs) =>
            prevSlabs.map((slab) => ({
              ...slab,
              isRewardDropdownOpen: false,
            }))
          );
          setDropdownPositions({});
        }
      };

      const handleScroll = () => {
        setSlabs((prevSlabs) =>
          prevSlabs.map((slab) => ({
            ...slab,
            isRewardDropdownOpen: false,
          }))
        );
        setDropdownPositions({});
      };

      const handleResize = () => {
        setSlabs((prevSlabs) =>
          prevSlabs.map((slab) => ({
            ...slab,
            isRewardDropdownOpen: false,
          }))
        );
        setDropdownPositions({});
      };

      document.addEventListener('mousedown', handleClickOutside);
      window.addEventListener('scroll', handleScroll, true);
      window.addEventListener('resize', handleResize);

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        window.removeEventListener('scroll', handleScroll, true);
        window.removeEventListener('resize', handleResize);
      };
    }, []);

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
                  } ${isEditMode ? 'edit-mode' : 'view-mode'}`}
                >
                  <div className="slab-settings-tab-table-cell">
                    <GetString
                      text={slab.name}
                      fontSize="14px"
                      fontColor="#262626"
                    />
                  </div>
                  <div
                    className={`slab-settings-tab-table-cell ${isEditMode ? 'cell-with-input' : ''}`}
                  >
                    {isEditMode ? (
                      <input
                        type="text"
                        className="slab-settings-tab-points-input"
                        value={
                          isPointBased ? slab.points || '' : slab.amount || ''
                        }
                        placeholder="Placeholder"
                        onChange={(e) =>
                          updateSlab(
                            slab.id,
                            isPointBased ? 'points' : 'amount',
                            e.target.value
                          )
                        }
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
                  <div
                    className={`slab-settings-tab-table-cell slab-settings-tab-table-cell-reward ${isEditMode ? 'cell-with-input' : ''}`}
                  >
                    {isEditMode ? (
                      <div className="slab-settings-tab-reward-input-wrapper">
                        <div className="slab-settings-tab-reward-input-container">
                          <div
                            ref={(el) => {
                              dropdownRefs.current[slab.id] = el;
                            }}
                            className={`slab-settings-tab-reward-icon-selector ${
                              slab.isRewardDropdownOpen ? 'dropdown-open' : ''
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleRewardDropdown(slab.id, e);
                            }}
                          >
                            {getSelectedRewardOption(slab) ? (
                              getSelectedRewardOption(slab)!.type ===
                              'emoji' ? (
                                <span
                                  style={{
                                    fontSize: '20px',
                                    lineHeight: '20px',
                                  }}
                                >
                                  {getSelectedRewardOption(slab)!.emoji}
                                </span>
                              ) : (
                                getImageIcon(
                                  getSelectedRewardOption(slab)!.icon ||
                                    SHARED_SVGS.ZoCoinIcon,
                                  '20px'
                                )
                              )
                            ) : (
                              <img
                                src={SHARED_SVGS.ZoCoinIcon as string}
                                alt="coin"
                                width={20}
                                height={20}
                              />
                            )}
                            <img
                              src={
                                (slab.isRewardDropdownOpen
                                  ? SHARED_SVGS.SelectArrowUp ||
                                    SHARED_SVGS.ArrowUpNew
                                  : SHARED_SVGS.SelectArrowDown ||
                                    SHARED_SVGS.DownArrowBlue) as string
                              }
                              alt="dropdown"
                              width={16}
                              height={16}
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
                        {slab.isRewardDropdownOpen &&
                          dropdownPositions[slab.id] &&
                          createPortal(
                            <div
                              className="reward-dropdown-menu reward-dropdown-menu-portal"
                              style={{
                                position: 'fixed',
                                top: `${dropdownPositions[slab.id].top}px`,
                                left: `${dropdownPositions[slab.id].left}px`,
                                width: `400px`,
                                zIndex: 9999,
                              }}
                            >
                              <div className="reward-dropdown-header">
                                <span>Pick any icon</span>
                              </div>
                              <div className="reward-dropdown-content">
                                <div className="reward-emoji-row">
                                  {EMOJI_OPTIONS.map((option) => (
                                    <div
                                      key={option.value}
                                      className={`reward-icon-item ${
                                        slab.rewardType === option.value
                                          ? 'selected'
                                          : ''
                                      }`}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        updateSlab(
                                          slab.id,
                                          'rewardType',
                                          option.value
                                        );
                                        // Close dropdown after selection
                                        setSlabs((prevSlabs) =>
                                          prevSlabs.map((s) =>
                                            s.id === slab.id
                                              ? {
                                                  ...s,
                                                  isRewardDropdownOpen: false,
                                                }
                                              : s
                                          )
                                        );
                                      }}
                                      title={option.value}
                                    >
                                      <span className="reward-emoji">
                                        {option.emoji}
                                      </span>
                                      <div className="reward-selection-indicator" />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>,
                            document.body
                          )}
                      </div>
                    ) : (
                      <div className="slab-settings-tab-reward-display">
                        {getSelectedRewardOption(slab) &&
                        getSelectedRewardOption(slab)!.type === 'emoji' ? (
                          <span
                            style={{
                              fontSize: '20px',
                              lineHeight: '20px',
                            }}
                          >
                            {getSelectedRewardOption(slab)!.emoji}
                          </span>
                        ) : getSelectedRewardOption(slab) &&
                          getSelectedRewardOption(slab)!.type === 'icon' ? (
                          <img
                            src={
                              getSelectedRewardOption(slab)!.icon ||
                              SHARED_SVGS.ZoCoinIcon
                            }
                            alt="icon"
                            width={20}
                            height={20}
                          />
                        ) : null}
                        <GetString
                          text={slab.reward}
                          fontSize="14px"
                          fontColor="#454545"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {isEditMode && (
          <button
            onClick={handleAddSlab}
            className="slab-settings-tab-add-button"
            type="button"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 4V16M4 10H16"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Add Slab</span>
          </button>
        )}
      </div>
    );
  }
);

export const SlabSettingsTabFooter: React.FC<{
  onCancel: () => void;
  onSave: () => void;
  isSaving?: boolean;
}> = ({ onCancel, onSave, isSaving = false }) => {
  return (
    <div className="slab-settings-tab-footer">
      <button
        type="button"
        className="slab-settings-tab-footer-cancel"
        onClick={onCancel}
        disabled={isSaving}
      >
        Cancel
      </button>
      <button
        type="button"
        className="slab-settings-tab-footer-save"
        onClick={onSave}
        disabled={isSaving}
      >
        {isSaving ? 'Saving...' : 'Save'}
      </button>
    </div>
  );
};
