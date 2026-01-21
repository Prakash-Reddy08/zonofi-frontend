import React, { useContext, useState } from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
} from '@mui/material';
import Icon from 'react-native-easy-icon';
import { ThemeContext, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { CustomEllipsis } from '@zonofi/seller-design-system';
import { WhatsappTemplateData } from '@zonofi/common';
import _ from 'lodash';
import { CampaignMessage } from '@zonofi/seller-rtk-store';

interface AccordionExpandDefaultProps {
  item: WhatsappTemplateData;
  selectedTemplate: string;
  setSelectedTemplate: (template: string) => void;
  createPayload: () => void;
  setInputValue: (value: string, name: string, index: string) => void;
  setSelectValue: (value: string, name: string, index: string) => void;
  inputValues: Record<string, string>;
  selectValues: Record<string, string>;
}

export const AccordionExpandDefault: React.FC<AccordionExpandDefaultProps> = ({
  item,
  selectedTemplate,
  setSelectedTemplate,
  createPayload,
  inputValues,
  selectValues,
  setInputValue,
  setSelectValue,
}) => {
  const { theme } = useContext(ThemeContext);
  const [anchorEls, setAnchorEls] = useState<Record<number, any>>({});

  const bodyComponent = item?.components?.find((c) => c?.type === 'BODY');
  const text = bodyComponent?.text ?? '';
  const placeholders = bodyComponent?.example?.body_text?.[0] || [];

  const handleDropdownClick = (index: number, id: string, event: any) => {
    setAnchorEls((prev) => ({
      ...prev,
      [index]: { id, anchorElement: event.currentTarget },
    }));
  };

  const handleDropdownClose = (index: number) => {
    setAnchorEls((prev) => ({ ...prev, [index]: null }));
  };

  const processText = (description: string, messages: string[]) => {
    return description.split('\n\n').map((segment, index) => {
      const parts: React.ReactNode[] = [];
      let lastIndex = 0;
      const regex = /\*?\{\{(\d)\}\}?\*?/g;
      let match;

      while ((match = regex.exec(segment)) !== null) {
        if (match.index > lastIndex)
          parts.push(segment.slice(lastIndex, match.index));

        const num = Number(match[1]);
        const msg = messages[num - 1];

        if (msg === '{{custom}}') {
          const exists = selectValues[`${item.id}_${index}`];
          const isCustom =
            exists === CampaignMessage.CUSTOM_MESSAGE || _.isUndefined(exists);

          parts.push(
            <span key={`custom-${index}`}>...</span> // trimmed for brevity
          );
        } else if (msg) {
          parts.push(
            <span
              key={`msg-${index}-${num}`}
              style={{ color: '#32A7E8' }}
            >{`{[${msg}]}`}</span>
          );
        } else {
          parts.push(
            <span
              key={`fallback-${index}-${num}`}
              style={{ color: '#32A7E8' }}
            >{`{[${num}]}`}</span>
          );
        }

        lastIndex = regex.lastIndex;
      }

      if (lastIndex < segment.length) parts.push(segment.slice(lastIndex));

      return (
        <div
          key={index}
          style={{
            ...theme.fontConfig.regular,
            ...globalStyles.font14,
            lineHeight: '35px',
          }}
        >
          {parts}
        </div>
      );
    });
  };

  return (
    <div className="accordion-wrapper">
      <Accordion
        expanded={item.id === selectedTemplate}
        disableGutters
        square={false}
        sx={{
          boxShadow: 'none',
          border: '1px solid #d9d9d9',
          borderRadius: '8px',
          overflow: 'hidden',
          '&.MuiAccordion-root:first-of-type': {
            borderTopLeftRadius: '8px',
            borderTopRightRadius: '8px',
          },
          '&.MuiAccordion-root:last-of-type': {
            borderBottomLeftRadius: '8px',
            borderBottomRightRadius: '8px',
          },
          '&::before': {
            display: 'none',
          },
        }}
      >
        <AccordionSummary
          onClick={() => setSelectedTemplate('')}
          expandIcon={
            <Icon
              type="ionicon"
              name="chevron-down"
              color={theme.text.primary}
              size={20}
            />
          }
        >
          <div className="accordion-content">
            <img
              className="checkbox-image"
              src={SHARED_SVGS.CheckBoxZonoBlue}
              alt=""
            />
            <div className="accordion-info">
              <div className="accordion-title primary-font-semibold">
                {item.name}
              </div>
              <div className="accordion-preview primary-font-regular">
                <CustomEllipsis
                  content={text}
                  underline={false}
                  disableHoverText={true}
                />
              </div>
            </div>
          </div>
        </AccordionSummary>

        <AccordionDetails
          sx={{
            padding: '0px 16px 16px 46px',
            borderTop: '1px solid #f0f0f0',
          }}
        >
          {processText(text, placeholders)}
          <Button onClick={createPayload} variant="contained">
            Send Message
          </Button>
        </AccordionDetails>
      </Accordion>
    </div>
  );
};
