import React, { useContext, useState } from 'react';
import './create-campaign-templates-carousel.scss';
import { CreateCampaignTemplateCard } from './chat-drawer-create-campaign-from-template';
import { ThemeContext } from '@zonofi/shared';
import CreateCampaignTemplatesCarouselCard from './create-campaign-templates-carousel-card';

export const CreateCampaignTemplatesCarousel: React.FC<{
  templates: CreateCampaignTemplateCard[];
}> = ({ templates }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { theme } = useContext(ThemeContext);
  const handleNext = () => {
    if (currentIndex < templates.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };
  const selectedTemplate = templates[currentIndex];
  return (
    <div className="carousel-container">
      <div className="carousel-container-leftarrow">left</div>
      <div className="carousel-container-template">
        <div className="carousel-container-template-header">
          <span
            className="carousel-container-template-header-name"
            style={{ ...theme.fontConfig.semiBold }}
          >
            {selectedTemplate.name}
          </span>
          <span
            className="carousel-container-template-header-sidename"
            style={{ ...theme.fontConfig.light }}
          >
            Zotok Powered By Zono
          </span>
        </div>
        <div className="carousel-container-template-body">
          <CreateCampaignTemplatesCarouselCard>
            <div
              className="carousel-container-template-body-card-name"
              style={{ ...theme.fontConfig.semiBold }}
            >
              You
            </div>
            <div
              className="carousel-container-template-body-card-image"
              style={{ ...theme.fontConfig.light }}
            >
              Image appears here
            </div>
            <div className="carousel-container-template-body-card-message">
              <div
                style={{ ...theme.fontConfig.semiBold }}
                className="carousel-container-template-body-card-message-title"
              >
                {selectedTemplate.title}
              </div>
              <hr />
              <div
                style={{ ...theme.fontConfig.light }}
                className="carousel-container-template-body-card-message-campaign-name"
              >
                {selectedTemplate.campaignName}
              </div>
              <div
                style={{ ...theme.fontConfig.light }}
                className="carousel-container-template-body-card-message-description"
              >
                {selectedTemplate.description}
              </div>
              <div
                style={{ ...theme.fontConfig.semiBold }}
                className="carousel-container-template-body-card-message-cta"
              >
                {selectedTemplate.callToAction}
              </div>
            </div>
            <div className="carousel-container-template-body-card-cta-btns">
              <button>Know More</button>
              <button>May be Later</button>
            </div>
          </CreateCampaignTemplatesCarouselCard>
        </div>
      </div>
      <div className="carousel-container-rightarrow">right</div>
    </div>
  );
};
