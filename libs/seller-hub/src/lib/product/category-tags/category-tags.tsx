import React, { useState } from 'react';
import './category-tags.scss';
import { hash } from '@zonofi/common/functions/hash';
import { View } from '../../common';
import { TagChip } from '../../components';
import { ProductVariantCategory } from '@zonofi/zono-money-store';

interface CategoryTagsProps {
  categories: ProductVariantCategory[];
}

export const CategoryTags: React.FC<CategoryTagsProps> = ({ categories }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const remaining = categories.length - 2;
  const visibleCategories = categories.slice(
    0,
    isExpanded ? categories.length : 2
  );

  const toggleExpand = () => setIsExpanded((prev) => !prev);

  return (
    <View onPress={toggleExpand} className="product-category-view">
      {visibleCategories.map((category) => {
        const colorIndex = hash(category.categoryName, 5);

        return (
          <TagChip
            key={category.categoryId}
            tagName={category.categoryName}
            needTagIcon={false}
            variant={colorIndex + 1}
          />
        );
      })}

      {!isExpanded && remaining > 0 && (
        <TagChip
          key="remaining_count"
          tagName={`+${remaining}`}
          needTagIcon={false}
          variant={'gray'}
        />
      )}
    </View>
  );
};
