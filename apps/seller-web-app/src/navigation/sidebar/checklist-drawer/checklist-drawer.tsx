import React from 'react';
import './checklist-drawer-sidebar.scss';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import {
  SidebarCampaignChecklist,
  SidebarCustomerChecklist,
  SidebarProductChecklist,
  SidebarTourHeader,
} from '@zonofi/seller-tour-stack';
import { useChecklistDrawer } from '../helpers/use-checklist-drawer';
import { dispatch, updateIsTourActive } from '@zonofi/seller-rtk-store';

export const ChecklistDrawer: React.FC = () => {
  const {
    expanded,
    completed,
    navigate,
    checklistData,
    handleClose,
    handleChange,
    isChecklistCompleted,
    handleChecklistItemClick,
  } = useChecklistDrawer();

  return (
    <div className="checklist-drawer-container">
      <div className="checklist-drawer-top-bar" />

      <SidebarTourHeader completed={completed} handleClose={handleClose} />

      <div className="checklist-drawer-content">
        <div className="checklist-drawer-steps primary-font-semibold">
          <SidebarCustomerChecklist
            expanded={expanded}
            checklistData={checklistData}
            isChecklistCompleted={isChecklistCompleted}
            handleChange={handleChange}
            handleChecklistItemClick={handleChecklistItemClick}
          />

          <SidebarProductChecklist
            expanded={expanded}
            checklistData={checklistData}
            isChecklistCompleted={isChecklistCompleted}
            handleChange={handleChange}
            handleChecklistItemClick={handleChecklistItemClick}
          />

          {/* <SidebarWABAChecklist
            expanded={expanded}
            checklistData={checklistData}
            isChecklistCompleted={isChecklistCompleted}
            handleChange={handleChange}
            handleChecklistItemClick={handleChecklistItemClick}
          /> */}

          <SidebarCampaignChecklist
            expanded={expanded}
            checklistData={checklistData}
            isChecklistCompleted={isChecklistCompleted}
            handleChange={handleChange}
            handleChecklistItemClick={handleChecklistItemClick}
          />
        </div>

        <ZoButton
          className="checklist-drawer-go-home primary-font-semibold"
          onClick={() => {
            navigate(ALL_ROUTES.WELCOME_PAGE.path);
            dispatch(updateIsTourActive(false));
          }}
          isLoading={false}
          disabled={false}
          startIcon={<SHARED_SVGS.HomeComp width={20} height={20} />}
          label={'Go to Home'}
          size="small"
        />
      </div>
    </div>
  );
};
