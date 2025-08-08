import React from 'react';
import { globalStyles } from '@zonofi/shared';
import { DualButton, GetString } from '@zonofi/zo-components';
import _ from 'lodash';

interface TeamMemberSearchFooterProps {
  selectedIds: string[];
  setSelectedIds: (va: string[]) => void;
  searchAddTeamMembers: () => void;
  assignedTeamMemberIds: string[];
  isMappingLoading: boolean;
}

export const TeamMemberSearchFooter: React.FC<TeamMemberSearchFooterProps> = ({
  selectedIds,
  setSelectedIds,
  searchAddTeamMembers,
  isMappingLoading,
  assignedTeamMemberIds,
}) => {
  const isContinueDisabled = _.isEmpty(selectedIds);
  const newTeamMemberIds = selectedIds?.filter(
    (id) => !assignedTeamMemberIds?.includes(id)
  );
  return (
    <div className="search-select-customer-drawer-footer">
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
        }}
      >
        <GetString
          text={`${newTeamMemberIds?.length} TeamMembers Selected`}
          fontColor="#fff"
          fontSize="12px"
        />
        {selectedIds?.length > 0 ? (
          <div
            onClick={() => {
              setSelectedIds([]);
            }}
            style={{ cursor: 'ponter', ...globalStyles.mL16 }}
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
      <DualButton
        primary={{
          text: 'Assign',
          onClick: () => {
            searchAddTeamMembers();
          },
          disabled: isContinueDisabled,
          backgroundColor: isContinueDisabled ? '#999' : '#32A7E8',
          borderRadius: '4px',
          height: '43px',
          isLoading: isMappingLoading,
          loadingText: 'Mapping TeamMembers...',
          showArrow: true,
        }}
      />
    </div>
  );
};
