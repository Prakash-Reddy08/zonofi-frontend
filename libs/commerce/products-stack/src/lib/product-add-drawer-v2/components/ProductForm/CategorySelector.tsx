import React, { useState, useRef, useEffect } from 'react';
import { X, ChevronDown } from 'lucide-react';

interface CategoryOption {
  id: number;
  name: string;
}

interface CategorySelectorProps {
  selectedCategories: string[];
  onChange: (categories: string[]) => void;
  availableCategories: CategoryOption[];
  isLoading: boolean;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategories,
  onChange,
  availableCategories,
  isLoading,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCategoryClick = (categoryId: string) => {
    if (selectedCategories.includes(categoryId)) {
      onChange(selectedCategories.filter((c) => c !== categoryId));
    } else {
      onChange([...selectedCategories, categoryId]);
    }
  };

  const handleRemoveCategory = (categoryId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(selectedCategories.filter((c) => c !== categoryId));
  };

  const getCategoryName = (categoryId: string) => {
    return (
      availableCategories.find((cat) => cat.id.toString() === categoryId)
        ?.name || categoryId
    );
  };

  if (isLoading) {
    return (
      <div className="form-field category-selector">
        <label>Choose a Category</label>
        <div className="category-select">
          <span className="placeholder">Loading categories...</span>
        </div>
      </div>
    );
  }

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
              {selectedCategories.map((categoryId) => (
                <span key={categoryId} className="category-tag">
                  {getCategoryName(categoryId)}
                  <button
                    type="button"
                    onClick={(e) => handleRemoveCategory(categoryId, e)}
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
        <ChevronDown
          size={18}
          className={`dropdown-icon ${isOpen ? 'open' : ''}`}
        />
      </div>
      {isOpen && (
        <div className="category-dropdown">
          {availableCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`category-option ${
                selectedCategories.includes(category.id.toString())
                  ? 'selected'
                  : ''
              }`}
              onClick={() => handleCategoryClick(category.id.toString())}
            >
              {category.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};