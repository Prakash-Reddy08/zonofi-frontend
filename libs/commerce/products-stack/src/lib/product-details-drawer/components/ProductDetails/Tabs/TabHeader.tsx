import React from 'react';
import './TabHeader.scss';

interface TabHeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TabHeader: React.FC<TabHeaderProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="tab-headers">
      <button
        className={`tab-button ${
          activeTab === 'details'
            ? 'active primary-font-semibold'
            : 'primary-font-regular'
        }`}
        onClick={() => onTabChange('details')}
      >
        Details
      </button>
      <button
        className={`tab-button ${
          activeTab === 'images'
            ? 'active primary-font-semibold'
            : 'primary-font-regular'
        }`}
        onClick={() => onTabChange('images')}
      >
        Images
      </button>
      <button
        className={`tab-button ${
          activeTab === 'cfas'
            ? 'active primary-font-semibold'
            : 'primary-font-regular'
        }`}
        onClick={() => onTabChange('cfas')}
      >
        CFAs
      </button>
    </div>
  );
};

export default TabHeader;
