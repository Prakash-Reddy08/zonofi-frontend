import React from 'react';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { DualButton, GetString, ZoSelect } from '@zonofi/zo-components';
import _ from 'lodash';

interface CustomerUploadFooterProps {
  onChange: (key: string, val: any) => void;
  selectedColumn: {
    fileCoumn: string;
    dbColumn: string;
  };
  fileCoumn: {
    field: string;
    label: string;
  }[];
  dbColumn: {
    field: string;
    label: string;
  }[];
  mapCustomers: () => void;
  isMappingLoading: boolean;
}

export const CustomerUploadFooter: React.FC<CustomerUploadFooterProps> = ({
  onChange,
  selectedColumn,
  fileCoumn,
  dbColumn,
  mapCustomers,
  isMappingLoading,
}) => {
  const isContinueDisabled =
    _.isEmpty(selectedColumn?.dbColumn) || _.isEmpty(selectedColumn?.fileCoumn);
  return (
    <div className="campaign-customer-upload-drawer-footer">
      <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
        <GetString
          text={
            'Select a column from file and select a column of ZoTok to map the customer data'
          }
          fontColor="#fff"
          fontSize="14px"
        />
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
            ...globalStyles.mT12,
          }}
        >
          <ZoSelect
            title=""
            value={selectedColumn?.fileCoumn}
            options={fileCoumn?.map((x) => ({
              label: x?.label,
              value: x?.field,
            }))}
            placeholder="File Column"
            onSelectValue={(value) => {
              onChange('fileCoumn', value);
            }}
            singleSelect={true}
            required={true}
            disabled={false}
            customInputStyle={{
              backgroundColor: '#fff',
              minWidth: '232px',
              maxWidth: '232px',
              color: '#8C8C8C',
              fontSize: '14px',
            }}
            selectInputStyle={{
              paddingLeft: '0px',
            }}
            startAdornment={
              <div
                style={{
                  display: 'flex',
                  ...globalStyles.flexRowAlCenter,
                }}
              >
                <img
                  src={SHARED_SVGS.ColumnIcon}
                  style={{ width: 20, height: 18, ...globalStyles.mR4 }}
                />
                <div
                  style={{
                    backgroundColor: '#D9D9D9',
                    height: 20,
                    width: 1.4,
                  }}
                />
              </div>
            }
          />
          <div
            style={{
              ...globalStyles.mR14,
              ...globalStyles.mL14,
              ...globalStyles.mB12,
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS?.Right}
              colors={{
                fill: '#fff',
              }}
            />
          </div>

          <ZoSelect
            title=""
            value={
              dbColumn?.find((x) => x?.field === selectedColumn?.dbColumn)
                ?.label
            }
            options={dbColumn?.map((x) => ({
              label: x?.label,
              value: x?.field,
            }))}
            placeholder="Zotok Column"
            onSelectValue={(value) => {
              dbColumn;
              onChange('dbColumn', value);
            }}
            singleSelect={true}
            required={true}
            disabled={false}
            customInputStyle={{
              backgroundColor: '#fff',
              minWidth: '232px',
              maxWidth: '232px',
              color: '#8C8C8C',
              fontSize: '14px',
            }}
            selectInputStyle={{
              paddingLeft: '0px',
            }}
            startAdornment={
              <div
                style={{
                  display: 'flex',
                  ...globalStyles.flexRowAlCenter,
                }}
              >
                <img
                  src={SHARED_SVGS.ColumnIcon}
                  style={{ width: 20, height: 18, ...globalStyles.mR4 }}
                />
                <div
                  style={{
                    backgroundColor: '#D9D9D9',
                    height: 20,
                    width: 1.4,
                  }}
                />
              </div>
            }
          />
        </div>
      </div>
      <DualButton
        primary={{
          text: `${'Add Customers To Campaign'}`,
          onClick: () => {
            mapCustomers();
          },
          disabled: isMappingLoading || isContinueDisabled ? true : false,
          backgroundColor: isContinueDisabled ? '#999' : '#32A7E8',
          borderRadius: '4px',
          height: '43px',
          isLoading: isMappingLoading,
          loadingText: 'Mapping Customers...',
          showArrow: true,
        }}
        buttonStyles={{
          ...globalStyles.mT30,
        }}
      />
    </div>
  );
};
