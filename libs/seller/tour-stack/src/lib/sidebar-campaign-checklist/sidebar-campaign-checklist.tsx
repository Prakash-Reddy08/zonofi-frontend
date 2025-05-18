import React from 'react';
import './sidebar-campaign-checklist.scss';
import { Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { CustomSvg, SHARED_SVGS, SpotlightCard } from '@zonofi/shared';
import { SidebarChecklistProps } from '../types';

export const SidebarCampaignChecklist: React.FC<SidebarChecklistProps> = ({
  expanded,
  getChecklistItemCompletionStatus,
  handleChange,
  updatedCachedChecklistItems,
  handleChecklistItemClick,
  getActiveChecklistItem,
}) => {
  return expanded !== 'panel4' ? (
    <div
      className="sidebar-campaign-checklist-container"
      style={{
        padding: getChecklistItemCompletionStatus('Launch Your Campaign')
          ? '2px'
          : 0,
        background: getChecklistItemCompletionStatus('Launch Your Campaign')
          ? 'linear-gradient(140.86deg,#8c3cff -1.16%,#32a7e8 27.59%,#2abb7f 50.59%,#0067ff 76.72%,#000000 103.37%)'
          : 'transparent',
      }}
    >
      <SpotlightCard
        className={`primary-font-semibold ${
          getChecklistItemCompletionStatus('Launch Your Campaign')
            ? 'card-spotlight-completed'
            : ''
        }`}
        spotlightColor={`rgba(214, 228, 230, 0.6)`}
      >
        <div
          className="sidebar-campaign-checklist-card-wrapper"
          style={{
            padding: getChecklistItemCompletionStatus('Launch Your Campaign')
              ? '2px'
              : '0px',
          }}
        >
          <Accordion
            expanded={false}
            onChange={handleChange('panel4')}
            className="sidebar-campaign-checklist-accordion"
            sx={{
              background: 'transparent',
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
              className="sidebar-campaign-checklist-summary"
            >
              <div className="sidebar-campaign-checklist-summary-content">
                {getChecklistItemCompletionStatus('Launch Your Campaign') && (
                  <span className="primary-font-semibold sidebar-campaign-checklist-step-tag">
                    STEP 4 - Completed
                  </span>
                )}
                <div className="sidebar-campaign-checklist-title-row">
                  <SHARED_SVGS.PublishCampaignComp width={22} height={22} />
                  <span className="primary-font-semibold sidebar-campaign-checklist-title-text-white">
                    Publish Campaign
                  </span>
                </div>
              </div>
            </AccordionSummary>
          </Accordion>
        </div>
      </SpotlightCard>
    </div>
  ) : (
    <div className="sidebar-campaign-checklist-border">
      <div className="sidebar-campaign-checklist-card-wrapper">
        <Accordion
          expanded={true}
          onChange={handleChange('panel4')}
          className="sidebar-campaign-checklist-accordion"
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
            className="sidebar-campaign-checklist-summary "
          >
            <div className="sidebar-campaign-checklist-summary-content">
              {expanded === 'panel4' && (
                <span>
                  STEP 4{' '}
                  {getChecklistItemCompletionStatus('Launch Your Campaign') &&
                    '- Completed'}
                </span>
              )}
              <div className="sidebar-campaign-checklist-title-row">
                <SHARED_SVGS.PublishCampaignComp width={22} height={22} />
                <span className="primary-font-semibold sidebar-campaign-checklist-title-text">
                  Publish Campaign
                </span>
              </div>
              {expanded === 'panel4' && (
                <div className="sidebar-campaign-checklist-divider" />
              )}
            </div>
          </AccordionSummary>
          <AccordionDetails className="sidebar-campaign-checklist-details ">
            <div className="primary-font-semibold sidebar-campaign-checklist-items-container">
              {updatedCachedChecklistItems?.slice(8, 11)?.map((item) => (
                <div
                  key={item?.id}
                  className="sidebar-campaign-checklist-item-container"
                  onClick={() => {
                    handleChecklistItemClick(item);
                  }}
                >
                  <div className="sidebar-campaign-checklist-item">
                    <div className="sidebar-campaign-checklist-item-status">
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
                    <div className="sidebar-campaign-checklist-item-active">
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
