import React, { useContext, useMemo, useState } from 'react';
import './create-campaign-templates-carousel.scss';
import { CreateCampaignTemplateCard } from './chat-drawer-create-campaign-from-template';
import { ThemeContext } from '@zonofi/shared';
import CreateCampaignTemplatesCarouselCard from './create-campaign-templates-carousel-card';
import Icon from 'react-native-easy-icon';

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
  const { isFirstTemplate, isLastTemplate } = useMemo(() => {
    const isFirstTemplate = currentIndex === 0;
    const isLastTemplate = currentIndex === templates.length - 1;
    return { isFirstTemplate, isLastTemplate };
  }, [currentIndex, templates.length]);
  return (
    <div className="carousel-container">
      <button
        className={`carousel-container-leftarrow ${
          isFirstTemplate ? 'disable' : ''
        }`}
        onClick={handlePrev}
      >
        <Icon
          type="entypo"
          name="chevron-thin-left"
          color={isFirstTemplate ? '#A7D9F5' : '#32A7E8'}
          size={18}
        />
      </button>
      <div className="carousel-container-wrapper">
        <div className="carousel-container-wrapper-template">
          <div className="carousel-container-wrapper-template-header">
            <span
              className="carousel-container-wrapper-template-header-name"
              style={{ ...theme.fontConfig.semiBold }}
            >
              {selectedTemplate.name}
            </span>
            <span
              className="carousel-container-wrapper-template-header-sidename"
              style={{ ...theme.fontConfig.light }}
            >
              Zotok Powered By Zono
            </span>
          </div>
          <div className="carousel-container-wrapper-template-body">
            <CreateCampaignTemplatesCarouselCard>
              <div
                className="carousel-container-wrapper-template-body-card-name"
                style={{ ...theme.fontConfig.semiBold }}
              >
                You
              </div>
              <div
                className="carousel-container-wrapper-template-body-card-image"
                style={{ ...theme.fontConfig.light }}
              >
                Image appears here
              </div>
              <div className="carousel-container-wrapper-template-body-card-message">
                <div className="carousel-container-wrapper-template-body-card-message-title primary-font-semibold">
                  {selectedTemplate.title}
                </div>
                <hr />
                <div
                  style={{ ...theme.fontConfig.light }}
                  className="carousel-container-wrapper-template-body-card-message-campaign-name"
                >
                  {selectedTemplate.campaignName}
                </div>
                <div
                  style={{ ...theme.fontConfig.light }}
                  className="carousel-container-wrapper-template-body-card-message-description"
                >
                  {selectedTemplate.description}
                </div>
                <div className="carousel-container-wrapper-template-body-card-message-cta primary-font-semibold">
                  {selectedTemplate.callToAction}
                </div>
              </div>
              <div className="carousel-container-wrapper-template-body-card-cta-btns">
                <button className="primary-font-regular">Know More</button>
                <button className="primary-font-regular">May be Later</button>
              </div>
            </CreateCampaignTemplatesCarouselCard>
          </div>
        </div>
        <div className="carousel-container-wrapper-dots">
          {templates.map((_, i) => {
            return (
              <div
                onClick={() => {
                  handleDotClick(i);
                }}
                className={`carousel-container-wrapper-dots-dot ${
                  currentIndex === i ? 'selected' : ''
                }`}
              ></div>
            );
          })}
        </div>
        <div className="carousel-container-wrapper-pages">
          <div className="carousel-container-wrapper-pages-numbers primary-font-regular">
            {`${currentIndex + 1} / ${templates.length}`}
          </div>
        </div>
      </div>
      <button
        className={`carousel-container-rightarrow ${
          isLastTemplate ? 'disable' : ''
        }`}
        onClick={handleNext}
      >
        <Icon
          type="entypo"
          name="chevron-thin-right"
          color={isLastTemplate ? '#A7D9F5' : '#32A7E8'}
          size={18}
        />
      </button>
    </div>
  );
};
