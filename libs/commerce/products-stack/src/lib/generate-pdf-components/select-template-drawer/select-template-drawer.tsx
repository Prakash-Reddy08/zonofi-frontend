import { Drawer } from '@mui/material';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';
import './select-template-drawer.scss';
import { SelectedTemplateType } from '@zonofi/seller-rtk-store';

interface Template {
  id: SelectedTemplateType;
  title: string;
  description: string;
  imageUrl: string;
}

interface SelectTemplateDrawerProps {
  onClose: () => void;
  onSave: (templateName: SelectedTemplateType) => void;
  selectedTemplate: SelectedTemplateType | null;
  setSelectedTemplate: (val: SelectedTemplateType | null) => void;
}

export const SelectTemplateDrawer = ({
  onClose,
  onSave,
  selectedTemplate,
  setSelectedTemplate,
}: SelectTemplateDrawerProps) => {
  const templates: Template[] = [
    {
      id: SelectedTemplateType.PARENT_PRODUCT_CATALOGUE,
      title: 'Parent & Variant View',
      description: 'PDF will show the Parent product & its variants',
      imageUrl: SHARED_PNGS.ParentVariantView,
    },
    {
      id: SelectedTemplateType.PRODUCT_CATALOGUE,
      title: 'Thumbnail View',
      description: 'PDF will show all the variants present for the Parent',
      imageUrl: SHARED_PNGS.ThumbnailView,
    },
    {
      id: SelectedTemplateType.CATALOGUE_LIST_VIEW,
      title: 'Excel View',
      description: 'PDF will show all the products',
      imageUrl: SHARED_PNGS.ExcelView,
    },
  ];

  return (
    <Drawer
      open={true}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          width: '498px',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
    >
      <div className="select-template-drawer primary-font-regular">
        <div className="select-template-drawer-header">
          <div className="select-template-drawer-header-left">
            <span className="header-text primary-font-semibold">
              Select template to generate PDF
            </span>
          </div>
          <div className="select-template-drawer-header-right">
            <img
              src={SHARED_SVGS.CloseCrossIcon}
              alt=""
              width={20}
              height={20}
              className="select-template-drawer-header-right-close"
              onClick={onClose}
            />
          </div>
        </div>
        <div className="select-template-drawer-body">
          {templates.map((view) => {
            return (
              <div
                className={`template-view-card primary-font-regular ${
                  selectedTemplate === view.id ? 'selected-view-card' : ''
                }`}
                onClick={() => {
                  setSelectedTemplate(view.id);
                }}
              >
                <img
                  src={view.imageUrl}
                  alt=""
                  className="template-view-card-image"
                />
                <div className="template-view-card-body">
                  <img
                    src={
                      selectedTemplate === view.id
                        ? SHARED_SVGS.RadioSelected
                        : SHARED_SVGS.RadioUnselected
                    }
                    alt=""
                    width={24}
                    height={24}
                  />
                  <div className="template-view-card-body-text">
                    <span className="template-view-card-body-text-heading primary-font-semibold">
                      {view.title}
                    </span>
                    <span className="template-view-card-body-text-description">
                      {view.description}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="select-template-drawer-footer">
          <div className="select-template-drawer-footer-left">
            <span className="footer-text">Selected: </span>
            <span className="footer-text-selected primary-font-semibold">
              {templates.find((view) => selectedTemplate === view.id)?.title}
            </span>
          </div>
          <div className="select-template-drawer-footer-right">
            <ZoButton
              className="select-template-drawer-footer-right-button"
              label="Generate PDF"
              onClick={() => {
                if (selectedTemplate) onSave(selectedTemplate);
              }}
            />
          </div>
        </div>
      </div>
    </Drawer>
  );
};
