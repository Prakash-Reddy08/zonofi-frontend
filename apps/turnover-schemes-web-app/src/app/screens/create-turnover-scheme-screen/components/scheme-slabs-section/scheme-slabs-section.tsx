import React, {
  useState,
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
} from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@mui/material';
import { GetString, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import './scheme-slabs-section.scss';

export interface Slab {
  id: string;
  amount: string;
  reward: string;
  rewardType?: string;
  isRewardDropdownOpen?: boolean;
}

export interface RewardOption {
  label?: string;
  value: string;
  icon?: string;
  emoji?: string;
  type: 'emoji' | 'icon';
}

const SLAB_COLORS = [
  { bg: '#EAF8F2', border: '#D9D9D9' }, // Green
  { bg: '#FFF7E6', border: '#D9D9D9' }, // Orange
  { bg: '#EBF6FD', border: '#D9D9D9' }, // Cyan
];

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

export interface SchemeSlabsSectionRef {
  getSlabs: () => Slab[];
}

export interface SchemeSlabsSectionProps {
  onChange?: () => void;
  initialSlabs?: Slab[];
  schemeType?: string; // 'points' or 'value'
}

export const SchemeSlabsSection = forwardRef<
  SchemeSlabsSectionRef,
  SchemeSlabsSectionProps
>((props, ref) => {
  const { onChange, initialSlabs, schemeType = 'value' } = props;
  const [isInitialized, setIsInitialized] = useState(false);
  const [slabs, setSlabs] = useState<Slab[]>([
    {
      id: '1',
      amount: '',
      reward: '',
      rewardType: '',
      isRewardDropdownOpen: false,
    },
  ]);

  // Initialize with initial slabs when editing
  useEffect(() => {
    if (initialSlabs && initialSlabs.length > 0 && !isInitialized) {
      setSlabs(initialSlabs);
      setIsInitialized(true);
    }
  }, [initialSlabs, isInitialized]);
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [dropdownPositions, setDropdownPositions] = useState<{
    [key: string]: { top: number; left: number; width: number };
  }>({});

  const addSlab = () => {
    const newId = String(slabs.length + 1);
    setSlabs([
      ...slabs,
      {
        id: newId,
        amount: '',
        reward: '',
        rewardType: '',
        isRewardDropdownOpen: false,
      },
    ]);
  };

  const deleteSlab = (id: string) => {
    if (slabs.length > 1) {
      setSlabs(slabs.filter((slab) => slab.id !== id));
    }
  };

  const updateSlab = (
    id: string,
    field: 'amount' | 'reward' | 'rewardType' | 'isRewardDropdownOpen',
    value: string | boolean
  ) => {
    setSlabs((prevSlabs) =>
      prevSlabs.map((slab) =>
        slab.id === id ? { ...slab, [field]: value } : slab
      )
    );
  };

  const toggleRewardDropdown = (id: string, event?: React.MouseEvent) => {
    setSlabs((prevSlabs) => {
      const currentSlab = prevSlabs.find((s) => s.id === id);
      const isOpening = !currentSlab?.isRewardDropdownOpen;

      if (isOpening && event) {
        const target = event.currentTarget as HTMLElement;
        const wrapper = target.closest('.reward-field-wrapper') as HTMLElement;
        if (wrapper) {
          const wrapperRect = wrapper.getBoundingClientRect();
          setDropdownPositions((prevPositions) => ({
            ...prevPositions,
            [id]: {
              top: wrapperRect.bottom + 4,
              left: wrapperRect.left,
              width: wrapperRect.width,
            },
          }));
        }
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

  const getSlabColor = (index: number) => {
    return SLAB_COLORS[index % SLAB_COLORS.length];
  };

  // Expose data via ref
  useImperativeHandle(ref, () => ({
    getSlabs: () => slabs,
  }));

  // Notify parent when slabs state changes - debounced to prevent excessive re-renders
  useEffect(() => {
    if (onChange) {
      const timeoutId = setTimeout(() => {
        onChange();
      }, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [slabs, onChange]);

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
        !target.closest('.reward-field-wrapper') &&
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

  return (
    <div className="scheme-slabs-section">
      <div className="scheme-slabs-section-header">
        <GetString
          text="Slabs"
          fontSize="16px"
          fontStyle="semibold"
          style={{ lineHeight: '22px' }}
        />
        <GetString
          text="Add Slabs for this incentive scheme"
          fontSize="14px"
          fontColor="#8C8C8C"
          style={{ lineHeight: '20px' }}
        />
      </div>

      <div className="scheme-slabs-list">
        {slabs.map((slab, index) => {
          const colorScheme = getSlabColor(index);
          return (
            <div key={slab.id} className="scheme-slab-item">
              <div
                className="scheme-slab-header"
                style={{
                  backgroundColor: colorScheme.bg,
                  borderColor: colorScheme.border,
                }}
              >
                <img
                  src={SHARED_SVGS.GroupIcon}
                  alt="drag handle"
                  style={{ width: '14px', height: '14px' }}
                />
                <GetString
                  text={`Slab ${index + 1}`}
                  fontSize="14px"
                  fontStyle="semibold"
                  style={{ flex: 1, lineHeight: '20px' }}
                />
                {slabs.length > 1 && (
                  <div className="scheme-slab-delete-icon">
                    <SHARED_SVGS.DeleteIcon
                      color="#DD360C"
                      style={{
                        cursor: 'pointer',
                        width: '20px',
                        height: '20px',
                      }}
                      onClick={() => deleteSlab(slab.id)}
                    />
                  </div>
                )}
              </div>

              <div className="scheme-slab-content">
                <div className="scheme-slab-fields">
                  <div className="scheme-slab-amount-field">
                    <ZoInputText
                      name={`amount-${slab.id}`}
                      title={schemeType === 'points' ? 'Points' : 'Amount'}
                      value={slab.amount}
                      placeholder="00"
                      onBlur={() => {}}
                      onFocus={() => {}}
                      startAdornment={
                        schemeType !== 'points' ? (
                          <div className="rupee-icon-container">
                            {getImageIcon(SHARED_SVGS.Rupee, '20px')}
                            <div className="adornment-divider" />
                          </div>
                        ) : null
                      }
                      customZoInputContainerStyle={{
                        width: '138px',
                      }}
                      textFeildStyleProps={{
                        height: '38px',
                      }}
                      inputFieldProps={{
                        name: `amount-${slab.id}`,
                        value: slab.amount,
                        onChange: (e) =>
                          updateSlab(slab.id, 'amount', e.target.value),
                        type: 'text',
                        placeholder: '00',
                        style: {
                          padding: '8px 10px',
                          fontSize: '14px',
                        },
                      }}
                    />
                  </div>

                  <div className="scheme-slab-reward-field">
                    <div className="reward-field-wrapper">
                      <label className="reward-field-label">Reward</label>
                      <div className="reward-input-container">
                        <div
                          ref={(el) => {
                            dropdownRefs.current[slab.id] = el;
                          }}
                          className={`reward-icon-selector ${
                            slab.isRewardDropdownOpen ? 'dropdown-open' : ''
                          }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleRewardDropdown(slab.id, e);
                          }}
                        >
                          {getSelectedRewardOption(slab) ? (
                            getSelectedRewardOption(slab)!.type === 'emoji' ? (
                              <span
                                style={{ fontSize: '20px', lineHeight: '20px' }}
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
                            getImageIcon(SHARED_SVGS.ZoCoinIcon, '20px')
                          )}
                          {getImageIcon(
                            slab.isRewardDropdownOpen
                              ? SHARED_SVGS.SelectArrowUp ||
                                  SHARED_SVGS.ArrowUpNew
                              : SHARED_SVGS.SelectArrowDown ||
                                  SHARED_SVGS.DownArrowBlue,
                            '10px'
                          )}
                        </div>
                        <div className="adornment-divider" />
                        <input
                          type="text"
                          className="reward-text-input"
                          placeholder="Ex: Trip to Singapur"
                          value={slab.reward}
                          onChange={(e) =>
                            updateSlab(slab.id, 'reward', e.target.value)
                          }
                        />
                      </div>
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
                              {/* <div className="reward-icon-row">
                                {ICON_OPTIONS.map((option, index) => (
                                  <div
                                    key={option.value}
                                    className={`reward-icon-item ${
                                      slab.rewardType === option.value
                                        ? 'selected'
                                        : ''
                                    }`}
                                    onClick={() => {
                                      updateSlab(slab.id, 'rewardType', option.value);
                                      toggleRewardDropdown(slab.id);
                                    }}
                                    title={option.value}
                                  >
                                    {getImageIcon(
                                      option.icon || SHARED_SVGS.ZoCoinIcon,
                                      '14.4px'
                                    )}
                                    <div className="reward-selection-indicator" />
                                  </div>
                                ))}
                              </div> */}
                            </div>
                          </div>,
                          document.body
                        )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Button
        variant="outlined"
        startIcon={
          <img src={SHARED_SVGS.AddCircle} width={20} height={20} alt="" />
        }
        onClick={addSlab}
        sx={{
          color: '#32A7E8',
          textTransform: 'none',
          backgroundColor: '#EBF6FD',
          borderColor: '#32A7E8',
          fontSize: '14px',
          marginTop: '12px',
          padding: '6px 12px',
          borderRadius: '4px',
          '&:hover': {
            backgroundColor: '#EBF6FD',
            borderColor: '#32A7E8',
          },
        }}
      >
        <span className="primary-font-semibold">Add Slab</span>
      </Button>
    </div>
  );
});
