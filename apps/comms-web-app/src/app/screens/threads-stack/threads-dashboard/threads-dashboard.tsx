import React, { useState } from 'react';
import './threads-dashboard.scss';
import { ThreadsDashboardHeader } from '@zonofi/comms-threads-stack';

export const ThreadsDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div className="threads-dashboard primary-font-regular">
      <ThreadsDashboardHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="divider" />
      
    </div>
  );
};
