import React, { useCallback, useEffect } from 'react';
import { useState } from 'react';
import './nested-categories.scss';
import { CategoryTreeItem } from '@zonofi/zono-money-store';
import { SVGS } from '@zonofi/zono-money-design-system';
import { useSearchParams } from 'react-router-dom';

interface NestedCategoriesProps {
  categories: CategoryTreeItem;
  initialState: CategoryTreeItem[];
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
      className={`category-button ${
        selectedCategories.some(
          (c) => c?.categoryCode === category?.categoryCode
        )
          ? 'selected'
          : ''
      }`}
      onClick={() => handleCategoryClick(category)}
    >
      {category?.name}
      {category?.children && category?.children?.length > 0 && (
        <img src={SVGS.RightArrow} alt="" width={4} />
      )}
    </button>
  ));
};
export const NestedCategories: React.FC<NestedCategoriesProps> = ({
  categories,
  initialState,
  updateSelectedCategories,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategories, setSelectedCategories] =
    useState<CategoryTreeItem[]>(initialState);
  const [activeParent, setActiveParent] = useState<CategoryTreeItem | null>(
    null
  );

  const upsertParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set(key, value);
    setSearchParams(params);
  };

  const deleteParam = (key: string) => {
    const params = new URLSearchParams(searchParams);
    params.delete(key);
    setSearchParams(params);
  };

  const handleCategoryClick = useCallback(
    (category: CategoryTreeItem) => {
      if (category?.children && category?.children?.length > 0) {
        setSelectedCategories([]);
        setActiveParent(category);
        updateSelectedCategories([category]);
      } else {
        setSelectedCategories((prev) => {
          const newCategories = prev?.some((c) => c?.id === category?.id)
            ? prev?.filter((c) => c?.id !== category?.id)
            : // : [...prev, category];
              [category];
          if (newCategories?.length !== 0) {
            upsertParam('categoryId', category?.categoryCode);
          }
          if (newCategories?.length === 0) {
            if (activeParent) {
              updateSelectedCategories([activeParent]);
            } else {
              updateSelectedCategories([]);
              deleteParam('categoryId');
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
    for (const child of category?.children || []) {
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
        deleteParam('categoryId');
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
              className={`category-button primary-font-regular ${
                selectedCategories?.length === 0 ? 'selected' : ''
              }`}
              onClick={() => {
                setSelectedCategories([]);
                updateSelectedCategories([]);
                deleteParam('categoryId');
              }}
            >
              All
            </button>
            <RenderCategories
              categories={categories?.children || []}
              handleCategoryClick={handleCategoryClick}
              selectedCategories={selectedCategories}
            />
          </>
        ) : (
          <div className="active-category">
            <button
              className="parent-category primary-font-regular"
              onClick={() => {
                onClickBack();
              }}
            >
              <img src={SVGS.LeftArrowWhite} alt="" width={4} />{' '}
              {activeParent?.name}
            </button>
            <div className="child-categories">
              <button
                className={`category-button primary-font-regular ${
                  selectedCategories.length === 0 ? 'selected' : ''
                }`}
                onClick={() => {
                  setSelectedCategories([]);
                  deleteParam('categoryId');
                  updateSelectedCategories([activeParent]);
                }}
              >
                All
              </button>
              <RenderCategories
                categories={activeParent?.children || []}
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
