import React from 'react';
import { ThreadsTab } from './threads-tab';

export const ThreadsSidePanelList: React.FC = () => {
  const [selectedTab, setSelectedTab] = React.useState(0);
  const tabs = [
    { name: 'Gourav Manne' },
    { name: 'Lohith Kotichintala' },
    { name: 'Ajeet Doni' },
  ];

  const onTabClickHandler = (index: number) => {
    setSelectedTab(index);
  };

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        overflowY: 'auto',
      }}
    >
      {tabs.map((tab, index) => (
        <ThreadsTab
          name={tab.name}
          tabIndex={index}
          selectedTab={selectedTab}
          onTabClickHandler={onTabClickHandler}
        />
      ))}
    </div>
  );
};
