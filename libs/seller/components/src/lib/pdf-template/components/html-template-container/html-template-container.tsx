import React, { useState } from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';

import { useHtmlTemplateContainer } from './use-html-template-container';
import HtmlEditorNotepad from '../html-template-editor/html-template-view';
import {
  DocumentType,
  ListZoFileResponse,
  UserSelectedZoFileResponse,
} from '@zonofi/seller-rtk-store';

interface HtmlTemplateContainerProps {
  activeTemplate: ListZoFileResponse;
  content: string;
  setContent: (content: string) => void;
  handleSave: () => void;
  documentType: string;
  setIsSelectPdfDrawerOpen: (flag: boolean) => void;
  selectedDocumentNumber: string;
  isPreviewLoading: boolean;
}

const TemplateInfoHeader = ({
  activeTemplate,
  setIsSelectPdfDrawerOpen,
  documentType,
  selectedDocumentNumber,
}: {
  activeTemplate: UserSelectedZoFileResponse;
  documentType: string;
  setIsSelectPdfDrawerOpen: (flag: boolean) => void;
  selectedDocumentNumber: string;
}) => {
  return (
    <div className="template-preview-header">
      {/* Left Section */}
      <div className="template-preview-header-left">
        <img
          src={SHARED_SVGS.PdfIcon}
          alt="pdf"
          width={40}
          height={40}
          className="template-preview-header-left-icon"
        />

        <div className="template-preview-header-left-text">
          <div className="primary-font-semibold">
            {documentType?.charAt(0)?.toUpperCase() +
              documentType?.substring(1)}{' '}
            Preview
          </div>
          {selectedDocumentNumber ? (
            <div className="subtitle primary-font-regular">
              Selected{' '}
              {documentType?.charAt(0)?.toUpperCase() +
                documentType?.substring(1)}{' '}
              {`#${selectedDocumentNumber}` ||
                activeTemplate?.id ||
                activeTemplate?.name}
            </div>
          ) : (
            <div className="subtitle primary-font-regular">
              Select an existing {documentType?.toLowerCase()} from the system
            </div>
          )}
        </div>
      </div>

      {/* Right Section */}
      <div className="template-preview-header-right">
        <button className="refresh-btn">
          <img
            src={SHARED_SVGS.RefreshIconCampaign}
            alt="refresh"
            width={18}
            height={18}
          />
          Refresh
        </button>

        <button
          disabled={documentType !== DocumentType.INVOICE}
          onClick={() => setIsSelectPdfDrawerOpen(true)}
          className="change-btn"
        >
          Change{' '}
          {documentType?.charAt(0)?.toUpperCase() +
            documentType?.substring(1)}{' '}
        </button>
      </div>
    </div>
  );
};

export const HtmlTemplateContainer: React.FC<HtmlTemplateContainerProps> = ({
  activeTemplate,
  content,
  setContent,
  handleSave,
  documentType,
  setIsSelectPdfDrawerOpen,
  selectedDocumentNumber,
  isPreviewLoading,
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
      <TemplateInfoHeader
        documentType={documentType}
        activeTemplate={activeTemplate}
        setIsSelectPdfDrawerOpen={setIsSelectPdfDrawerOpen}
        selectedDocumentNumber={selectedDocumentNumber}
      />
      <div className="html-template-details-body">
        {isPreviewLoading && (
          <div className="template-preview-loading-overlay">
            <div className="template-preview-loading-card">
              <img
                src={SHARED_SVGS.OcrScan}
                alt="ocr-scan"
                className="template-preview-loading-icon"
                width={150}
                height={150}
              />

              <span className="template-preview-loading-text primary-font-regular">
                Analysing...
              </span>
            </div>
          </div>
        )}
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
