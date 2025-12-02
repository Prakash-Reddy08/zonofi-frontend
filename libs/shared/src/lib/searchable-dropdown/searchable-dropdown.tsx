import React, { useState, useEffect, useMemo } from 'react';
import './searchable-dropdown.scss';
import { useOuterClick } from '../helpers/use-outer-click';
import { debounce } from 'lodash';
import { SHARED_SVGS } from '../assets';
import { CustomSvg } from '@zonofi/shared';

export interface GenericOption {
  id: string;
  title: string;
}

interface SearchableDropdownProps {
  onChange: (selectedOption: GenericOption) => void;
  placeholder?: string;
  className?: string;
  value?: { id: string; title: string } | null;
  disabled?: boolean;
  startIcon?: string;
  // Generic fetcher function
  fetchOptions: (search: string) => Promise<GenericOption[]>;
}

export const SearchableDropdown: React.FC<SearchableDropdownProps> = ({
  onChange,
  placeholder = 'Select...',
  className = '',
  value = null,
  disabled = false,
  fetchOptions,
  startIcon,
}) => {
  const dropdownRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.searchable-dropdown')) return;
    setIsOpen(false);
  });

  const [options, setOptions] = useState<GenericOption[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOption, setSelectedOption] = useState(value || null);
  const [loading, setLoading] = useState(false);
  const [placeHolder, setPlaceHolder] = useState(value?.title || placeholder);
  const debouncedFetch = useMemo(() => {
    return debounce(async (search: string) => {
      setLoading(true);
      try {
        const data = await fetchOptions(search);
        setOptions(data);
      } catch (e) {
        setOptions([]);
      } finally {
        setLoading(false);
      }
    }, 500);
  }, [fetchOptions]);

  useEffect(() => {
    return () => {
      debouncedFetch.cancel();
    };
  }, [debouncedFetch]);

  useEffect(() => {
    if (value?.title) {
      setPlaceHolder(value.title);
    }
  }, [value]);

  useEffect(() => {
    if (isOpen) {
      debouncedFetch('');
    }
  }, [isOpen]);

  const handleSelect = (option: GenericOption) => {
    setSelectedOption({ id: option.id, title: option.title });
    onChange(option);
    setIsOpen(false);
    setSearchTerm('');
    setPlaceHolder(option.title);
  };

  //   const filteredOptions = options.filter((opt) =>
  //     opt.title.toLowerCase().includes(searchTerm.toLowerCase())
  //   );

  return (
    <div ref={dropdownRef} className={`searchable-dropdown ${className}`}>
      <div className="searchable-dropdown__input-container">
        <CustomSvg
          svg={SHARED_SVGS.GroupTabIconComponent}
          width={20}
          height={20}
          colors={{
            fill: '#262626',
          }}
        />
        <input
          type="text"
          className={`searchable-dropdown__input primary-font-regular ${
            value?.title ? 'selected' : ''
          }`}
          placeholder={placeHolder}
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            debouncedFetch(e.target.value);
          }}
          onClick={() => setIsOpen(true)}
          disabled={disabled}
        />
        <img
          className={`searchable-dropdown__toggle-icon ${
            isOpen ? 'searchable-dropdown__toggle-icon--open' : ''
          }`}
          src={SHARED_SVGS.SelectArrowUp}
          width={16}
          height={16}
          alt=""
          onClick={() => setIsOpen((prev) => !prev)}
        />
      </div>

      {isOpen && (
        <div className="searchable-dropdown__options-container">
          {loading ? (
            <div className="searchable-dropdown__no-options">Loading...</div>
          ) : options.length > 0 ? (
            options.map((option) => (
              <div
                key={option.id}
                className={`searchable-dropdown__option ${
                  selectedOption?.id === option.id
                    ? 'searchable-dropdown__option--selected'
                    : ''
                }`}
                onClick={() => handleSelect(option)}
              >
                {startIcon && (
                  <div className="searchable-dropdown__icon">
                    <img src={startIcon} width="24" height="24" alt="icon" />
                  </div>
                )}
                <div className="searchable-dropdown__content">
                  <div className="searchable-dropdown__title primary-font-regular">
                    {option.title}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="searchable-dropdown__no-options">
              No items found
            </div>
          )}
        </div>
      )}
    </div>
  );
};
