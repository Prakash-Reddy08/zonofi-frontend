import React, { useState } from 'react';
import './search-or-add-segment.scss';
import { SearchSegment } from '../search-segments/search-segments';
import Icon from 'react-native-easy-icon';
import { AddSegment } from '../add-segment/add-segment';

interface SearchOrAddSegmentProps {
  searchText: string;
  onSearch: (value: string) => void;
  onAddRoute: (value: string) => void;
  isAdding: boolean;
  selectedTab: number;
}
export const SearchOrAddSegment: React.FC<SearchOrAddSegmentProps> = ({
  onSearch,
  onAddRoute,
  isAdding,
  searchText,
  selectedTab,
}) => {
  const [selectedAction, setSelectedAction] = useState<'search' | 'add'>(
    'search'
  );

  return (
    <div className="segment-actions">
      {selectedAction === 'search' ? (
        <SearchSegment
          onChange={onSearch}
          placeHolder={`Search ${
            selectedTab === 0 ? 'routes' : 'customer segment'
          }`}
          value={searchText}
        />
      ) : (
        <Icon
          size={20}
          name="search1"
          type="antdesign"
          onPress={() => setSelectedAction('search')}
          color="#32A7E8"
          style={{ paddingHorizontal: 8, paddingVertical: 8 }}
        />
      )}
      {selectedAction === 'add' ? (
        <AddSegment
          onCancel={() => setSelectedAction('search')}
          placeHolder={selectedTab === 0 ? 'Add route' : 'Add segment'}
          onSave={onAddRoute}
          isAdding={isAdding}
        />
      ) : (
        <Icon
          size={20}
          name="plus"
          type="antdesign"
          onPress={() => setSelectedAction('add')}
          color="#32A7E8"
          style={{ paddingHorizontal: 8, paddingVertical: 8 }}
        />
      )}
    </div>
  );
};
