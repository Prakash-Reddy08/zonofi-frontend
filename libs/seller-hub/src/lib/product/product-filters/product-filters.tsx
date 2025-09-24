import { CategoryTreeItem } from '@zonofi/zono-money-store';
import React, { useCallback, useMemo, useState, useEffect } from 'react';
import { ChipFilters } from '../../components';
import { ChipFilterSection } from '../../types';
import { NestedCategories } from '../nested-categories/nested-categories';
import './product-filters.scss';
import { ReactComponent as BackIcon } from '@zonofi/svg-icons/arrow_left.svg';

interface ProductFiltersProps {
  segments: ChipFilterSection[];
  categories: CategoryTreeItem;
  updateSelectedCategories: (val: CategoryTreeItem[]) => void;
}

type ProductFilterType = '' | 'segments' | 'categories';

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  segments,
  categories,
  updateSelectedCategories,
}) => {
  const [selectedFilterType, setSelectedFilterType] =
    useState<ProductFilterType>('');
  const [showBack, setShowBack] = useState(false);

  const initialProductFilters: ChipFilterSection[] = useMemo(
    () => [
      {
        items: [{ id: '', selected: selectedFilterType === '', value: 'All' }],
        onItemPress: ({ id }) => {
          setSelectedFilterType(id as ProductFilterType);
        },
      },
      {
        items: [
          {
            id: 'segments',
            selected: selectedFilterType === 'segments',
            value: 'Segments',
          },
          {
            id: 'categories',
            selected: selectedFilterType === 'categories',
            value: 'Categories',
          },
        ],
        onItemPress: ({ id }) => {
          setSelectedFilterType(id as ProductFilterType);
          setShowBack(true);
        },
      },
    ],
    [selectedFilterType]
  );

  const segmentSections: ChipFilterSection[] = useMemo(
    () => [
      {
        items: [
          {
            id: 'segments',
            selected: selectedFilterType === 'segments',
            value: 'Segments',
          },
        ],
        onItemPress: () => {},
      },
      ...(segments || []),
    ],
    [segments, selectedFilterType]
  );

  const categoriesSection: (ChipFilterSection | JSX.Element)[] = useMemo(
    () => [
      {
        items: [
          {
            id: 'categories',
            selected: selectedFilterType === 'categories',
            value: 'Categories',
          },
        ],
        onItemPress: () => {},
      },
      <NestedCategories
        categories={categories}
        updateSelectedCategories={updateSelectedCategories}
      />,
    ],
    [categories, selectedFilterType, updateSelectedCategories]
  );

  useEffect(() => {
    if (selectedFilterType === '') {
      if (segments.length > 0 && categories === undefined) {
        setSelectedFilterType('segments');
      } else if (segments.length === 0 && categories !== undefined) {
        setSelectedFilterType('categories');
      }
    }
  }, [categories, segments.length]);

  const filterData: (ChipFilterSection | JSX.Element)[] = useMemo(() => {
    return selectedFilterType === 'segments'
      ? segmentSections
      : selectedFilterType === 'categories'
      ? categoriesSection
      : initialProductFilters;
  }, [
    categoriesSection,
    initialProductFilters,
    segmentSections,
    selectedFilterType,
  ]);

  const renderBackBtn = useCallback(() => {
    return showBack ? (
      <div
        onClick={() => {
          setSelectedFilterType('');
          setShowBack(false);
        }}
      >
        <BackIcon color="#262626" />
      </div>
    ) : null;
  }, [showBack]);

  if (segments.length === 0 && categories === undefined) return null;

  return <ChipFilters sections={filterData} startElement={renderBackBtn()} />;
};
