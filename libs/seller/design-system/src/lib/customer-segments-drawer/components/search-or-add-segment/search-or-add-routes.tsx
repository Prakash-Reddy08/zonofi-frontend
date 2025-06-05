import React, { useState, useEffect } from 'react';
import './search-or-add-segment.scss';
import Icon from 'react-native-easy-icon';
import { AddSegment } from '../add-segment/add-segment';
import { SearchRoutes } from '../search-segments/search-routes';
import { AddRoutes } from '../add-segment/add-routes';

interface SearchOrAddRoutesProps {
  searchText: string;
  onAddRoute: (value: string) => void;
  isAdding: boolean;
  selectedTab: number;
  addText: string;
  setSearchText: React.Dispatch<React.SetStateAction<string>>;
  setAddText: React.Dispatch<React.SetStateAction<string>>;
  setIsAddRouteUIOpen: (val: boolean) => void;
}
export const SearchOrAddRoutes: React.FC<SearchOrAddRoutesProps> = ({
  onAddRoute,
  isAdding,
  searchText,
  addText,
  setSearchText,
  setAddText,
  selectedTab,
  setIsAddRouteUIOpen,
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

  const [selectedAction, setSelectedAction] = useState<'search' | 'add'>('search');
  const [createType, setCreateType] = useState<'route' | 'folder' | null>(null);
  const [showOptionsPopup, setShowOptionsPopup] = useState(false);

  const handlePlusClick = () => {
    setShowOptionsPopup(true);
  };

  const handleCreateOption = (type: 'route' | 'folder') => {
    setShowOptionsPopup(false);
    setCreateType(type);
    setSelectedAction('add');
  };

  const handleCancel = () => {
    setAddText('');
    setCreateType(null);
    setSelectedAction('search');
  };

  const folderList = [
    { id: 'folder1', name: 'North Zone' },
    { id: 'folder2', name: 'South Zone' },
    { id: 'folder3', name: 'Marketing' },
  ];

  useEffect(() => {
    const shouldShowAddRouteUI = selectedAction === 'add' && createType === 'route';
    setIsAddRouteUIOpen(shouldShowAddRouteUI);
  }, [selectedAction, createType, setIsAddRouteUIOpen]);


  return (
    <div className="segment-actions routesSec">
      {/* {selectedAction === 'search' ? (
        <SearchRoutes
          onChange={setSearchText}
          placeHolder="Search"
          value={searchText}
        />
      ) : (
        <Icon
          size={20}
          name="search1"
          type="antdesign"
          onPress={handleCancel}
          color="#32A7E8"
          style={{ paddingHorizontal: 8, paddingVertical: 8 }}
        />
      )} */}
      {selectedAction === 'search' && (
        <SearchRoutes
          onChange={setSearchText}
          placeHolder="Search"
          value={searchText}
        />
      )}

      {selectedAction === 'add' && createType ? (
        <AddRoutes
          onCancel={handleCancel}
          placeHolder={createType === 'folder' ? 'Enter Folder Name' : 'Add Route'}
          onSave={onAddRoute}
          isAdding={isAdding}
          value={addText}
          setValue={setAddText}
          type={createType}
          folderList={createType === 'route' ? folderList : []}
        />
      ) : (
        <div style={{ position: 'relative' }}>
          <Icon
            size={20}
            name="plus"
            type="antdesign"
            onPress={handlePlusClick}
            color="#fff"
            style={{
              paddingHorizontal: 8,
              paddingVertical: 8,
              backgroundColor: '#32A7E8',
              borderRadius: 2,
            }}
          />

          {showOptionsPopup && (
            <div
              className="popup-options routes primary-font-regular"
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                backgroundColor: '#fff',
                border: '0px solid #ccc',
                borderRadius: '4px',
                // boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                zIndex: 10,
                width: '180px',
                padding: '8px',
                marginTop: '8px'
              }}
            >
              <div className='option-lebel'
                style={{ padding: '8px 12px', cursor: 'pointer' }}
                onClick={() => handleCreateOption('folder')}
              >
                Create New Folder
              </div>
              <div className='option-lebel'
                style={{ padding: '8px 12px', cursor: 'pointer' }}
                onClick={() => handleCreateOption('route')}
              >
                Create Route
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
