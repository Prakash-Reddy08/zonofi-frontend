import React from 'react';
import './welcome-bot-whatsapp-preview-screen.scss';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';

interface MenuOption {
  title: string;
  description?: string;
}

interface WelcomeBotWhatsappPreviewScreenProps {
  userName?: string;
  menuOptions: MenuOption[];
  businessName?: string;
}

export const WelcomeBotWhatsappPreviewScreen: React.FC<
  WelcomeBotWhatsappPreviewScreenProps
> = ({ userName = 'NIDHI AGARWAL', menuOptions, businessName = 'ZöTok' }) => {
  return (
    <div className="welcome-bot-preview-container">
      <div className="welcome-bot-preview-container-header">
        <div className="welcome-bot-preview-container-header-arrow">
          <CustomSvg
            svg={SHARED_SVGS.ArrowLeftFC}
            colors={{ fill: '#ffffff' }}
            width={20}
            height={20}
            className="left-back-arrow"
          />
        </div>
        <div className="welcome-bot-preview-container-header-title primary-font-semibold">
          {businessName}
        </div>
        <div className="welcome-bot-preview-container-header-end">
          <CustomSvg
            colors={{ fill: '#ffffff' }}
            svg={SHARED_SVGS.KebabMenuIconFC}
            width={20}
            height={20}
            className="kebab-menu-icon"
          />
        </div>
      </div>
      <div className="primary-font-regular welcome-bot-preview-container-body"></div>
      <div className="welcome-bot-preview-container-footer">
        <SHARED_SVGS.TemplatePreviewBottom />
      </div>
      <div className="menu-overlay">
        <div className="menu-container">
          <div className="menu-header">
            <div className="notch" />
            <div className="menu-header-options">
              <div className="cancel-button primary-font-regular">Cancel</div>
              <div className="menu-title primary-font-regular-semibold">
                Menu
              </div>
              <div className="more-options">
                <CustomSvg
                  colors={{ fill: '#000000' }}
                  svg={SHARED_SVGS.KebabMenuIconFC}
                  width={20}
                  height={20}
                  className="kebab-menu-icon"
                />
              </div>
            </div>
          </div>

          {userName && (
            <div className="user-prompt primary-font-regular">
              CHOOSE AN OPTION FOR "{userName}"
            </div>
          )}

          <div className="options-list">
            {menuOptions.map((option, index) => (
              <div key={index} className="option-item">
                <div className="option-content">
                  <h3 className="option-title">{option.title}</h3>
                  {option.description && (
                    <p className="option-description">{option.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
