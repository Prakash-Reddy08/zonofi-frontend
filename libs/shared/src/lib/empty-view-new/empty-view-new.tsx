import React from 'react';
import './empty-view-new.scss';

interface EmptyViewNewProps {
  imageUrl: string;
  heading?: string;
  text: string;
  button?: JSX.Element;
}
export const EmptyViewNew: React.FC<EmptyViewNewProps> = ({
  imageUrl,
  heading = '',
  text,
  button = null,
}) => {
  return (
    <div className="empty-view-new">
      <img src={imageUrl} alt="" className="empty-view-new-image" />
      <span className="empty-view-new-heading primary-font-semibold">
        {heading}
      </span>
      <span className="empty-view-new-text primary-font-regular">{text}</span>
      {button && button}
    </div>
  );
};
