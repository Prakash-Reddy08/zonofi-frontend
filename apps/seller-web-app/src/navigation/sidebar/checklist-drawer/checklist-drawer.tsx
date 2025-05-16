import React from 'react';
import './checklist-drawer-sidebar.scss';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import {
  SidebarCampaignChecklist,
  SidebarCustomerChecklist,
  SidebarProductChecklist,
  SidebarTourHeader,
  SidebarWABAChecklist,
} from '@zonofi/seller-tour-stack';
import { useChecklistDrawer } from '../helpers/use-checklist-drawer';
// import { styled } from '@mui/material/styles';

export const ChecklistDrawer: React.FC = () => {
  const {
    expanded,
    completed,
    navigate,
    checklistData,
    handleClose,
    handleChange,
    getChecklistItemCompletionStatus,
    getActiveChecklistItem,
    handleChecklistItemClick,
  } = useChecklistDrawer();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '246px',
        height: '100vh',
        position: 'relative',
        zIndex: 0,
        background: '#E6F0FF',
        border: '1px solid #D9D9D9',
        borderTop: 'none',
        borderLeft: 'none',
      }}
    >
      <div
        style={{
          width: '100%',
          top: 0,
          position: 'absolute',
          height: '8px',
          zIndex: 5,
          background:
            'linear-gradient(90deg, #8C3CFF -0.88%, #32A7E8 24.28%, #2ABB7F 49.35%, #0067FF 74.08%, #262626 99.16%)',
        }}
      />
      {/* Header */}
      <SidebarTourHeader completed={completed} handleClose={handleClose} />

      {/* Steps Content */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flex: 1,
          overflow: 'auto',
          padding: '12px',
          paddingTop: '16px',
          boxSizing: 'border-box',
          width: '100%',
          background:
            'linear-gradient(180deg, #132C45 25.96%, #002E73 120.01%)',
        }}
      >
        <div
          className="primary-font-semibold"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            width: '100%',
          }}
        >
          {/* Step 1 */}
          <SidebarCustomerChecklist
            expanded={expanded}
            getChecklistItemCompletionStatus={getChecklistItemCompletionStatus}
            handleChange={handleChange}
            updatedCachedChecklistItems={checklistData}
            handleChecklistItemClick={handleChecklistItemClick}
            getActiveChecklistItem={getActiveChecklistItem}
          />
          {/* </div> */}

          {/* Step 2 */}
          <SidebarProductChecklist
            expanded={expanded}
            getChecklistItemCompletionStatus={getChecklistItemCompletionStatus}
            handleChange={handleChange}
            updatedCachedChecklistItems={checklistData}
            handleChecklistItemClick={handleChecklistItemClick}
            getActiveChecklistItem={getActiveChecklistItem}
          />

          {/* Step 3 */}
          <SidebarWABAChecklist
            expanded={expanded}
            getChecklistItemCompletionStatus={getChecklistItemCompletionStatus}
            handleChange={handleChange}
            updatedCachedChecklistItems={checklistData}
            handleChecklistItemClick={handleChecklistItemClick}
            getActiveChecklistItem={getActiveChecklistItem}
          />

          {/* Step 4 */}
          <SidebarCampaignChecklist
            expanded={expanded}
            getChecklistItemCompletionStatus={getChecklistItemCompletionStatus}
            handleChange={handleChange}
            updatedCachedChecklistItems={checklistData}
            handleChecklistItemClick={handleChecklistItemClick}
            getActiveChecklistItem={getActiveChecklistItem}
          />
        </div>
        {/* Footer */}
        <ZoButton
          className="primary-font-semibold go-to-home-button"
          onClick={() => {
            navigate(ALL_ROUTES.HOME_PAGE.path);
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
