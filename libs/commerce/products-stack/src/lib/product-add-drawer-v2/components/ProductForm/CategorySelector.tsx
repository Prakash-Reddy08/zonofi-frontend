import React, { useState, useRef, useEffect } from 'react';
import { X, ChevronDown } from 'lucide-react';

interface CategorySelectorProps {
  selectedCategories: string[];
  onChange: (categories: string[]) => void;
}

const AVAILABLE_CATEGORIES = ['Masala', 'Chaat', 'Spices', 'Condiments'];

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategories,
  onChange
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCategoryClick = (category: string) => {
    if (selectedCategories.includes(category)) {
      onChange(selectedCategories.filter(c => c !== category));
    } else {
      onChange([...selectedCategories, category]);
    }
  };

  const handleRemoveCategory = (category: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(selectedCategories.filter(c => c !== category));
  };

  return (
    <div className="form-field category-selector" ref={dropdownRef}>
      <label>Choose a Category</label>
      <div 
        className={`category-select ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="selected-categories">
          {selectedCategories.length > 0 ? (
            <div className="category-tags">
              {selectedCategories.map(category => (
                <span key={category} className="category-tag">
                  {category}
                  <button
                    type="button"
                    onClick={(e) => handleRemoveCategory(category, e)}
                    className="remove-category"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          ) : (
            <span className="placeholder">Select categories</span>
          )}
        </div>
        <ChevronDown size={18} className={`dropdown-icon ${isOpen ? 'open' : ''}`} />
      </div>
      {isOpen && (
        <div className="category-dropdown">
          {AVAILABLE_CATEGORIES.map(category => (
            <button
              key={category}
              type="button"
              className={`category-option ${selectedCategories.includes(category) ? 'selected' : ''}`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};