import React from 'react';
import './sidebar-waba-checklist.scss';
import { Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { CustomSvg, SHARED_SVGS, SpotlightCard } from '@zonofi/shared';
import { SidebarChecklistProps } from '../types';

export const SidebarWABAChecklist: React.FC<SidebarChecklistProps> = ({
  expanded,
  getChecklistItemCompletionStatus,
  handleChange,
  updatedCachedChecklistItems,
  handleChecklistItemClick,
  getActiveChecklistItem,
}) => {
  return expanded !== 'panel3' ? (
    <div
      className="sidebar-waba-checklist-container"
      style={{
        padding: getChecklistItemCompletionStatus('Set Up WABA') ? '2px' : 0,
        background: getChecklistItemCompletionStatus('Set Up WABA')
          ? 'linear-gradient(140.86deg,#8c3cff -1.16%,#32a7e8 27.59%,#2abb7f 50.59%,#0067ff 76.72%,#000000 103.37%)'
          : 'transparent',
      }}
    >
      <SpotlightCard
        className={`primary-font-semibold ${
          getChecklistItemCompletionStatus('Set Up WABA')
            ? 'card-spotlight-completed'
            : ''
        }`}
        spotlightColor={`rgba(214, 228, 230, 0.6)`}
      >
        <div
          className="sidebar-waba-checklist-card-wrapper"
          style={{
            padding: getChecklistItemCompletionStatus('Set Up WABA')
              ? '2px'
              : '0px',
          }}
        >
          <Accordion
            expanded={false}
            onChange={handleChange('panel3')}
            className="sidebar-waba-checklist-accordian"
            sx={{
              background: 'transparent',
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
              className="sidebar-waba-checklist-summary"
            >
              <div className="sidebar-waba-checklist-summary-content">
                {getChecklistItemCompletionStatus('Set Up WABA') && (
                  <span className="primary-font-semibold sidebar-waba-checklist-step-tag">
                    STEP 3
                  </span>
                )}
                <div className="sidebar-waba-checklist-title-row">
                  <SHARED_SVGS.SetupWABA width={22} height={22} />
                  <span className="primary-font-semibold sidebar-waba-checklist-title-text-white">
                    Setup WABA
                  </span>
                </div>
              </div>
            </AccordionSummary>
          </Accordion>
        </div>
      </SpotlightCard>
    </div>
  ) : (
    <div className="sidebar-waba-checklist-border">
      <div className="sidebar-waba-checklist-card-wrapper">
        <Accordion
          expanded={expanded === 'panel3'}
          onChange={handleChange('panel3')}
          className="sidebar-waba-checklist-accordion"
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
            className="sidebar-waba-checklist-summary"
          >
            <div className="sidebar-waba-checklist-summary-content">
              {expanded === 'panel3' && (
                <span className="primary-font-semibold sidebar-waba-checklist-step-tag">
                  STEP 3{' '}
                  {getChecklistItemCompletionStatus('Set Up WABA') &&
                    '- Completed'}
                </span>
              )}
              <div className="sidebar-waba-checklist-title-row">
                <SHARED_SVGS.SetupWABA width={22} height={22} />
                <span className="primary-font-semibold sidebar-waba-checklist-title-text">
                  Setup WABA
                </span>
              </div>
              {expanded === 'panel3' && (
                <div className="sidebar-waba-checklist-divider" />
              )}
            </div>
          </AccordionSummary>
          <AccordionDetails className="sidebar-waba-checklist-details">
            <div className="primary-font-semibold sidebar-waba-checklist-items-container">
              {updatedCachedChecklistItems?.slice(6, 8)?.map((item) => (
                <div
                  key={item?.id}
                  className="sidebar-waba-checklist-item-container"
                  onClick={() => {
                    handleChecklistItemClick(item);
                  }}
                >
                  <div className="sidebar-waba-checklist-item">
                    <div className="sidebar-waba-checklist-item-status">
                      <CustomSvg
                        colors={{
                          fill: item?.isCompleted
                            ? 'var(--secondary-green-p-g6)'
                            : getActiveChecklistItem(item)
                            ? '#32A7E8'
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
                      className={`primary-font-${
                        item?.isCompleted || getActiveChecklistItem(item)
                          ? 'semibold'
                          : 'regular'
                      }`}
                      style={{
                        color: getActiveChecklistItem(item)
                          ? '#32A7E8'
                          : '#595959',
                      }}
                    >
                      {item?.title}
                    </span>
                  </div>
                  {getActiveChecklistItem(item) && (
                    <div className="sidebar-waba-checklist-item-active">
                      <CustomSvg
                        colors={{ fill: '#32A7E8' }}
                        svg={SHARED_SVGS.RightArrowComp}
                        width={16}
                        height={16}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </AccordionDetails>
        </Accordion>
      </div>
    </div>
  );
};
