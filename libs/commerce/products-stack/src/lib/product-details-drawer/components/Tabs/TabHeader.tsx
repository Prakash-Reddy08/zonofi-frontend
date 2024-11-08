import React from 'react';

interface TabHeaderProps {
  activeTab: string;
  onTabChange: (tab: 'details' | 'images' | 'cfas') => void;
}

const TabHeader: React.FC<TabHeaderProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="tabs-header">
      <button
        className={activeTab === 'details' ? 'active' : ''}
        onClick={() => onTabChange('details')}
      >
        Details
      </button>
      <button
        className={activeTab === 'images' ? 'active' : ''}
        onClick={() => onTabChange('images')}
      >
        Images
      </button>
      <button
        className={activeTab === 'cfas' ? 'active' : ''}
        onClick={() => onTabChange('cfas')}
      >
        CFAs
      </button>
    </div>
  );
};

export default TabHeader;