import React from 'react';
import './sidebar-checklist.scss';
import { CustomSvg, SHARED_SVGS, SpotlightCard } from '@zonofi/shared';
import { Accordion, AccordionDetails, AccordionSummary } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { JTBDGroupData, JTBDItemData } from '@zonofi/seller-rtk-store';

interface ChecklistProps {
  checklistData: JTBDGroupData;
  expandedIndexes: Set<number>;
  handleChange: (
    panel: number
  ) => (event: React.SyntheticEvent, isExpanded: boolean) => void;
  handleItemClick: (item: JTBDItemData) => void;
  selectedEvent: string;
}

export const SidebarCheckList: React.FC<ChecklistProps> = ({
  checklistData,
  expandedIndexes,
  handleChange,
  handleItemClick,
  selectedEvent,
}) => {
  return (
    <div
      className="sidebar-checklist-container"
      style={{
        padding: '2px',
        background:
          'linear-gradient(140.86deg,#8c3cff -1.16%,#32a7e8 27.59%,#2abb7f 50.59%,#0067ff 76.72%,#000000 103.37%)',
      }}
    >
      <SpotlightCard
        className="primary-font-semibold card-spotlight-completed"
        spotlightColor={`rgba(214, 228, 230, 0.6)`}
      >
        <div className="sidebar-checklist-card-wrapper">
          <Accordion
            expanded={expandedIndexes.has(checklistData.order)}
            onChange={handleChange(checklistData?.order)}
            className="sidebar-checklist-accordion"
            sx={{
              ...(expandedIndexes.has(checklistData.order)
                ? { background: '#ffffff' }
                : { background: 'transparent' }),
              width: '100%',
              padding: '12px 10px',
            }}
          >
            <AccordionSummary
              className="sidebar-checklist-summary"
              expandIcon={<ExpandMoreIcon sx={{ color: '#ffffff' }} />}
            >
              <div className="sidebar-checklist-summary-content">
                <div className="sidebar-checklist-title-row">
                  <span
                    className="primary-font semibold sidebar-checklist-title-text"
                    style={{
                      ...(expandedIndexes.has(checklistData.order)
                        ? { color: '#000000' }
                        : { color: '#ffffff' }),
                    }}
                  >
                    {checklistData?.title}
                  </span>
                </div>
                {expandedIndexes.has(checklistData.order) && (
                  <div className="sidebar-checklist-divider" />
                )}
              </div>
            </AccordionSummary>
            <AccordionDetails className="sidebar-checklist-details">
              <div className="primary-font-semibold sidebar-checklist-items-container">
                {checklistData?.items?.map((item, index) => (
                  <div key={index} className="sidebar-checklist-item-container">
                    <div
                      className="sidebar-checklist-item"
                      onClick={() => handleItemClick(item)}
                    >
                      <div className="sidebar-checklist-item-left">
                        <div className="sidebar-checklist-item-status">
                          <CustomSvg
                            colors={{
                              fill: item?.isCompleted
                                ? // ? 'var(--secondary-green-p-g6)'
                                  // : activeChecklistItemIndex === item?.order
                                  '#32A7E8'
                                : '#8C8C8C',
                            }}
                            svg={
                              item?.isCompleted
                                ? SHARED_SVGS.Task_Done
                                : SHARED_SVGS.PlaceholderComp
                            }
                            width={16}
                            height={16}
                          />
                        </div>
                        <span
                          className="primary-font-regular"
                          style={{
                            ...(selectedEvent === item?.event
                              ? { color: '#32A7E8' }
                              : {}),
                          }}
                        >
                          {item?.title}
                        </span>
                      </div>
                      <div className="sidebar-checklist-item-active">
                        <CustomSvg
                          colors={{
                            ...(selectedEvent === item?.event
                              ? { fill: '#32A7E8' }
                              : { fill: '#595959' }),
                          }}
                          svg={SHARED_SVGS.RightArrowComp}
                          width={16}
                          height={16}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </AccordionDetails>
          </Accordion>
        </div>
      </SpotlightCard>
    </div>
  );
};
