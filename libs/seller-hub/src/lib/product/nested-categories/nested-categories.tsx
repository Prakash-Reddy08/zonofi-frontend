import React, { useCallback, useEffect } from 'react';
import { useState } from 'react';
import './nested-categories.scss';
import { CategoryTreeItem } from '@zonofi/zono-money-store';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import CancelIcon from '@mui/icons-material/Cancel';

interface NestedCategoriesProps {
  categories: CategoryTreeItem;
  updateSelectedCategories: (val: CategoryTreeItem[]) => void;
}

interface RenderCategoriesProps {
  categories: CategoryTreeItem[];
  handleCategoryClick: (category: CategoryTreeItem) => void;
  selectedCategories: CategoryTreeItem[];
}

const RenderCategories: React.FC<RenderCategoriesProps> = ({
  categories,
  handleCategoryClick,
  selectedCategories,
}) => {
  return categories?.map((category, id) => (
    <button
      key={id}
      className={`category-button font-medium ${
        selectedCategories.some((c) => c?.id === category?.id) ? 'selected' : ''
      }`}
      onClick={() => handleCategoryClick(category)}
    >
      {category?.name}
      {category?.children?.length > 0 && (
        <KeyboardArrowRightIcon fontSize="small" />
      )}
    </button>
  ));
};
export const NestedCategories: React.FC<NestedCategoriesProps> = ({
  categories,
  updateSelectedCategories,
}) => {
  const [selectedCategories, setSelectedCategories] = useState<
    CategoryTreeItem[]
  >([]);
  const [activeParent, setActiveParent] = useState<CategoryTreeItem | null>(
    null
  );

  const handleCategoryClick = useCallback(
    (category: CategoryTreeItem) => {
      if (category.children.length > 0) {
        setSelectedCategories([]);
        setActiveParent(category);
        updateSelectedCategories([category]);
      } else {
        setSelectedCategories((prev) => {
          const newCategories = prev?.some((c) => c?.id === category?.id)
            ? prev?.filter((c) => c?.id !== category?.id)
            : [...prev, category];
          if (newCategories?.length === 0) {
            if (activeParent) {
              updateSelectedCategories([activeParent]);
            } else {
              updateSelectedCategories([]);
            }
          }
          return newCategories;
        });
      }
    },
    [activeParent]
  );

  const findParentCategory = (
    category: CategoryTreeItem,
    parentId: string
  ): CategoryTreeItem | null => {
    if (category.id === parentId) return category;
    for (const child of category.children) {
      const result = findParentCategory(child, parentId);
      if (result) return result;
    }
    return null;
  };
  const onClickBack = () => {
    if (activeParent?.parentId) {
      const parentCategory = findParentCategory(
        categories,
        activeParent.parentId
      );
      if (
        parentCategory &&
        parentCategory.categoryCode !== '__root_category__'
      ) {
        setActiveParent(parentCategory);
        setSelectedCategories([]);
        updateSelectedCategories([parentCategory]);
      } else {
        setSelectedCategories([]);
        updateSelectedCategories([]);
        setActiveParent(null);
      }
    } else {
      setActiveParent(null);
    }
  };
  useEffect(() => {
    if (selectedCategories.length === 0) {
      return;
    }
    updateSelectedCategories(selectedCategories);
  }, [selectedCategories]);

  return (
    <div className="category-container">
      <div className="category-list">
        {!activeParent ? (
          <>
            <button
              className={`category-button font-medium ${
                selectedCategories?.length === 0 ? 'selected' : ''
              }`}
              onClick={() => {
                setSelectedCategories([]);
                updateSelectedCategories([]);
              }}
            >
              All
            </button>
            <RenderCategories
              categories={categories.children}
              handleCategoryClick={handleCategoryClick}
              selectedCategories={selectedCategories}
            />
          </>
        ) : (
          <div className="active-category">
            <button
              className="parent-category font-medium"
              onClick={() => {
                onClickBack();
              }}
            >
              {activeParent?.name}
              <CancelIcon fontSize="small" sx={{ color: '#ffffff' }} />
            </button>
            <div className="child-categories">
              <button
                className={`category-button font-medium ${
                  selectedCategories.length === 0 ? 'selected' : ''
                }`}
                onClick={() => {
                  setSelectedCategories([]);
                  updateSelectedCategories([activeParent]);
                }}
              >
                All
              </button>
              <RenderCategories
                categories={activeParent?.children}
                handleCategoryClick={handleCategoryClick}
                selectedCategories={selectedCategories}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
