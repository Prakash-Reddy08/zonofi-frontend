import React from 'react';
import { ZoButton, ZoTooltip } from '@zonofi/zo-components';
import './custom-select.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { useGetPdfCoordinatesMutation } from '@zonofi/seller-rtk-store';
import { ExtendedHighlightArea } from '../hooks/use-invoice-pdf-viewer';
import ExpressionDropdown from './expression-dropdown';

interface Option {
  label: string;
  value: string;
}

interface CustomSelectProps {
  label: string;
  required?: boolean;
  value: string;
  options: Option[];
  placeholder?: string;
  onSelectValue: (value: string, isCustom?: boolean) => void;
  color: string;
  extractedValue?: string;
  onEditClick?: () => void;
  getCoordinatesAPIResponse: ReturnType<typeof useGetPdfCoordinatesMutation>[1];
  editModeCategory: string | null;
  highlightAreas: ExtendedHighlightArea[];
  isPreview: boolean;
  error?: boolean;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  label,
  required = false,
  value,
  options,
  placeholder = 'Select',
  onSelectValue,
  color,
  extractedValue,
  onEditClick,
  getCoordinatesAPIResponse,
  editModeCategory,
  highlightAreas,
  isPreview,
  error,
}) => {
  const noOfHighlightedAreas = highlightAreas.filter(
    (area) => area.category === label
  ).length;
  return (
    <div
      className={`custom-select-container ${
        error ? 'custom-select-error' : ''
      }`}
    >
      <label className="custom-select-label primary-font-semibold">
        <span className="dot" style={{ backgroundColor: color }}></span>
        {label}
        {required && <span className="required">*</span>}
      </label>
      {isPreview ? (
        <div className="primary-font-regular">{extractedValue || ''}</div>
      ) : (
        <div className="custom-select-input-section">
          <img
            src={SHARED_SVGS.MappingArrow}
            alt=""
            style={{ marginTop: '14px' }}
          />
          <div className="custom-select-field">
            {/* <ZoSelect
              placeholder={placeholder}
              options={options}
              value={value}
              onSelectValue={(val: string) => onSelectValue(val)}
            /> */}
            <ExpressionDropdown
              value={value}
              onChange={onSelectValue}
              placeholder={placeholder}
              options={options}
            />
            <div className="custom-select-extracted primary-font-regular">
              {getCoordinatesAPIResponse?.isLoading &&
              getCoordinatesAPIResponse?.originalArgs?.category === label ? (
                <div className="primary-font-regular custom-select-scanning-text">
                  <img src={SHARED_SVGS.SynchronizeBlue} alt="" />
                  Scanning Uploaded document
                </div>
              ) : editModeCategory === label || (value && !extractedValue) ? (
                <div className="primary-font-semibold custom-select-warning-text">
                  {noOfHighlightedAreas >= 1
                    ? `Looks like there are ${noOfHighlightedAreas} fields that could be '${label}'. Please pick the right one from the document.`
                    : `No results. Please choose a different expression.`}
                </div>
              ) : (
                extractedValue || 'Extracted Value'
              )}
              {extractedValue && editModeCategory !== label && (
                <ZoTooltip title="Modify Parameter" placement="bottom">
                  <ZoButton
                    onClick={() => {
                      onEditClick?.();
                    }}
                    startIcon={
                      <img src={SHARED_SVGS.EditIconBlack} width={16} alt="" />
                    }
                    variant={'secondary'}
                    label={''}
                    style={{
                      border: 'none',
                      width: 'max-content',
                      height: 'max-content',
                      padding: '4px',
                    }}
                  />
                </ZoTooltip>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomSelect;
