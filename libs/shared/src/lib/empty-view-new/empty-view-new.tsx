import React from 'react';
import './empty-view-new.scss';

interface EmptyViewNewProps {
  imageUrl: string;
  heading?: string;
  text: string;
  textContainerStyles?: React.CSSProperties;
  button?: JSX.Element;
  height?: string;
}
export const EmptyViewNew: React.FC<EmptyViewNewProps> = ({
  imageUrl,
  heading = '',
  text,
  textContainerStyles,
  button = null,
  height = '100%',
}) => {
  return (
    <div
      className="empty-view-new"
      style={{
        height: height,
      }}
    >
      <img src={imageUrl} alt="" className="empty-view-new-image" />
      <div
        className="empty-view-new-text"
        style={{
          ...textContainerStyles,
        }}
      >
        {heading && (
          <span className="empty-view-new-text-heading primary-font-semibold">
            {heading}
          </span>
        )}
        <span className="empty-view-new-text-subheading primary-font-regular">
          {text}
        </span>
      </div>
      {button && button}
    </div>
  );
};
