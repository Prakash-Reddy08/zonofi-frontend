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
  priceListId: string;
}

interface selectedOptionProps {
  id: string;
  title: string;
}

interface PriceListDropdownProps {
  onChange: (selectedOption: PriceListOption) => void;
  placeholder?: string;
  className?: string;
  value?: selectedOptionProps | null;
  screen?: 'CUSTOMERS' | 'CFA';
  priceListDisable?: boolean;
}

export const PriceListDropdown: React.FC<PriceListDropdownProps> = ({
  onChange,
  placeholder = 'Select price list...',
  className = '',
  value = null,
  screen,
  priceListDisable = false,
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
  const [selectedOption, setSelectedOption] =
    useState<selectedOptionProps | null>(
      value || options.find((option) => option.selected) || null
    );

  useEffect(() => {
    if (value?.title) {
      setSearchTerm(value.title);
    } else {
      setSearchTerm('');
    }
  }, [value?.title]);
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
            criteria:
              screen === 'CUSTOMERS'
                ? ['customer-price', 'customer-segment']
                : screen === 'CFA'
                  ? ['cfa-price']
                  : [],
            status: 'Active',
          },
        });
      }, 500),
    [priceListReq, selectedPrincipal, screen]
  );

  // const filteredOptions = options.filter((option) =>
  //   option.title.toLowerCase().includes(searchTerm.toLowerCase())
  // );

  const filteredOptions = useMemo(() => {
    if (
      selectedOption &&
      searchTerm.toLowerCase() === selectedOption.title.toLowerCase()
    ) {
      return options;
    }
    return options.filter((option) =>
      option.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [options, searchTerm, selectedOption]);

  const handleSelect = (option: PriceListOption) => {
    setSelectedOption({
      title: option.title,
      id: option?.id,
    });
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
      console.log('priceList value response1', searchTerm);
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
          criteria:
            screen === 'CUSTOMERS'
              ? ['customer-price', 'customer-segment']
              : screen === 'CFA'
                ? ['cfa-price']
                : [],
          status: 'Active',
        },
      });
    }
  }, [isOpen, selectedPrincipal, priceListResonse, screen]);

  useEffect(() => {
    if (priceListResonse.isSuccess) {
      const response = priceListResonse?.data?.pricing || [];
      const formattedData: PriceListOption[] = response?.map((note) => ({
        id: note?.code,
        title: note?.name,
        subtitle: note?.criteria,
        date: note?.createdOn,
        priceListId: note?.priceListId,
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
          disabled={priceListDisable}
        />
        <button
          type="button"
          className="price-list-dropdown__toggle-button"
          onClick={() => setIsOpen(!isOpen)}
          disabled={priceListDisable}
        >
          <img
            className={`price-list-dropdown__toggle-icon ${
              isOpen ? 'price-list-dropdown__toggle-icon--open' : ''
            }`}
            src={SHARED_SVGS.SelectArrowUp}
            width={16}
            height={16}
            alt=""
          />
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
