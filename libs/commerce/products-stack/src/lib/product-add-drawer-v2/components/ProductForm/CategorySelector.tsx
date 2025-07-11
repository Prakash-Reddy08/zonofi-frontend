import React, { useState, useRef, useEffect, useMemo, useContext } from 'react';
import { ChevronDown } from 'lucide-react';
import { SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';

interface CategoryOption {
  id: number;
  name: string;
  parentId: number;
  chidrens: boolean;
}

interface CategoryNode extends CategoryOption {
  children: CategoryNode[];
}

interface CategorySelectorProps {
  selectedCategories: string[];
  onChange: (categories: string[]) => void;
  availableCategories: CategoryOption[];
  isLoading: boolean;
}

// Helper function to build a tree from the flat category list.
const buildCategoryTree = (categories: CategoryOption[]): CategoryNode[] => {
  const nodes: Record<number, CategoryNode> = {};
  // Initialize nodes with an empty children array.
  categories.forEach((cat) => {
    nodes[cat.id] = { ...cat, children: [] };
  });
  const tree: CategoryNode[] = [];
  categories.forEach((cat) => {
    // If a parent exists in our nodes, push this node as a child.
    if (nodes[cat.parentId]) {
      nodes[cat.parentId].children.push(nodes[cat.id]);
    } else {
      // Otherwise, this node is a root node.
      tree.push(nodes[cat.id]);
    }
  });
  return tree;
};
const TagItem: React.FC<{ mainText: string; onDelete: () => void }> = ({
  mainText,
  onDelete,
}) => {
  const backGrounds = colors.productTagColors;
  const bgColor = backGrounds[mainText.length % backGrounds.length];
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className="tag-item"
      style={{
        backgroundColor: bgColor.background,
        padding: '2px 4px',
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <span
        style={{
          color: bgColor?.color ?? colors.white.color,
          fontSize: 12,
          ...theme.fontConfig.regular,
        }}
      >
        {mainText}
      </span>
      <img
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        src={SHARED_SVGS.CloseIconSmall}
        alt=""
        style={{
          marginLeft: '2px',
        }}
      />
    </div>
  );
};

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

  const handleRemoveCategory = (categoryId: string) => {
    onChange(selectedCategories.filter((c) => c !== categoryId));
  };

  const getCategoryName = (categoryId: string) => {
    return (
      availableCategories.find((cat) => cat.id.toString() === categoryId)
        ?.name || categoryId
    );
  };

  // Build the tree structure from the availableCategories.
  const categoryTree = useMemo(
    () => buildCategoryTree(availableCategories),
    [availableCategories]
  );

  // Recursive function to render a category node (and its children).
  const renderCategoryNode = (node: CategoryNode, level: number = 0) => {
    return (
      <div
        key={node.id}
        className="category-dropdown-item"
        style={{ paddingLeft: `${level * 20}px` }}
      >
        <button
          type="button"
          className={`category-option primary-font-regular ${
            selectedCategories.includes(node.id.toString()) ? 'selected' : ''
          }`}
          style={{
            cursor: !availableCategories?.find((x) => x?.id === node?.id)
              ?.chidrens
              ? 'pointer'
              : 'default',
          }}
          onClick={() => {
            if (
              !availableCategories?.find((x) => x?.id === node?.id)?.chidrens
            ) {
              handleCategoryClick(node.id.toString());
            }
          }}
        >
          {!availableCategories?.find((x) => x?.id === node?.id)?.chidrens ? (
            <img
              alt="checkbox"
              src={
                selectedCategories.includes(node.id.toString())
                  ? SHARED_SVGS.CheckBoxZonoBlue
                  : SHARED_SVGS.CheckBoxDefault
              }
              onClick={(e) => {
                e.stopPropagation();
                handleCategoryClick(node.id.toString());
              }}
              style={{ cursor: 'pointer', marginRight: '8px' }}
            />
          ) : null}
          {node.name}
        </button>
        {node.children.length > 0 && (
          <div>
            {node.children.map((child) => renderCategoryNode(child, level + 1))}
          </div>
        )}
      </div>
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
      <span>Choose a Category</span>
      <div
        className={`category-select ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="selected-categories">
          {selectedCategories.length > 0 ? (
            <div className="category-tags">
              {selectedCategories.map((categoryId) => (
                // <span key={categoryId} className="category-tag">
                //   {getCategoryName(categoryId)}
                //   <button
                //     type="button"
                //     onClick={(e) => handleRemoveCategory(categoryId, e)}
                //     className="remove-category"
                //   >
                //     <X size={14} />
                //   </button>
                // </span>
                // getTagItem(
                //   getCategoryName(categoryId),
                //   17,
                //   false,
                //   true,
                //   () => handleRemoveCategory(categoryId),
                //   SHARED_SVGS.CloseIconSmall
                // )
                <TagItem
                  mainText={_.startCase(
                    _.toLower(getCategoryName(categoryId) || '')
                  )}
                  onDelete={() => handleRemoveCategory(categoryId)}
                />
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
          {categoryTree.map((node) => renderCategoryNode(node))}
        </div>
      )}
    </div>
  );
};
