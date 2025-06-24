import React, { useState } from 'react';
import './search-or-add-segment.scss';
import { SearchSegment } from '../search-segments/search-segments';
import Icon from 'react-native-easy-icon';
import { AddSegment } from '../add-segment/add-segment';

interface SearchOrAddSegmentProps {
  searchText: string;
  onAddRoute: (value: string) => void;
  isAdding: boolean;
  selectedTab: number;
  addText: string;
  setSearchText: React.Dispatch<React.SetStateAction<string>>;
  setAddText: React.Dispatch<React.SetStateAction<string>>;
}
export const SearchOrAddSegment: React.FC<SearchOrAddSegmentProps> = ({
  onAddRoute,
  isAdding,
  searchText,
  addText,
  setSearchText,
  setAddText,
  selectedTab,
}) => {
  const [selectedRouteScreenAction, setSelectedRouteScreenAction] = useState<
    'search' | 'add'
  >('search');
  const [selectedSegmentScreenAction, setSelectedSegmentScreenAction] =
    useState<'search' | 'add'>('search');

  const selectedActionState =
    selectedTab === 0 ? selectedRouteScreenAction : selectedSegmentScreenAction;
  const setSelectedActionState =
    selectedTab === 0
      ? setSelectedRouteScreenAction
      : setSelectedSegmentScreenAction;

  return (
    <div className="segment-actions">
      {selectedActionState === 'search' ? (
        <SearchSegment
          onChange={(value) => {
            setSearchText(value);
          }}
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
          onPress={() => {
            setAddText('');
            setSelectedActionState('search');
          }}
          color="#32A7E8"
          style={{ paddingHorizontal: 8, paddingVertical: 8 }}
        />
      )}
      {/* {selectedActionState === 'add' ? (
        <AddSegment
          onCancel={() => {
            setAddText('');
            setSelectedActionState('search');
          }}
          placeHolder={selectedTab === 0 ? 'Add route' : 'Add segment'}
          onSave={onAddRoute}
          isAdding={isAdding}
          value={addText}
          setValue={setAddText}
        />
      ) : (
        <Icon
          size={20}
          name="plus"
          type="antdesign"
          onPress={() => {
            setSearchText('');
            setSelectedActionState('add');
          }}
          color="#32A7E8"
          style={{ paddingHorizontal: 8, paddingVertical: 8 }}
        />
      )} */}
    </div>
  );
};
