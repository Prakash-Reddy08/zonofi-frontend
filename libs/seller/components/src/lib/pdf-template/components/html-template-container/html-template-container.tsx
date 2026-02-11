import React, { useState } from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';

import { useHtmlTemplateContainer } from './use-html-template-container';
import HtmlEditorNotepad from '../html-template-editor/html-template-view';
import {
  ListZoFileResponse,
  UserSelectedZoFileResponse,
} from '@zonofi/seller-rtk-store';

interface HtmlTemplateContainerProps {
  activeTemplate: ListZoFileResponse;
  content: string;
  setContent: (content: string) => void;
  handleSave: () => void;
}

export const HtmlTemplateContainer: React.FC<HtmlTemplateContainerProps> = ({
  activeTemplate,
  content,
  setContent,
  handleSave,
}) => {
  const { activeTab, setActiveTab, isEdit, setIsEdit } =
    useHtmlTemplateContainer({ content, activeTemplate });

  return (
    <div className="html-template-details">
      <div className="html-template-details-header">
        <div className="html-template-details-header-left">
          <img
            src={SHARED_SVGS.customHtmlIcon}
            alt="sharedhtml"
            className='className="html-template-details-header-left-img'
          />
          <span className='className="html-template-details-header-left-title primary-font-semibold'>
            {activeTemplate?.name}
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
            onClick={async () => {
              if (!isEdit) {
                setIsEdit(true);
                setActiveTab('editor');
              } else {
                await handleSave();
                setIsEdit(false);
              }
            }}
            label={`${activeTemplate?.isDefault ? 'Clone Template' : isEdit ? 'Save Changes' : 'Edit Change'}`}
            className="html-template-details-header-right-clone"
            startIcon={
              activeTemplate?.isDefault ? (
                <SHARED_SVGS.CloneIconComponent />
              ) : (
                <SHARED_SVGS.EditIcon />
              )
            }
          />
        </div>
      </div>
      <div>
        <HtmlEditorNotepad
          activeTab={activeTab}
          activeLink={activeTemplate?.url}
          setContent={setContent}
          content={content}
          isEdit={isEdit}
        />
      </div>
    </div>
  );
};
