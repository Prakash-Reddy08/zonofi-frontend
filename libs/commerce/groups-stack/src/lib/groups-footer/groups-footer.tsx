import React, { useState } from 'react';
import { CustomPopUp, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { DualButton, GetString } from '@zonofi/zo-components';
import _ from 'lodash';
import './groups-footer.scss';
import GroupSelect from '../group-select/group-select';
import { CustomerGroupType, FolderItem } from '@zonofi/seller-rtk-store';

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
}

export const GroupsFooter: React.FC<GroupsFooterProps> = ({
  selectedIds,
  removeCustomers,
  setSelectedIds,
  options,
  showMoveAction,
  setToGroupId,
  toGroupId,
  onMoveGroupMembers,
}) => {
  const [popupHover, setPoppupHover] = useState(false);
  const isContinueDisabled = _.isEmpty(selectedIds);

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
        {showMoveAction && (
          <CustomPopUp
            icon={
              <DualButton
                primary={{
                  text: 'Move To',
                  onClick: () => {},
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
            contentStyles={{ height: 390, overflow: 'hidden', bottom: 0 }}
            topContainerStyles={{ overflow: 'visible' }}
            position={['top center', 'top right', 'top left']}
            content={
              <GroupSelect
                options={options}
                selectedId={toGroupId}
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
            icon: <img src={SHARED_SVGS.TrashIcon} alt="" />,
            disabled: false,
            backgroundColor: '#FCEBE7',
            borderRadius: '4px',
            height: '43px',
            fontColor: '#DD360C',
            isLoading: false,
            loadingText: '',
            showArrow: false,
            styles: {
              marginRight: '50px',
            },
          }}
        />
      </div>
    </div>
  );
};
