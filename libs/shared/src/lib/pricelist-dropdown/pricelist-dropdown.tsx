import React, { useState, useEffect, useMemo } from 'react';
import './pricelist-dropdown.scss';
import { useOuterClick } from '../helpers/use-outer-click';
import {
  getWorkspaceId,
  useAppSelector,
  usePriceListMutation,
} from '@zonofi/seller-rtk-store';
import { debounce } from 'lodash';
import { SHARED_SVGS } from '../assets';
import moment from 'moment';

// Types for the dropdown props
interface PriceListOption {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  selected?: boolean;
}

interface PriceListDropdownProps {
  onChange: (selectedOption: PriceListOption) => void;
  placeholder?: string;
  className?: string;
  value?: PriceListOption | null;
}

export const PriceListDropdown: React.FC<PriceListDropdownProps> = ({
  onChange,
  placeholder = 'Select price list...',
  className = '',
  value = null,
}) => {
  const dropdownRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.price-list-dropdown')) return;
    setIsOpen(false);
  });
  const [options, setOptions] = useState<PriceListOption[]>([]);
  const selectedPrincipal = useAppSelector(getWorkspaceId);
  const [priceListReq, priceListResonse] = usePriceListMutation();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOption, setSelectedOption] = useState<PriceListOption | null>(
    value || options.find((option) => option.selected) || null
  );
  const debouncedPriceListReq = useMemo(
    () =>
      debounce((searchValue: string) => {
        priceListReq({
          priceListRequest: {
            sellerWorkspaceId: selectedPrincipal,
            workspaceId: selectedPrincipal,
            pageNo: 1,
            pageSize: 20,
            searchKey: searchValue,
          },
        });
      }, 500),
    [priceListReq, selectedPrincipal]
  );
  const filteredOptions = options.filter((option) =>
    option.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const handleSelect = (option: PriceListOption) => {
    setSelectedOption(option);
    onChange(option);
    setIsOpen(false);
    setSearchTerm(option.title);
  };
  useEffect(() => {
    return () => {
      debouncedPriceListReq.cancel();
    };
  }, [debouncedPriceListReq]);
  useEffect(() => {
    if (selectedOption) {
      setSearchTerm(selectedOption.title);
    }
  }, [selectedOption]);
  useEffect(() => {
    if (priceListResonse.isLoading || priceListResonse.isSuccess) {
      return;
    }
    if (isOpen) {
      priceListReq({
        priceListRequest: {
          sellerWorkspaceId: selectedPrincipal,
          workspaceId: selectedPrincipal,
          pageNo: 1,
          pageSize: 20,
        },
      });
    }
  }, [isOpen, selectedPrincipal, priceListResonse]);
  useEffect(() => {
    if (priceListResonse.isSuccess) {
      const response = priceListResonse?.data?.pricing || [];
      const formattedData: PriceListOption[] = response?.map((note) => ({
        id: note.code,
        title: note.name,
        subtitle: note.criteria,
        date: note.createdOn,
      }));
      setOptions(formattedData);
    }
  }, [priceListResonse]);

  return (
    <div ref={dropdownRef} className={`price-list-dropdown ${className}`}>
      <div className="price-list-dropdown__input-container">
        <input
          type="text"
          className="price-list-dropdown__input primary-font-regular"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            debouncedPriceListReq(e.target.value);
          }}
          onClick={() => setIsOpen(true)}
        />
        <button
          type="button"
          className="price-list-dropdown__toggle-button"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className={`price-list-dropdown__toggle-icon ${
              isOpen ? 'price-list-dropdown__toggle-icon--open' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="price-list-dropdown__options-container">
          {priceListResonse.isLoading ? (
            <div className="price-list-dropdown__no-options">Loading...</div>
          ) : filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <div
                key={option.id}
                className={`price-list-dropdown__option ${
                  selectedOption?.id === option.id
                    ? 'price-list-dropdown__option--selected'
                    : ''
                }`}
                onClick={() => handleSelect(option)}
              >
                <div className="price-list-dropdown__icon">
                  <img
                    src={SHARED_SVGS.PriceList}
                    width="24"
                    height="24"
                    alt="price-list-icon"
                  />
                </div>
                <div className="price-list-dropdown__content">
                  <div className="price-list-dropdown__title primary-font-semibold">
                    {option.title}
                  </div>
                  <div className="price-list-dropdown__details">
                    <span className="price-list-dropdown__subtitle">
                      {option.subtitle}
                    </span>
                    <span className="price-list-dropdown__dot">•</span>
                    <span className="price-list-dropdown__date">
                      {moment(option.date).format('DD/MM/YYYY')}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="price-list-dropdown__no-options">
              No price lists found
            </div>
          )}
        </div>
      )}
    </div>
  );
};
