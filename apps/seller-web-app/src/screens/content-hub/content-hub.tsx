import React from 'react';
import { useContentHub } from './components/use-content-hub';

export const ContentHub: React.FC = () => {
  const { dummyArrayList } = useContentHub();
  return (
    <div className="content-hub">
      <div className="content-hub-container">
        <span className="content-hub-header primary-font-semibold">
          All your Content at one place
        </span>
        <div>
          <span>Customers Uploads</span>
        </div>
      </div>
    </div>
  );
};
