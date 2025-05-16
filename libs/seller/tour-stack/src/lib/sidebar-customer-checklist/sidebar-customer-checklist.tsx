import React from 'react';
import './sidebar-customer-checklist.scss';
import { Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { CustomSvg, SHARED_SVGS, SpotlightCard } from '@zonofi/shared';
import { SidebarChecklistProps } from '../types';

export const SidebarCustomerChecklist: React.FC<SidebarChecklistProps> = ({
  expanded,
  getChecklistItemCompletionStatus,
  handleChange,
  updatedCachedChecklistItems,
  handleChecklistItemClick,
  getActiveChecklistItem,
}) => {
  return expanded !== 'panel1' ? (
    <div
      className="sidebar-customer-checklist-container"
      style={{
        padding: getChecklistItemCompletionStatus('Build Customer List')
          ? '2px'
          : 0,
        background: getChecklistItemCompletionStatus('Build Customer List')
          ? 'linear-gradient(140.86deg,#8c3cff -1.16%,#32a7e8 27.59%,#2abb7f 50.59%,#0067ff 76.72%,#000000 103.37%)'
          : 'transparent',
      }}
    >
      <SpotlightCard
        className={`primary-font-semibold ${
          getChecklistItemCompletionStatus('Build Customer List')
            ? 'card-spotlight-completed'
            : ''
        }`}
        spotlightColor={`rgba(214, 228, 230, 0.6)`}
      >
        <div
          className="sidebar-customer-checklist-card-wrapper"
          style={{
            padding: getChecklistItemCompletionStatus('Build Customer List')
              ? '2px'
              : '0px',
          }}
        >
          <Accordion
            expanded={false}
            onChange={handleChange('panel1')}
            className="sidebar-customer-checklist-accordion"
          >
            <AccordionSummary
              className="sidebar-customer-checklist-summary"
              expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
            >
              <div className="sidebar-customer-checklist-summary-content">
                {getChecklistItemCompletionStatus('Build Customer List') && (
                  <span className="primary-font-semibold sidebar-customer-checklist-step-tag">
                    STEP 1 - Completed
                  </span>
                )}
                <div className="sidebar-customer-checklist-title-row">
                  <SHARED_SVGS.BuildCustomerListComp width={22} height={22} />
                  <span className="primary-font-semibold sidebar-customer-checklist-title-text">
                    Build Customer List
                  </span>
                </div>
              </div>
            </AccordionSummary>
          </Accordion>
        </div>
      </SpotlightCard>
    </div>
  ) : (
    <div className="sidebar-customer-checklist-border">
      <div className="sidebar-customer-checklist-card-wrapper">
        <Accordion
          expanded={true}
          className="sidebar-customer-checklist-accordion"
          onChange={handleChange('panel1')}
        >
          <AccordionSummary
            className="sidebar-customer-checklist-summary"
            expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
          >
            <div className="sidebar-customer-checklist-summary-content">
              {expanded === 'panel1' && (
                <span className="primary-font-semibold sidebar-customer-checklist-step-tag">
                  STEP 1{' '}
                  {getChecklistItemCompletionStatus('Build Customer List') &&
                    '- Completed'}
                </span>
              )}
              <div className="sidebar-customer-checklist-title-row">
                <SHARED_SVGS.BuildCustomerListComp width={22} height={22} />
                <span className="primary-font-semibold sidebar-customer-checklist-title-text">
                  Build Customer List
                </span>
              </div>
              {expanded === 'panel1' && (
                <div className="sidebar-customer-checklist-divider" />
              )}
            </div>
          </AccordionSummary>
          <AccordionDetails className="sidebar-customer-checklist-details">
            <div className="primary-font-semibold sidebar-customer-checklist-items-container">
              {updatedCachedChecklistItems?.slice(0, 3)?.map((item) => (
                <div
                  key={item?.id}
                  className="sidebar-customer-checklist-item"
                  onClick={() => {
                    handleChecklistItemClick(item);
                  }}
                >
                  <div className="sidebar-customer-checklist-item-container">
                    <div className="sidebar-customer-checklist-item-status">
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
                    <div className="sidebar-customer-checklist-item-active">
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
