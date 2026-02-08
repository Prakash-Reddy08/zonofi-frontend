import React from 'react';
import { GetString, ZoTooltip } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import { MenuItem, Select, SelectChangeEvent } from '@mui/material';
import './scheme-configuration-section.scss';

interface SchemeConfigurationSectionProps {
  isEditMode: boolean;
  slabType: 'POINTS' | 'VALUE';
  invoicesToInclude: 'PRIMARY' | 'SECONDARY' | 'ALL';
  onSlabTypeChange?: (value: 'POINTS' | 'VALUE') => void;
  onInvoicesToIncludeChange?: (value: 'PRIMARY' | 'SECONDARY' | 'ALL') => void;
}

const SLAB_TYPE_OPTIONS = [
  {
    value: 'VALUE',
    label: 'Value Based',
    description:
      'Rewards are calculated based on the total purchase value of a product/SKU. Use this when slabs and incentives depend on the invoice amount.',
  },
  {
    value: 'POINTS',
    label: 'Points Based',
    description:
      'Rewards are calculated using points per product or unit. Use this when incentives are earned based on quantity sold.',
  },
];

const INVOICES_OPTIONS = [
  { value: 'PRIMARY', label: 'Primary Invoices' },
  { value: 'SECONDARY', label: 'Secondary Invoices' },
  { value: 'ALL', label: 'All Invoices' },
];

const SLAB_TYPE_TOOLTIP =
  'Choose between amount-based or points-based calculation for your scheme slabs. This determines how customer progress is tracked.';
const INVOICES_TOOLTIP =
  'Select which invoice types should be included in scheme calculations. This affects which transactions count towards slab targets.';

export const SchemeConfigurationSection: React.FC<
  SchemeConfigurationSectionProps
> = ({
  isEditMode,
  slabType,
  invoicesToInclude,
  onSlabTypeChange,
  onInvoicesToIncludeChange,
}) => {
  const getSlabTypeLabel = (type: 'POINTS' | 'VALUE') => {
    return SLAB_TYPE_OPTIONS.find((opt) => opt.value === type)?.label || '';
  };

  const getInvoicesLabel = (type: 'PRIMARY' | 'SECONDARY' | 'ALL') => {
    return INVOICES_OPTIONS.find((opt) => opt.value === type)?.label || '';
  };

  const handleSlabTypeChange = (event: SelectChangeEvent<string>) => {
    const value = event.target.value as 'POINTS' | 'VALUE';
    onSlabTypeChange?.(value);
  };

  const handleInvoicesChange = (event: SelectChangeEvent<string>) => {
    const value = event.target.value as 'PRIMARY' | 'SECONDARY' | 'ALL';
    onInvoicesToIncludeChange?.(value);
  };

  return (
    <div className="scheme-configuration-section">
      <div className="scheme-configuration-section-header">
        <GetString
          text="Scheme Configuration"
          fontSize="14px"
          fontStyle="semibold"
          fontColor="#262626"
        />
      </div>

      <div className="scheme-configuration-section-content">
        {/* Slab Type Field */}
        <div className="scheme-configuration-field">
          {isEditMode ? (
            <div className="scheme-configuration-input-wrapper">
              <div className="scheme-configuration-label-row">
                <GetString
                  text="Slab Type"
                  fontSize="12px"
                  fontColor="#32a7e8"
                />
                <span className="scheme-configuration-required">*</span>
                <ZoTooltip
                  title={SLAB_TYPE_TOOLTIP}
                  theme="light"
                  arrowDirection="top"
                  hideIcon={false}
                >
                  <img
                    src={SHARED_SVGS.InfoIcon as string}
                    alt="info"
                    width={16}
                    height={16}
                    style={{ cursor: 'pointer' }}
                  />
                </ZoTooltip>
              </div>
              <Select
                value={slabType}
                onChange={handleSlabTypeChange}
                displayEmpty
                className="scheme-configuration-select"
                renderValue={(value) => {
                  const selected = SLAB_TYPE_OPTIONS.find(
                    (opt) => opt.value === value
                  );
                  return selected?.label || '';
                }}
                sx={{
                  '& .MuiSelect-select': {
                    widows: '300px',
                  },
                }}
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxWidth: '300px',
                    },
                  },
                }}
                IconComponent={(props) => (
                  <img
                    {...props}
                    src={
                      SHARED_SVGS.SelectArrowDown || SHARED_SVGS.DownArrowBlue
                    }
                    alt="dropdown"
                    width={16}
                    height={16}
                    style={{
                      right: '8px',
                      position: 'absolute',
                      pointerEvents: 'none',
                    }}
                  />
                )}
              >
                {SLAB_TYPE_OPTIONS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2px',
                      }}
                    >
                      <GetString
                        text={option.label}
                        fontSize="14px"
                        fontColor="#262626"
                      />
                      <GetString
                        text={option.description}
                        fontSize="12px"
                        fontColor="#595959"
                        style={{
                          whiteSpace: 'normal',
                          wordWrap: 'break-word',
                        }}
                      />
                    </div>
                  </MenuItem>
                ))}
              </Select>
            </div>
          ) : (
            <div className="scheme-configuration-view-field">
              <GetString text="Slab Type" fontSize="12px" fontColor="#8C8C8C" />
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <GetString
                  text={getSlabTypeLabel(slabType)}
                  fontSize="14px"
                  fontColor="#262626"
                />
                <ZoTooltip
                  title={
                    slabType === 'POINTS'
                      ? 'Rewards are calculated using points per product or unit. Use this when incentives are earned based on quantity sold.'
                      : 'Rewards are calculated based on the total purchase value of a product/SKU. Use this when slabs and incentives depend on the invoice amount.'
                  }
                  theme="light"
                  arrowDirection="top"
                  hideIcon={false}
                >
                  <img
                    src={SHARED_SVGS.InfoIcon as string}
                    alt="info"
                    width={14}
                    height={14}
                    style={{ cursor: 'pointer' }}
                  />
                </ZoTooltip>
              </div>
            </div>
          )}
        </div>

        {/* Invoices to Include Field */}
        <div className="scheme-configuration-field">
          {isEditMode ? (
            <div className="scheme-configuration-input-wrapper">
              <div className="scheme-configuration-label-row">
                {/* <GetString
                  text="Invoices to include"
                  fontSize="12px"
                  fontColor="#32a7e8"
                /> */}
                {/* <span className="scheme-configuration-required">*</span> */}
                {/* <ZoTooltip
                  title={INVOICES_TOOLTIP}
                  theme="light"
                  arrowDirection="top"
                  hideIcon={false}
                >
                  <img
                    src={SHARED_SVGS.InfoIcon as string}
                    alt="info"
                    width={16}
                    height={16}
                    style={{ cursor: 'pointer' }}
                  />
                </ZoTooltip> */}
              </div>
              {/* <Select
                value={invoicesToInclude}
                onChange={handleInvoicesChange}
                displayEmpty
                className="scheme-configuration-select"
                IconComponent={(props) => (
                  <img
                    {...props}
                    src={SHARED_SVGS.SelectArrowDown || SHARED_SVGS.DownArrowBlue}
                    alt="dropdown"
                    width={16}
                    height={16}
                    style={{ right: '8px', position: 'absolute', pointerEvents: 'none' }}
                  />
                )}
              >
                {INVOICES_OPTIONS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select> */}
            </div>
          ) : (
            <div className="scheme-configuration-view-field">
              {/* <GetString
                text="Invoices to include"
                fontSize="12px"
                fontColor="#8C8C8C"
              />
              <GetString
                text={getInvoicesLabel(invoicesToInclude)}
                fontSize="14px"
                fontColor="#262626"
              /> */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
