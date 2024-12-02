import React, { ReactNode } from 'react';
import './create-campaign-templates-carousel.scss';
interface CardProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const CreateCampaignTemplatesCarouselCard: React.FC<CardProps> = ({
  children,
  className,
  style,
}) => {
  return (
    <div
      className={`carousel-container-wrapper-template-body-card ${
        className || ''
      }`}
      style={style}
    >
      {children}
    </div>
  );
};

export default CreateCampaignTemplatesCarouselCard;
