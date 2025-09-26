import React, { useEffect, useState } from 'react';
import './expression-dropdown.scss';
import { SHARED_SVGS, useOuterClick } from '@zonofi/shared';
import { ZoInputText, ZoInputTextArea } from '@zonofi/zo-components';

interface ExpressionOption {
  label: string;
  value: string;
}

interface ExpressionDropdownProps {
  value?: string;
  onChange: (value: string, isCustom?: boolean) => void;
  placeholder?: string;
  options: ExpressionOption[];
}

const ExpressionDropdown: React.FC<ExpressionDropdownProps> = ({
  value,
  onChange,
  placeholder = 'Select Expression',
  options,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customExpression, setCustomExpression] = useState('');
  const [selectedOption, setSelectedOption] = useState<ExpressionOption | null>(
    null
  );
  const [isInValidRegex, setIsInValidRegex] = useState(false);
  const dropdownRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.expression-dropdown')) return;
    setIsOpen(false);
  });

  const handleToggleDropdown = () => {
    setIsOpen(!isOpen);
    setShowCustomInput(false);
  };

  const handleOptionSelect = (option: ExpressionOption) => {
    setSelectedOption(option);
    onChange(option.value);
    setIsOpen(false);
  };

  const handleAddCustomClick = () => {
    setShowCustomInput(true);
  };

  const handleCustomSubmit = () => {
    if (
      customExpression.trim() &&
      validateIfStringIsValidRegex(customExpression)
    ) {
      onChange(customExpression, true);
      setSelectedOption(null);
      setIsOpen(false);
      setCustomExpression('');
      setShowCustomInput(false);
    }
  };
  const validateIfStringIsValidRegex = (pattern: string) => {
    try {
      new RegExp(pattern);
      const isValid = /(\\.|[\^\$\*\+\?\[\]\(\)\{\}\|])/.test(pattern);
      setIsInValidRegex(!isValid);
      return isValid;
    } catch {
      setIsInValidRegex(true);
      return false;
    }
  };
  const handleCustomCancel = () => {
    setCustomExpression('');
    setShowCustomInput(false);
  };

  const getDisplayValue = () => {
    if (selectedOption) {
      return selectedOption.label;
    }
    if (value && !options.find((opt) => opt.value === value)) {
      return value; // Custom value
    }
    return '';
  };
  useEffect(() => {
    setSelectedOption(options.find((opt) => opt.value === value) || null);
  }, [value]);
  return (
    <div className="expression-dropdown" ref={dropdownRef}>
      <div
        className={`dropdown-trigger ${isOpen ? 'open' : ''}`}
        onClick={handleToggleDropdown}
      >
        <span
          className={`dropdown-value primary-font-regular ${
            !getDisplayValue() ? 'placeholder' : ''
          }`}
        >
          {getDisplayValue() || placeholder}
        </span>
        <div className={`dropdown-arrow ${isOpen ? 'rotated' : ''}`}>
          <img src={SHARED_SVGS.DownArrow} alt="" />
        </div>
      </div>

      {isOpen && (
        <div className="dropdown-menu">
          {options.map((option) => (
            <div
              key={option.value}
              className={`dropdown-option ${
                selectedOption?.value === option.value ? 'selected' : ''
              }`}
              onClick={() => handleOptionSelect(option)}
            >
              <div className="option-pattern primary-font-regular">
                {option.label}
              </div>
            </div>
          ))}

          {!showCustomInput ? (
            <div
              className="dropdown-option add-custom primary-font-semibold"
              onClick={handleAddCustomClick}
            >
              <img src={SHARED_SVGS.AddCircleBlueOutlined} alt="" />
              Add Custom Expression
            </div>
          ) : (
            <div className="custom-input-container">
              <div className="custom-input-container-top">
                <ZoInputTextArea
                  placeholder="Enter Custom Expression"
                  onBlur={() => {}}
                  onChange={(e) => setCustomExpression(e.target.value)}
                />
                <div className="custom-actions">
                  <img
                    src={SHARED_SVGS.CloseRed}
                    alt=""
                    onClick={handleCustomCancel}
                    width={24}
                  />
                  <img
                    src={SHARED_SVGS.VerificationSuccessIcon}
                    alt=""
                    onClick={handleCustomSubmit}
                    width={28}
                  />
                </div>
              </div>
              {isInValidRegex && (
                <div className="custom-input-container-error-message primary-font-regular">
                  Invalid RegularExpression Pattern
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ExpressionDropdown;
