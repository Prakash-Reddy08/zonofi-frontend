import React from 'react';
import { Drawer } from '@mui/material';
import { GetString } from '@zonofi/zo-components';
import {
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
import './groups-workflows-drawer.scss';
import { useGroupsWorkflows } from './hooks/use-groups-workflows-drawer';

interface GroupsWorkflowsDrawerProps {
  openWorkflowDrawer: boolean;
  setOpenWorkflowDrawer: React.Dispatch<React.SetStateAction<boolean>>;
}

export const GroupsWorkflowsDrawer: React.FC<GroupsWorkflowsDrawerProps> = ({
  openWorkflowDrawer,
  setOpenWorkflowDrawer,
}) => {
  const { workflowData, onUpdateGroupTransition } = useGroupsWorkflows({
    openWorkflowDrawer,
  });
  const getChip = (
    text: string,
    emoji: string,
    fontSize: string,
    isShowCloseIcon?: boolean,
    onClose?: () => void
  ) => {
    return (
      <div className="group-workflow-chip">
        <span className="emoji-char">{emoji}</span>
        <GetString
          text={text}
          fontSize={fontSize}
          style={{ width: 'max-content' }}
        />
        {isShowCloseIcon && (
          <CustomSvg
            svg={SHARED_SVGS.CloseIconNewComp}
            colors={{
              fill: '#595959',
            }}
            style={{
              ...globalStyles.mL4,
            }}
            height={14}
            width={14}
            onClick={() => {
              onClose && onClose();
            }}
          />
        )}
      </div>
    );
  };
  return (
    <Drawer
      open={openWorkflowDrawer}
      onClose={() => {
        setOpenWorkflowDrawer(false);
      }}
      anchor="right"
      PaperProps={{
        sx: {
          width: '45%',
          height: '100vh',
          overflow: 'hidden',
          zIndex: 999999,
          backgroundColor: '#ecf0f4',
        },
      }}
    >
      <div className="group-workflow-header">
        <div style={{ ...globalStyles.flexRow, ...globalStyles.flexColumn }}>
          <GetString
            text={`Customer Life Cycle Workflows`}
            fontStyle="semibold"
            fontSize="14px"
          />
          <GetString
            text={`Workflow Description`}
            fontSize="14px"
            fontColor="#8C8C8C"
          />
        </div>

        <CustomSvg
          svg={SHARED_SVGS.CloseIconNewComp}
          colors={{
            fill: '#262626',
          }}
          className={`group-workflow-drawer-close-button`}
          onClick={() => {
            setOpenWorkflowDrawer(false);
          }}
        />
      </div>

      {workflowData?.isLoading ? (
        <div className="group-workflow-panel">
          <TableSkeleton columnCount={1} rowCount={5} />
        </div>
      ) : (
        workflowData?.data?.map((item) => (
          <div className="group-workflow-panel">
            <div style={{ width: 120 }}>
              {getChip(item?.customerGroup, item?.emojiId, '16px')}
            </div>
            <img
              src={SHARED_SVGS.RightArrowBlack}
              alt=""
              style={{
                ...globalStyles.mL24,
                ...globalStyles.mR24,
                height: 14,
                width: 14,
              }}
            />
            <div className="group-workflow-chips-container">
              {item?.toGroups?.map((chip) =>
                getChip(
                  chip?.customerGroup,
                  chip?.emojiId,
                  '12px',
                  true,
                  () => {
                    const newGroupIds = item?.toGroups
                      ?.map((x) => x?.id)
                      ?.filter((y) => y !== chip?.id);
                    onUpdateGroupTransition({
                      toGroupIds: newGroupIds,
                      transitionId: item?.id,
                    });
                  }
                )
              )}
            </div>
          </div>
        ))
      )}
    </Drawer>
  );
};
