import React, { useCallback, useEffect } from 'react';
import { useState } from 'react';
import './nested-categories.scss';
import { CategoryTreeItem } from '@zonofi/zono-money-store';
import { SVGS } from '@zonofi/zono-money-design-system';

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
  return categories?.map((category) => (
    <button
      key={category.id}
      className={`category-button ${
        selectedCategories.some((c) => c?.id === category?.id) ? 'selected' : ''
      }`}
      onClick={() => handleCategoryClick(category)}
    >
      {category?.name}
      {category?.children?.length > 0 && <img src={SVGS.RightArrow} alt="" />}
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

  const handleCategoryClick = useCallback((category: CategoryTreeItem) => {
    if (category.children.length > 0) {
      setActiveParent(category);
      setSelectedCategories(category.children);
    } else {
      setSelectedCategories((prev) =>
        prev?.some((c) => c?.id === category?.id)
          ? prev?.filter((c) => c?.id !== category?.id)
          : [...prev, category]
      );
    }
  }, []);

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

  useEffect(() => {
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
              onClick={() => setSelectedCategories([])}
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
              className="parent-category primary-font-regular"
              onClick={() => {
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
                    setSelectedCategories(parentCategory.children);
                  } else {
                    setSelectedCategories([]);
                    setActiveParent(null);
                  }
                } else {
                  setActiveParent(null);
                }
              }}
            >
              <img src={SVGS.RightArrow} alt="" /> {activeParent?.name}
            </button>
            <div className="child-categories">
              {activeParent?.children?.length > 1 && (
                <button
                  className={`category-button primary-font-regular ${
                    activeParent.children.every((c) =>
                      selectedCategories.some((sc) => sc?.id === c?.id)
                    )
                      ? 'selected'
                      : ''
                  }`}
                  onClick={() =>
                    setSelectedCategories([...activeParent.children])
                  }
                >
                  All
                </button>
              )}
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
