import React, { useState } from 'react';
import { CustomPopUp, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { DualButton, GetString } from '@zonofi/zo-components';
import _ from 'lodash';
import './groups-footer.scss';
import GroupSelect from '../group-select/group-select';
import { CustomerGroupType, FolderItem } from '@zonofi/seller-rtk-store';
import { extractGroupIds } from '../create-group-drawer/create-group-drawer';

interface GroupsFooterProps {
  selectedIds: string[];
  setSelectedIds: (va: string[]) => void;
  removeCustomers: () => void;
  options: FolderItem[];
  showMoveAction: boolean;
  setToGroupId: React.Dispatch<React.SetStateAction<string>>;
  toGroupId: string;
  onMoveGroupMembers: (payload: {
    toGroupId: string;
    customerIds: string[];
  }) => void;
  selectedGroupId: string;
  isAutomatic: boolean;
}

export const extractDisabledGroupIds = (
  folders: FolderItem[],
  isAutomatic: boolean
): string[] => {
  const groupIds: string[] = [];

  const traverse = (folderList: FolderItem[]): void => {
    folderList.forEach((folder) => {
      if (folder.customerGroups?.length) {
        groupIds.push(
          ...folder.customerGroups
            .filter((g) => (isAutomatic ? !g.isAutomatic : g.isAutomatic))
            ?.map((h) => h?.id)
        );
      }
      if (folder.subFolders?.length) {
        traverse(folder.subFolders);
      }
    });
  };

  traverse(folders);
  return groupIds;
};

export const GroupsFooter: React.FC<GroupsFooterProps> = ({
  selectedIds,
  removeCustomers,
  setSelectedIds,
  options,
  showMoveAction,
  setToGroupId,
  toGroupId,
  onMoveGroupMembers,
  selectedGroupId,
  isAutomatic,
}) => {
  const [popupHover, setPoppupHover] = useState(false);
  const isContinueDisabled = _.isEmpty(selectedIds);

  const disabledGroupIds = extractDisabledGroupIds(options, isAutomatic);

  return (
    <div className="groups-module-footer">
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        <GetString
          text={`${selectedIds?.length} Customers Selected`}
          fontColor="#fff"
          fontSize="14px"
        />
        {selectedIds?.length > 0 ? (
          <div
            onClick={() => {
              setSelectedIds([]);
            }}
            style={{ ...globalStyles.mL16, cursor: 'ponter' }}
          >
            <GetString
              text={'Clear Selection'}
              fontColor="#DD360C"
              fontSize="14px"
              fontStyle="regular"
              style={{
                cursor: 'pointer',
              }}
            />
          </div>
        ) : null}
      </div>

      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
          gap: 1,
        }}
      >
        {showMoveAction && !isAutomatic && (
          <CustomPopUp
            icon={
              <DualButton
                primary={{
                  text: 'Move To',
                  onClick: () => {
                    setPoppupHover((prev) => !prev);
                  },
                  endIcon: (
                    <img
                      src={SHARED_SVGS.ArrowDownWhite}
                      alt=""
                      style={{
                        marginLeft: 4,
                        transition: 'transform 0.3s ease',
                        transform: popupHover
                          ? 'rotate(180deg)'
                          : 'rotate(0deg)',
                      }}
                    />
                  ),
                  disabled: false,
                  backgroundColor: '#32A7E8',
                  borderRadius: '4px',
                  height: '43px',
                  width: '',
                  fontColor: '#fff',
                  isLoading: false,
                  loadingText: '',
                  showArrow: false,
                  styles: {
                    marginRight: '16px',
                  },
                }}
              />
            }
            open={popupHover}
            event="click"
            arrow={false}
            onOpen={() => setPoppupHover(true)}
            onClose={() => setPoppupHover(false)}
            contentStyles={{ height: 520, overflow: 'hidden', bottom: 40 }}
            topContainerStyles={{ overflow: 'visible' }}
            position={['top center', 'top right', 'top left']}
            content={
              <GroupSelect
                options={options}
                selectedId={toGroupId}
                existedIds={[selectedGroupId, ...disabledGroupIds]}
                onSelect={(groupId: string, groupName: string) => {
                  onMoveGroupMembers({
                    customerIds: selectedIds,
                    toGroupId: groupId,
                  });
                  setToGroupId(groupId);
                  setPoppupHover(false);
                }}
              />
            }
          />
        )}

        <DualButton
          primary={{
            text: 'Remove',
            onClick: () => {
              removeCustomers();
            },
            icon: (
              <img
                src={SHARED_SVGS.TrashIcon}
                style={{ marginRight: 4 }}
                alt=""
              />
            ),
            disabled: false,
            backgroundColor: '#FCEBE7',
            borderRadius: '4px',
            height: '43px',
            fontColor: '#DD360C',
            isLoading: false,
            loadingText: '',
            showArrow: false,
            styles: {
              marginRight: '40px',
            },
          }}
        />
      </div>
    </div>
  );
};
