import React from 'react';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { DualButton, GetString, ZoSelect } from '@zonofi/zo-components';
import _ from 'lodash';

interface CfaSearchFooterProps {
  selectedIds: string[];
  setSelectedIds: (va: string[]) => void;
  searchAddcfa: () => void;
  assignedcfaIds: string[];
  isMappingLoading: boolean;
}

export const CfaSearchFooter: React.FC<CfaSearchFooterProps> = ({
  selectedIds,
  searchAddcfa,
  setSelectedIds,
  isMappingLoading,
  assignedcfaIds,
}) => {
  const isContinueDisabled = _.isEmpty(selectedIds);
  const newcfaIds = selectedIds?.filter((id) => !assignedcfaIds?.includes(id));
  return (
    <div className="search-select-cfa-drawer-footer">
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        <GetString
          text={`${newcfaIds?.length} cfa's selected`}
          fontColor="#fff"
          fontSize="12px"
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
      <DualButton
        primary={{
          text: 'Add to campaign',
          onClick: () => {
            searchAddcfa();
          },
          disabled: isMappingLoading || isContinueDisabled ? true : false,
          backgroundColor: isContinueDisabled ? '#999' : '#32A7E8',
          borderRadius: '4px',
          height: '43px',
          isLoading: isMappingLoading,
          loadingText: `Mapping cfa's...`,
          showArrow: true,
        }}
      />
    </div>
  );
};
