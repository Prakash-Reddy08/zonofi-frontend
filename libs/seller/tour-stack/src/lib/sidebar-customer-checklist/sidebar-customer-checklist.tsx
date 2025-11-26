import React from 'react';
import './sidebar-customer-checklist.scss';
import { Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { CustomSvg, SHARED_SVGS, SpotlightCard } from '@zonofi/shared';
import { SidebarChecklistProps } from '../types';
import {
  getActiveChecklistItemIndex,
  getActiveTourModuleIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const SidebarCustomerChecklist: React.FC<SidebarChecklistProps> = ({
  expanded,
  isChecklistCompleted,
  handleChange,
  checklistData,
  handleChecklistItemClick,
}) => {
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const activeTourModuleIndex = useAppSelector(getActiveTourModuleIndex);
  return expanded !== 'panel1' ? (
    <div
      className="sidebar-customer-checklist-container"
      style={{
        padding: isChecklistCompleted(1) ? '2px' : 0,
        background: isChecklistCompleted(1)
          ? 'linear-gradient(140.86deg,#8c3cff -1.16%,#32a7e8 27.59%,#2abb7f 50.59%,#0067ff 76.72%,#000000 103.37%)'
          : 'transparent',
      }}
    >
      <SpotlightCard
        className={`primary-font-semibold ${
          isChecklistCompleted(1) ? 'card-spotlight-completed' : ''
        }`}
        spotlightColor={`rgba(214, 228, 230, 0.6)`}
      >
        <div className="sidebar-customer-checklist-card-wrapper">
          <Accordion
            expanded={false}
            onChange={handleChange('panel1')}
            className="sidebar-customer-checklist-accordion"
            sx={{
              background: 'transparent',
            }}
          >
            <AccordionSummary
              className="sidebar-customer-checklist-summary"
              expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
            >
              <div className="sidebar-customer-checklist-summary-content">
                {isChecklistCompleted(1) && (
                  <span className="primary-font-semibold sidebar-customer-checklist-step-tag">
                    STEP 1 - COMPLETED
                  </span>
                )}
                <div className="sidebar-customer-checklist-title-row">
                  <SHARED_SVGS.BuildCustomerListComp width={22} height={22} />
                  <span className="primary-font-semibold sidebar-customer-checklist-title-text-white">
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
                  {`${
                    isChecklistCompleted(1)
                      ? ' - COMPLETED'
                      : activeTourModuleIndex === 0
                        ? ' - IN PROGRESS'
                        : ''
                  }`}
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
              {checklistData?.slice(0, 3)?.map((item) => (
                <div
                  key={item?.id}
                  className="sidebar-customer-checklist-item-container"
                  onClick={() => {
                    handleChecklistItemClick(item);
                  }}
                >
                  <div className="sidebar-customer-checklist-item">
                    <div className="sidebar-customer-checklist-item-status">
                      <CustomSvg
                        colors={{
                          fill: item?.isCompleted
                            ? 'var(--secondary-green-p-g6)'
                            : activeChecklistItemIndex === item?.order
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
                        item?.isCompleted ||
                        activeChecklistItemIndex === item?.order
                          ? 'semibold'
                          : 'regular'
                      }`}
                      style={{
                        color:
                          activeChecklistItemIndex === item?.order
                            ? '#32A7E8'
                            : '#595959',
                      }}
                    >
                      {item?.title}
                    </span>
                    {activeChecklistItemIndex === item?.order && (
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
                </div>
              ))}
            </div>
          </AccordionDetails>
        </Accordion>
      </div>
    </div>
  );
};
