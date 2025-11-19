import React, { useContext } from 'react';
import { Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import Icon from 'react-native-easy-icon';
import { ThemeContext, SHARED_SVGS } from '@zonofi/shared';
import { CustomEllipsis } from '@zonofi/seller-design-system';
import { parseTemplate } from '../utils';
import { WhatsappTemplateData } from '@zonofi/common';

interface AccordionNonExpandDefaultProps {
  item: WhatsappTemplateData;
  setSelectedTemplate: React.Dispatch<React.SetStateAction<string>>;
  selectedTemplate: string;
}

export const AccordionNonExpandDefault: React.FC<
  AccordionNonExpandDefaultProps
> = ({ item, setSelectedTemplate, selectedTemplate }) => {
  const { theme } = useContext(ThemeContext);
  const previewArray: string[] = [];
  const bodyComponent = item?.components?.find((c) => c?.type === 'BODY');
  const text = bodyComponent?.text || '';
  const placeholders = bodyComponent?.example?.body_text?.[0] || [];

  text.split('\n').forEach((line) => {
    line.split(/(\{\{\d+\}\})/).forEach((part) => {
      const match = part.match(/\{\{(\d+)\}\}/);
      if (match) {
        const index = Number(match[1]);
        previewArray.push(placeholders[index - 1] || '');
      } else {
        previewArray.push(part);
      }
    });
  });

  return (
    <div className="accordion-container">
      <Accordion
        expanded={item?.id === selectedTemplate}
        onClick={() => setSelectedTemplate(item?.id ?? '')}
      >
        <AccordionSummary
          expandIcon={
            <Icon
              type="ionicon"
              name="chevron-down"
              color={theme.text.primary}
              size={20}
            />
          }
        >
          <div className="accordion-summary-content">
            <img
              className="checkbox-icon"
              src={SHARED_SVGS.CheckBoxDefault}
              alt=""
            />
            <div className="text-content">
              <div className="template-name primary-font-semibold">
                {parseTemplate(item?.name)}
              </div>
              <div className="template-preview">
                <CustomEllipsis
                  content={previewArray.join('')}
                  underline={false}
                  disableHoverText={true}
                />
              </div>
            </div>
          </div>
        </AccordionSummary>
        <AccordionDetails />
      </Accordion>
    </div>
  );
};
