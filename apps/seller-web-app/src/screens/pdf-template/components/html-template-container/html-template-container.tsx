import React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';

import { useHtmlTemplateContainer } from './use-html-template-container';
import HtmlEditorNotepad from '../html-template-editor/html-template-view';

export const HtmlTemplateContainer: React.FC = () => {
  const { activeTab, setActiveTab } = useHtmlTemplateContainer();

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
                setActiveTab('editor');
              }}
              label="Code"
              className={`html-template-details-header-right-button-container-each ${
                activeTab === 'editor' ? 'active' : 'Inactive'
              }`}
              endIcon={<img src={SHARED_SVGS.codeIcon} alt="codeIcon" />}
            />
            <ZoButton
              onClick={() => {
                setActiveTab('preview');
              }}
              label="Preview"
              className={`html-template-details-header-right-button-container-each ${
                activeTab === 'preview' ? 'active' : 'Inactive'
              }`}
              endIcon={<img src={SHARED_SVGS.ViewEye} alt="eye" />}
            />
          </div>
          <ZoButton
            onClick={() => {}}
            label="Clone Template"
            className="html-template-details-header-right-clone"
            startIcon={<SHARED_SVGS.EditIcon />}
          />
        </div>
      </div>
      <div>
        <HtmlEditorNotepad activeTab={activeTab} />
      </div>
    </div>
  );
};
