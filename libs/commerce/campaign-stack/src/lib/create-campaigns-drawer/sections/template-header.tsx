import { SelectedTemplate } from '@zonofi/seller-rtk-store';
import { GetString } from '@zonofi/zo-components';
import React from 'react';

interface TemplateHeaderProps {
  setSelectedTemplate: React.Dispatch<React.SetStateAction<SelectedTemplate>>;
  selectedTemplate: SelectedTemplate;
  templates: SelectedTemplate[];
  isTemplatesLoading: boolean;
}

export const TemplateHeader: React.FC<TemplateHeaderProps> = ({
  templates,
  setSelectedTemplate,
  selectedTemplate,
  isTemplatesLoading,
}) => {
  return (
    <div
      className="campaign-template-header"
      style={{ background: isTemplatesLoading ? '#fff' : 'transparent' }}
    >
      <GetString text="Template Library" fontStyle="bold" fontSize="14px" />
      <div className="campaign-template-header-right">
        {templates?.map((template) => (
          <div
            className={`campaign-template-button primary-font-regular ${
              selectedTemplate === template
                ? 'campaign-template-button-selected'
                : 'campaign-template-button-default'
            }`}
            style={{}}
            onClick={() => {
              setSelectedTemplate(template);
            }}
          >
            {template}
          </div>
        ))}
      </div>
    </div>
  );
};
