import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';
import { useHtmlTemplateContainer } from './use-html-template-container';

export const HtmlTemplateContainer: React.FC = () => {
  const { isCode, setIsCode } = useHtmlTemplateContainer();

  return (
    <div className="html-template-details">
      <div className="html-template-details-header">
        <div className="html-template-details-header-left">
          <img
            src={SHARED_SVGS.htmlIcon}
            alt="sharedhtml"
            className='className="html-template-details-header-left-img'
          />
          <span className='className="html-template-details-header-left-title primary-font-semibold'>
            Delivery_note.html
          </span>
        </div>
        <div className="html-template-details-header-right">
          <div className="html-template-details-header-right-button-container">
            <ZoButton
              onClick={() => {
                setIsCode(true);
              }}
              label="Code"
              className={`html-template-details-header-right-button-container-each ${
                isCode ? 'active' : 'Inactive'
              }`}
            />
            <ZoButton
              onClick={() => {
                setIsCode(false);
              }}
              label="Preview"
              className={`html-template-details-header-right-button-container-each ${
                isCode ? 'Inactive' : 'active'
              }`}
            />
          </div>
          <ZoButton
            onClick={() => {}}
            label="Clone Template"
            className="html-template-details-header-right-clone"
          />
        </div>
      </div>
    </div>
  );
};
