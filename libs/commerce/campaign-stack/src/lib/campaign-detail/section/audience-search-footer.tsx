import React from 'react';
import { globalStyles } from '@zonofi/shared';
import { DualButton, GetString } from '@zonofi/zo-components';
import _ from 'lodash';

interface AudienceSearchFooterProps {
  selectedIds: string[];
  setSelectedIds: (va: string[]) => void;
  searchAddAudiences: () => void;
  assignedAudienceIds: string[];
  isMappingLoading: boolean;
  audienceType:
    | 'Routes'
    | 'Customers'
    | 'Dynamic Algo'
    | 'Dynamic Rule'
    | 'Segments'
    | 'Life Cycles';
}

export const AudienceSearchFooter: React.FC<AudienceSearchFooterProps> = ({
  selectedIds,
  setSelectedIds,
  searchAddAudiences,
  isMappingLoading,
  assignedAudienceIds,
  audienceType,
}) => {
  const isContinueDisabled = _.isEmpty(selectedIds);
  const newAudienceIds = selectedIds?.filter(
    (id) => !assignedAudienceIds?.includes(id)
  );
  return (
    <div className="search-select-audience-drawer-footer">
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
        }}
      >
        <GetString
          text={`${newAudienceIds?.length} ${audienceType} Selected`}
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
            searchAddAudiences();
          },
          disabled: isContinueDisabled,
          backgroundColor: isContinueDisabled ? '#999' : '#32A7E8',
          borderRadius: '4px',
          height: '43px',
          isLoading: isMappingLoading,
          loadingText: `Mapping ${audienceType}...`,
          showArrow: true,
        }}
      />
    </div>
  );
};
