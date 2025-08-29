import React from 'react';
import { Drawer } from '@mui/material';
import { GetString } from '@zonofi/zo-components';
import {
  CustomPopUp,
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
import './groups-workflows-drawer.scss';
import { Button } from '@mui/material';
import { useGroupsWorkflows } from './hooks/use-groups-workflows-drawer';
import { GroupSelect } from '../group-select/group-select';
import { FolderItem } from '@zonofi/seller-rtk-store';

interface GroupsWorkflowsDrawerProps {
  openWorkflowDrawer: boolean;
  setOpenWorkflowDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  folders: FolderItem[];
}

export const GroupsWorkflowsDrawer: React.FC<GroupsWorkflowsDrawerProps> = ({
  openWorkflowDrawer,
  setOpenWorkflowDrawer,
  folders,
}) => {
  const {
    workflowData,
    onUpdateGroupTransition,
    transitionHover,
    setTransitionHover,
  } = useGroupsWorkflows({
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
        <span className="emoji-char" style={{ fontSize: fontSize }}>
          {emoji}
        </span>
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
              cursor: 'pointer',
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
        workflowData?.data?.map((item, index) => (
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
              <CustomPopUp
                icon={
                  <Button
                    startIcon={
                      <img
                        src={SHARED_SVGS.PlusOutineWhite}
                        alt=""
                        width={14}
                        height={14}
                      />
                    }
                    onClick={() => {}}
                    sx={{
                      color: '#fff',
                      textTransform: 'none',
                      backgroundColor: '#32A7E8',
                      borderColor: '#A7D9F5',
                      borderRadius: '50px',
                      width: '63px',
                      height: '28px',
                      '&:hover': {
                        backgroundColor: '#32A7E8',
                        borderColor: '#A7D9F5',
                      },
                      fontSize: {
                        xs: 14,
                        sm: 14,
                        md: 14,
                        lg: 14,
                        xl: 16,
                      },
                    }}
                  >
                    <span
                      className="primary-font-semibold"
                      style={globalStyles.font12}
                    >
                      Add
                    </span>
                  </Button>
                }
                open={transitionHover.id === item?.id && transitionHover.open}
                event="click"
                arrow={false}
                onOpen={() => setTransitionHover({ id: item?.id, open: true })}
                onClose={() => setTransitionHover({ id: '', open: false })}
                content={
                  <GroupSelect
                    options={folders}
                    existedIds={item?.toGroups?.map((x) => x?.id) ?? []}
                    selectedId={item?.toGroups?.[0]?.id}
                    onSelect={(groupId: string, groupName: string) => {
                      const groupIds = item?.toGroups?.map((x) => x?.id) ?? [];
                      onUpdateGroupTransition({
                        transitionId: item?.id,
                        toGroupIds: [...groupIds, groupId],
                      });
                      setTransitionHover({ id: '', open: false });
                    }}
                  />
                }
              />
            </div>
          </div>
        ))
      )}
    </Drawer>
  );
};
