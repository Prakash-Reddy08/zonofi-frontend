import React, { useState, useEffect, useRef } from 'react';
import { ZoInputText, ZoButton } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import './ProductForm.scss';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllFacetsQuery,
} from '@zonofi/seller-rtk-store';

interface Facet {
  name: string;
  value: string;
}

interface FacetCreatorProps {
  facetNames?: string[];
  facetValues?: string[];
  facets: Facet[];
  onFacetsChange: (facets: Facet[]) => void;
}

export const FacetCreator: React.FC<FacetCreatorProps> = ({
  facetNames = [],
  facetValues = [],
  facets = [],
  onFacetsChange,
}) => {
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const workspaceId = useAppSelector(getWorkspaceId);

  const [focusedField, setFocusedField] = useState<{
    index: number;
    type: 'name' | 'value' | null;
  }>({ index: -1, type: null });

  const [getAllFacetsAPI, getAllFacetsAPIResponse] = useLazyGetAllFacetsQuery();

  const onAddNewFacet = () => {
    onFacetsChange([...facets, { name: '', value: '' }]);
  };

  const getFilteredOptions = (type: 'name' | 'value', currentValue: string) => {
    const options = type === 'name' ? facetNames : facetValues;
    if (!currentValue.trim()) return options;

    return options.filter((opt) =>
      opt.toLowerCase().includes(currentValue.toLowerCase())
    );
  };

  const handleChange = (
    index: number,
    key: 'name' | 'value',
    value: string
  ) => {
    const updatedFacets = [...facets];
    updatedFacets[index] = { ...updatedFacets[index], [key]: value };

    console.log('updatedFacets: ', updatedFacets);

    // if (
    //   index === facets.length - 1 &&
    //   updatedFacets[index].name.trim() &&
    //   updatedFacets[index].value.trim()
    // ) {
    //   updatedFacets.push({ name: '', value: '' });
    // }

    // setFacets(updatedFacets);
    onFacetsChange(updatedFacets);
  };

  const handleSelect = (
    index: number,
    key: 'name' | 'value',
    option: string
  ) => {
    handleChange(index, key, option);
    setFocusedField({ index: -1, type: null });
  };

  const handleDelete = (index: number) => {
    if (facets.length <= 1) return;

    const updated = facets.filter((_, i) => i !== index);

    if (
      updated.length === 0 ||
      updated[updated.length - 1].name.trim() ||
      updated[updated.length - 1].value.trim()
    ) {
      updated.push({ name: '', value: '' });
    }

    onFacetsChange(updated.filter((f) => f.name.trim() && f.value.trim()));
  };

  const handleClearAll = () => {
    setFocusedField({ index: -1, type: null });
    onFacetsChange([]);
  };

  const handleFocus = (index: number, type: 'name' | 'value') => {
    setFocusedField({ index, type });
  };

  const handleBlur = () => {};

  const optionExists = (type: 'name' | 'value', value: string) => {
    const options = type === 'name' ? facetNames : facetValues;
    return options.some((opt) => opt.toLowerCase() === value.toLowerCase());
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      const isInsideDropdown = Object.values(dropdownRefs.current).some((ref) =>
        ref?.contains(target)
      );

      const isInputClick = target.closest('input') !== null;

      if (!isInsideDropdown && !isInputClick) {
        setFocusedField({ index: -1, type: null });
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    getAllFacetsAPI({
      workspaceId: workspaceId,
    });
  }, []);

  return (
    <div className="facet-section-add-container">
      <div className="facet-section-top">
        <div className="facet-section-top-left">
          <div className="facet-section-top-left-heading primary-font-semibold">
            Facets
          </div>
          <div className="facet-section-top-left-subheading primary-font-regular">
            Manage facets like color or size.
          </div>
        </div>
        <div className="facet-section-right">
          <ZoButton
            variant="secondaryDanger"
            label="Remove"
            startIcon={<img src={SVGS.DeleteNewIcon} alt="delete" />}
            style={{ border: 'none', width: 'auto' }}
            onClick={handleClearAll}
          />
        </div>
      </div>

      {facets.map((facet, index) => {
        const isLastEmptyFacet =
          index === facets.length - 1 &&
          !facet.name.trim() &&
          !facet.value.trim();
        const canDelete = facets.length > 1 && !isLastEmptyFacet;

        return (
          <div key={index} className="facet-section-add-dropdowns">
            <div
              style={{ position: 'relative' }}
              ref={(el) => (dropdownRefs.current[`name-${index}`] = el)}
            >
              <ZoInputText
                placeholder="Enter Name"
                value={facet.name}
                inputFieldProps={{
                  onChange: (e) => handleChange(index, 'name', e.target.value),
                }}
                onBlur={handleBlur}
                onFocus={() => handleFocus(index, 'name')}
                label=""
                name={`facet-name-${index}`}
                endAdornment={
                  <img
                    src={
                      focusedField.index === index &&
                      focusedField.type === 'name'
                        ? SHARED_SVGS.SelectArrowUp
                        : SHARED_SVGS.SelectArrowDown
                    }
                    className="facets-dropdown-arrow"
                    alt="dropdown-arrow"
                  />
                }
                containerStyles={{
                  backgroundColor: '#fff',
                }}
              />
              {focusedField.index === index && focusedField.type === 'name' && (
                <div className="facets-dropdown-options">
                  {getFilteredOptions('name', facet.name).map((opt) => (
                    <div
                      key={opt}
                      className="facets-dropdown-item primary-font-regular"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSelect(index, 'name', opt);
                      }}
                    >
                      {opt}
                    </div>
                  ))}
                  {!optionExists('name', facet.name) && facet.name.trim() && (
                    <div
                      className="facets-dropdown-item create-option primary-font-regular"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSelect(index, 'name', facet.name);
                      }}
                    >
                      + Create{' '}
                      <span className="primary-font-semibold">
                        "{facet.name}"
                      </span>{' '}
                      as facet name
                    </div>
                  )}
                </div>
              )}
            </div>

            <div
              style={{ position: 'relative' }}
              ref={(el) => (dropdownRefs.current[`value-${index}`] = el)}
            >
              <ZoInputText
                placeholder="Enter Value"
                value={facet.value}
                inputFieldProps={{
                  onChange: (e) => handleChange(index, 'value', e.target.value),
                }}
                onBlur={handleBlur}
                onFocus={() => handleFocus(index, 'value')}
                label=""
                name={`facet-value-${index}`}
                endAdornment={
                  <img
                    src={
                      focusedField.index === index &&
                      focusedField.type === 'value'
                        ? SHARED_SVGS.SelectArrowUp
                        : SHARED_SVGS.SelectArrowDown
                    }
                    className="facets-dropdown-arrow"
                    alt="dropdown-arrow"
                  />
                }
                containerStyles={{
                  backgroundColor: '#fff',
                }}
              />
              {focusedField.index === index &&
                focusedField.type === 'value' && (
                  <div className="facets-dropdown-options">
                    {getFilteredOptions('value', facet.value).map((opt) => (
                      <div
                        key={opt}
                        className="facets-dropdown-item primary-font-regular"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          handleSelect(index, 'value', opt);
                        }}
                      >
                        {opt}
                      </div>
                    ))}
                    {!optionExists('value', facet.value) &&
                      facet.value.trim() && (
                        <div
                          className="facets-dropdown-item create-option primary-font-regular"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            handleSelect(index, 'value', facet.value);
                          }}
                        >
                          + Create{' '}
                          <span className="primary-font-semibold">
                            "{facet.value}"
                          </span>{' '}
                          as facet value
                        </div>
                      )}
                  </div>
                )}
            </div>

            {canDelete && (
              <img
                src={SVGS.DeleteNewIcon}
                style={{ cursor: 'pointer' }}
                onClick={() => handleDelete(index)}
                alt="delete"
              />
            )}
          </div>
        );
      })}
      <span
        className="facet-section-add-new primary-font-semibold seller-font-size-small"
        onClick={onAddNewFacet}
      >
        + Add Facet
      </span>
    </div>
  );
};
