import React from 'react';
import './sidebar-product-checklist.scss';
import { Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { CustomSvg, SHARED_SVGS, SpotlightCard } from '@zonofi/shared';
import { SidebarChecklistProps } from '../types';
import {
  getActiveChecklistItemIndex,
  getActiveTourModuleIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const SidebarProductChecklist: React.FC<SidebarChecklistProps> = ({
  expanded,
  isChecklistCompleted,
  handleChange,
  checklistData,
  handleChecklistItemClick,
}) => {
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const activeTourModuleIndex = useAppSelector(getActiveTourModuleIndex);
  return expanded !== 'panel2' ? (
    <div
      className="sidebar-product-checklist-container"
      style={{
        padding: isChecklistCompleted(2) ? '2px' : 0,
        background: isChecklistCompleted(2)
          ? 'linear-gradient(140.86deg,#8c3cff -1.16%,#32a7e8 27.59%,#2abb7f 50.59%,#0067ff 76.72%,#000000 103.37%)'
          : 'transparent',
      }}
    >
      <SpotlightCard
        className={`primary-font-semibold ${
          isChecklistCompleted(2) ? 'card-spotlight-completed' : ''
        }`}
        spotlightColor={`rgba(214, 228, 230, 0.6)`}
      >
        <div
          className="sidebar-product-checklist-card-wrapper"
          style={{
            padding: isChecklistCompleted(2) ? '2px' : '0px',
          }}
        >
          <Accordion
            expanded={false}
            onChange={handleChange('panel2')}
            className="sidebar-product-checklist-accordion"
            sx={{
              background: 'transparent',
            }}
          >
            <AccordionSummary
              className="sidebar-product-checklist-summary"
              expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
            >
              <div className="sidebar-product-checklist-summary-content">
                {isChecklistCompleted(2) && (
                  <span className="primary-font-semibold sidebar-product-checklist-step-tag">
                    STEP 2 - COMPLETED
                  </span>
                )}
                <div className="sidebar-product-checklist-title-row">
                  <SHARED_SVGS.ManageCatalogueComp width={22} height={22} />
                  <span className="primary-font-semibold sidebar-product-checklist-title-text-white">
                    Manage Catalogue
                  </span>
                </div>
              </div>
            </AccordionSummary>
          </Accordion>
        </div>
      </SpotlightCard>
    </div>
  ) : (
    <div className="sidebar-product-checklist-border">
      <div className="sidebar-product-checklist-card-wrapper">
        <Accordion
          className="sidebar-product-checklist-accordion"
          expanded={true}
          onChange={handleChange('panel2')}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
            className="sidebar-product-checklist-summary"
          >
            <div className="sidebar-product-checklist-summary-content">
              {expanded === 'panel2' && (
                <span className="primary-font-semibold sidebar-product-checklist-step-tag">
                  STEP 2{' '}
                  {`${
                    isChecklistCompleted(2)
                      ? ' - COMPLETED'
                      : activeTourModuleIndex === 1
                        ? ' - IN PROGRESS'
                        : ''
                  }`}
                </span>
              )}
              <div className="sidebar-product-checklist-title-row">
                <SHARED_SVGS.ManageCatalogueComp width={22} height={22} />
                <span className="primary-font-semibold sidebar-product-checklist-title-text">
                  Manage Catalogue
                </span>
              </div>
              {expanded === 'panel2' && (
                <div className="sidebar-product-checklist-divider" />
              )}
            </div>
          </AccordionSummary>
          <AccordionDetails className="sidebar-product-checklist-details">
            <div className="primary-font-semibold sidebar-product-checklist-items-container">
              {checklistData?.slice(3, 6)?.map((item) => (
                <div
                  key={item?.id}
                  className="sidebar-product-checklist-item-container"
                  onClick={() => {
                    handleChecklistItemClick(item);
                  }}
                >
                  <div className="sidebar-product-checklist-item">
                    <div className="sidebar-product-checklist-item-status">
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
                      <div className="sidebar-product-checklist-item-active">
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
