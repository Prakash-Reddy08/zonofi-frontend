import React from 'react';
import { ThemeContext } from '@zonofi/shared';
import { Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

interface AccordionProps {
  list: {
    title: any;
    type: string;
    icon?: React.ReactNode;
    contents: React.ReactNode;
    onPress?: () => {};
  }[];
}

export const SmartFilterAccordion: React.FC<AccordionProps> = ({ list }) => {
  const [expanded, setExpanded] = React.useState<string | false>(false);
  const { theme } = React.useContext(ThemeContext);

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  return (
    <div className="accordian-container">
      {list?.map(({ title, contents }, index) => (
        <Accordion
          expanded={expanded === title}
          onChange={handleChange(title)}
          elevation={0}
          disableGutters
          key={index}
        >
          <AccordionSummary
            expandIcon={<ArrowDropDownIcon />}
            aria-controls={`${title}bh-content`}
            id={`${title}bh-header`}
            sx={{
              padding: '0',
              minHeight: '28px',
            }}
          >
            <div
              className="filter-title"
              style={{
                color: theme.text.primary,
                ...theme.fontConfig.bold,
              }}
            >
              {title}
            </div>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              padding: '0',
            }}
          >
            <div className="filter-content">{contents}</div>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
};
