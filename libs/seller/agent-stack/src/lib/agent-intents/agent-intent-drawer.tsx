import { Drawer } from '@mui/material';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import { IntentListType } from './interface';

interface AgentIntentDrawer {
  drawerState: boolean;
  setDrawerState: (state: boolean) => void;
  inputList: IntentListType;
}
export const AgentIntentsDrawer = ({
  drawerState,
  setDrawerState,
  inputList,
}: AgentIntentDrawer) => {
  return (
    <Drawer
      open={drawerState}
      onClose={() => {
        setDrawerState(false);
      }}
      anchor="right"
      PaperProps={{
        sx: {
          backgroundColor: '#ECF0F4',
          width: '35%',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
    >
      <div className="agent-intents-drawer">
        <div className="agent-intents-drawer-header">
          <div className="agent-intents-drawer-header-item">
            <span className="primary-font-semibold"> Intent Details</span>
            <CustomSvg
              svg={SHARED_SVGS.CloseIconNewComp}
              colors={{
                fill: '#000',
              }}
              style={{ cursor: 'pointer' }}
              onClick={() => setDrawerState(false)}
            />
          </div>
        </div>
        <div className="agent-intents-drawer-body">
          <div className="agent-intents-drawer-body-container">
            <div className="agent-intents-drawer-body-container-each">
              <span className="agent-intents-drawer-body-container-each-title primary-font-regular">
                Intent Name
              </span>
              <span className="agent-intents-drawer-body-container-each-prompt primary-font-semibold">
                {inputList?.title}
              </span>
            </div>
            <div className="agent-intents-drawer-body-container-each">
              <span className="agent-intents-drawer-body-container-each-title primary-font-regular">
                Intent Prompt
              </span>
              <span className="agent-intents-drawer-body-container-each-prompt primary-font-semibold">
                {inputList?.description}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Drawer>
  );
};
