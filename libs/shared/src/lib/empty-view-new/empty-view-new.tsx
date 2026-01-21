import React from 'react';
import './empty-view-new.scss';

interface EmptyViewNewProps {
  imageUrl: string;
  heading?: string;
  text: string;
  textContainerStyles?: React.CSSProperties;
  button?: JSX.Element;
  headerStyles?: React.CSSProperties;
  contentStyles?: React.CSSProperties;
}
export const EmptyViewNew: React.FC<EmptyViewNewProps> = ({
  imageUrl,
  heading = '',
  text,
  textContainerStyles,
  button = null,
  headerStyles,
  contentStyles,
}) => {
  return (
    <div className="empty-view-new">
      <img src={imageUrl} alt="" className="empty-view-new-image" />
      <div
        className="empty-view-new-text"
        style={{
          ...textContainerStyles,
        }}
      >
        {heading && (
          <span
            style={headerStyles}
            className="empty-view-new-text-heading primary-font-semibold"
          >
            {heading}
          </span>
        )}
        <span
          style={contentStyles}
          className="empty-view-new-text-subheading primary-font-regular"
        >
          {text}
        </span>
      </div>
      {button && button}
    </div>
  );
};
