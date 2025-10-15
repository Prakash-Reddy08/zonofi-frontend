import React from 'react';
import './end-list-view.scss';

interface EndListViewProps {
  message?: string;
}

export const EndListView: React.FC<EndListViewProps> = ({
  message = 'You have reached to the end of the page',
}) => {
  return <div className="end-reached-text font-medium">{message}</div>;
};
