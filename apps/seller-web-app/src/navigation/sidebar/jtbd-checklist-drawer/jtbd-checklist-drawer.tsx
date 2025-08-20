import React from 'react';
import './jtbd-checklist-drawer.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { useJTBDChecklistDrawer } from '../helpers/use-jtbd-checklist-drawer';
import {
  JTBDSidebarHeader,
  JTBDSidebarCheckList,
  JTBDPreviewFlowCard,
} from '@zonofi/seller-tour-stack';

export const JTBDChecklistDrawer: React.FC = () => {
  const {
    expandedIndexes,
    goToHome,
    handleChange,
    handleClose,
    handleItemClick,
    jtbdData,
  } = useJTBDChecklistDrawer();

  return (
    <div className="jtbd-checklist-drawer-container">
      <div className="jtbd-checklist-drawer-top-bar" />

      <JTBDSidebarHeader handleClose={handleClose} heading={jtbdData?.title} />

      <div className="jtbd-checklist-drawer-content">
        <div className="jtbd-checklist-drawer-steps primary-font-semibold">
          {jtbdData?.groups?.map((item) => (
            <JTBDSidebarCheckList
              checklistData={item}
              expandedIndexes={expandedIndexes}
              handleChange={handleChange}
              handleItemClick={handleItemClick}
            />
          ))}
          <JTBDPreviewFlowCard />
        </div>

        <ZoButton
          className="jtbd-checklist-drawer-go-home primary-font-semibold"
          onClick={goToHome}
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
