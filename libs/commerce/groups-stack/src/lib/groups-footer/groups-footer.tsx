import React from 'react';
import {  globalStyles } from '@zonofi/shared';
import { DualButton, GetString, } from '@zonofi/zo-components';
import _ from 'lodash';
import './groups-footer.scss'

interface GroupsFooterProps {
  selectedIds: string[];
  setSelectedIds: (va: string[]) => void;
  removeCustomers: () => void;

}

export const GroupsFooter: React.FC<GroupsFooterProps> = ({
  selectedIds,
  removeCustomers,
  setSelectedIds,
}) => {
  const isContinueDisabled = _.isEmpty(selectedIds);
  return (
    <div className="groups-module-footer">
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        <GetString
          text={`${selectedIds?.length} Customers Selected`}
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
          text: 'Remove',
          onClick: () => {
            removeCustomers();
          },
          disabled: false,
          backgroundColor: '#FCEBE7',
          borderRadius: '4px',
          height: '43px',
          fontColor: '#DD360C',
          isLoading: false,
          loadingText: '',
          showArrow: false,
          styles: {
            marginRight: '50px'
          }
        }}
      />
    </div>
  );
};
