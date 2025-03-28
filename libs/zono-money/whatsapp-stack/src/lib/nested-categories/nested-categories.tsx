import React, { useEffect } from 'react';
import { useState } from 'react';
import './nested-categories.scss';
import { CategoryTreeItem } from '@zonofi/zono-money-store';
import { SVGS } from '@zonofi/zono-money-design-system';

interface NestedCategoriesProps {
  categories: CategoryTreeItem;
  updateSelectedCategories: (val: CategoryTreeItem[]) => void;
}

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

  const handleCategoryClick = (category: CategoryTreeItem) => {
    if (category.children.length > 0) {
      setActiveParent(activeParent?.id === category.id ? null : category);
    } else {
      setSelectedCategories((prev) =>
        prev?.some((c) => c?.id === category?.id)
          ? prev?.filter((c) => c?.id !== category?.id)
          : [...prev, category]
      );
    }
  };

  const renderCategories = (categories: CategoryTreeItem[]) => {
    return categories?.map((category) => (
      <button
        key={category.id}
        className={`category-button ${
          selectedCategories.some((c) => c?.id === category?.id)
            ? 'selected'
            : ''
        }`}
        onClick={() => handleCategoryClick(category)}
      >
        {category?.name}
        {category?.children?.length > 0 && <img src={SVGS.RightArrow} alt="" />}
      </button>
    ));
  };

  useEffect(() => {
    updateSelectedCategories(selectedCategories);
  }, [selectedCategories]);
  return (
    <>
      {selectedCategories.length > 0 && (
        <div className="selected-categories">
          {selectedCategories.map((category) => (
            <button
              key={category.id}
              className="selected-category"
              onClick={() =>
                setSelectedCategories(
                  selectedCategories.filter((c) => c.id !== category.id)
                )
              }
            >
              {category.name} ✖
            </button>
          ))}
        </div>
      )}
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
              {renderCategories(categories?.children)}
            </>
          ) : (
            <div className="active-category">
              <button
                className="parent-category primary-font-regular"
                onClick={() => setActiveParent(null)}
              >
                <img src={SVGS.RightArrow} alt="" /> {activeParent?.name}
              </button>
              <div className="child-categories">
                {
                  <button
                    className={`category-button primary-font-regular ${
                      activeParent.children.every((c) =>
                        selectedCategories.some((sc) => sc?.id === c?.id)
                      )
                        ? 'selected'
                        : ''
                    }`}
                    onClick={() =>
                      setSelectedCategories((prev) => {
                        return [...prev, ...activeParent.children];
                      })
                    }
                  >
                    All
                  </button>
                }
                {renderCategories(activeParent?.children)}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
