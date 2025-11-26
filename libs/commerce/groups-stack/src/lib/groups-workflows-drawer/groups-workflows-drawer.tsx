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
import {
  CustomerGroupType,
  FolderItem,
  TransitionRuleType,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

interface GroupsWorkflowsDrawerProps {
  openWorkflowDrawer: boolean;
  onCloseDrawer: () => void;
  folders: FolderItem[];
  customerGroupId?: string;
  setCreateGroupDrawerState: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      type: CustomerGroupType;
      groupId: string;
      isEdit: boolean;
    }>
  >;
}

export const GroupsWorkflowsDrawer: React.FC<GroupsWorkflowsDrawerProps> = ({
  openWorkflowDrawer,
  onCloseDrawer,
  folders,
  customerGroupId,
  setCreateGroupDrawerState,
}) => {
  const {
    workflowData,
    onUpdateGroupTransition,
    transitionHover,
    setTransitionHover,
  } = useGroupsWorkflows({
    openWorkflowDrawer,
    customerGroupId,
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
        <span
          className="emoji-char"
          style={{ fontSize: fontSize, height: '14px', marginLeft: '6px' }}
        >
          {emoji}
        </span>
        <GetString
          text={text}
          fontSize={fontSize}
          style={{
            width: 'max-content',
            maxWidth: '110px',
            marginRight: isShowCloseIcon ? '4px' : '6px',
          }}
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
              ...(isShowCloseIcon && { marginRight: '6px' }),
            }}
            height={16}
            width={16}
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
        onCloseDrawer();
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
          {/* <GetString
            text={`Workflow Description`}
            fontSize="14px"
            fontColor="#8C8C8C"
          /> */}
        </div>

        <CustomSvg
          svg={SHARED_SVGS.CloseIconNewComp}
          colors={{
            fill: '#262626',
          }}
          className={`group-workflow-drawer-close-button`}
          onClick={() => {
            onCloseDrawer();
          }}
        />
      </div>

      {workflowData?.isLoading ? (
        <div className="group-workflow-panel">
          <TableSkeleton columnCount={1} rowCount={5} />
        </div>
      ) : (
        <div style={{ overflowY: 'scroll' }}>
          {workflowData?.data?.map((item, index) => (
            <div
              className="group-workflow-panel"
              style={{
                backgroundColor:
                  transitionHover.id === item?.id && transitionHover.open
                    ? '#EBF6FD'
                    : '#fff',
              }}
            >
              <div style={{ minWidth: 150 }}>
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
                        ruleType: item?.ruleType,
                      });
                    }
                  )
                )}
                {item?.transitionName && !_.isEmpty(item?.transitionName)
                  ? getChip(
                      item?.transitionName,
                      item?.transitionName === 'None' ? '🚫' : '✅',
                      '12px'
                    )
                  : null}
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
                  contentStyles={{
                    overflow: 'hidden',
                    height: 494,
                    width: 300,
                  }}
                  open={transitionHover.id === item?.id && transitionHover.open}
                  event="click"
                  arrow={false}
                  onOpen={() =>
                    setTransitionHover({ id: item?.id, open: true })
                  }
                  onClose={() => setTransitionHover({ id: '', open: false })}
                  content={
                    <GroupSelect
                      options={folders}
                      existedIds={
                        item?.toGroups?.length > 0
                          ? [...item?.toGroups?.map((x) => x?.id), item?.id]
                          : [item?.id]
                      }
                      selectedId={item?.toGroups?.[0]?.id}
                      fromCreateGroup={true}
                      showRoot={false}
                      onCreate={() => {
                        setCreateGroupDrawerState({
                          type: 'CUSTOMER_LIFE_CYCLE',
                          isEdit: true,
                          groupId: '',
                          open: true,
                        });
                        setTransitionHover({ id: '', open: false });
                      }}
                      onSelect={(groupId: string, groupName: string) => {
                        const groupIds =
                          item?.toGroups?.map((x) => x?.id) ?? [];
                        onUpdateGroupTransition({
                          transitionId: item?.id,
                          toGroupIds:
                            groupId && !_.isEmpty(groupId)
                              ? [...groupIds, groupId]
                              : groupIds,
                          ruleType: groupName as TransitionRuleType,
                        });

                        setTransitionHover({ id: '', open: false });
                      }}
                    />
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </Drawer>
  );
};
