import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import './agent-intents.scss';
import { useAgentsIntents } from './use-agents-intents';
import {
  KebabMenu,
  ZoButton,
  ZoInputText,
  ZoInputTextArea,
} from '@zonofi/zo-components';
import { SHARED_PNGS, SHARED_SVGS, WarningModal } from '@zonofi/shared';

export const AgentIntents: React.FC = () => {
  const {
    startRecord,
    endRecord,
    totalCount,
    setPageNo,
    pageNo,
    pageSize,
    onSelectPage,
    intentslist,
    inputList,
    setInputList,
    warningModal,
    setWarningModal,
  } = useAgentsIntents();
  console.log(inputList, 'return the inputList');
  return (
    <div className="agent-intents-container">
      <div className="agent-intents-container-header">
        <CustomHeader
          left={['heading']}
          right={['search', 'break', 'pagination']}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: totalCount,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(totalCount / pageSize),
            pageSize: pageSize,
            setPageSize: onSelectPage,
          }}
          heading={{
            text: 'Intents',
          }}

          // search={{
          //   handleKeyEnter: handleKeyEnter,
          //   renderSearchCard: () => null,
          //   onCancelSearch: onClearSearch,
          //   searchData: [],
          //   showSearchCard: false,
          //   isLoading: false,
          //   showEnterIcon: true,
          //   placeholderText: 'Search by Customer Name, Customer Code',
          // }}
          // SiftScreenType={SiftScreenEnum.SEGMENTS_DETAILS_SCREEN}
        />
      </div>
      <div className="agent-intents-container-body">
        {intentslist?.map((each) => {
          if (each?.id === inputList?.id) {
            return (
              <div className="agent-intents-container-body-edit">
                <span className="agent-intents-container-body-edit-title primary-font-semibold">
                  Edit Intent
                </span>

                <ZoInputText
                  name="Intent name"
                  title="Intent Name"
                  placeholder="Enter Intent Name"
                  onBlur={() => {}}
                  inputFieldProps={{
                    name: 'metricValue',
                    value: inputList?.title,
                    onChange: (e) => {
                      setInputList((prev) => ({
                        ...prev,
                        title: e?.target.value,
                      }));
                    },
                  }}
                  required={true}
                />
                <ZoInputTextArea
                  onChange={(e) => {
                    setInputList((prev) => ({
                      ...prev,
                      description: e?.target.value,
                    }));
                  }}
                  placeholder="Enter Prompt"
                  value={inputList.description}
                  title="Prompt"
                  required={true}
                />
                <div className="agent-intents-container-body-edit-footer">
                  <ZoButton
                    onClick={() => {}}
                    label="Delete"
                    variant="secondaryDanger"
                    style={{ width: '124px' }}
                  />
                  <ZoButton
                    onClick={() => {}}
                    label="Cancel"
                    variant="secondary"
                    style={{ width: '124px' }}
                  />
                  <ZoButton
                    onClick={() => {}}
                    label="Save"
                    style={{ width: '124px' }}
                  />
                </div>
              </div>
            );
          }
          return (
            <div className="agent-intents-container-body-item" key={each?.id}>
              <div className="agent-intents-container-body-item-list">
                <span className="agent-intents-container-body-item-list-title primary-font-semibold">
                  {each?.title}
                </span>
                <span className="agent-intents-container-body-item-list-description primary-font-regular">
                  {each?.description}
                </span>
              </div>
              <div>
                <KebabMenu
                  options={[
                    {
                      icon: SHARED_SVGS.EditIconNew,
                      text: 'Edit',
                      size: 20,
                      className: 'custom-kabab-option',
                      nativeID: 'generic-table-cell-text',
                      onClick: () => {
                        setInputList(each);
                      },
                      fontColor: 'black',
                    },
                    {
                      icon: SHARED_SVGS?.DeleteIconNew,
                      size: 20,
                      text: 'Delete',
                      className: 'delete-kebab-option',
                      nativeID: 'generic-table-cell-text',
                      onClick: () => {
                        setWarningModal({
                          open: true,
                          heading: `Delete Beat Plan`,
                          description: `Are you sure you want to delete  beat plan?`,
                          onClick: () => {},
                          varient: 'delete',
                        });
                      },
                      fontColor: '#DD360C',
                    },
                  ]}
                  styles={{ width: '104px' }}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                  }}
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <WarningModal
        open={warningModal?.open}
        onClose={() => setWarningModal({ ...warningModal, open: false })}
        heading={warningModal?.heading}
        content={warningModal?.description}
        primaryButton={{
          text: 'Delete',
          onPress: () => {
            warningModal?.onClick && warningModal?.onClick();
            setWarningModal({ ...warningModal, open: false });
          },
        }}
        cancelButton={{
          text: 'Cancel',
          onPress: () => setWarningModal({ ...warningModal, open: false }),
        }}
        warningIcon={SHARED_PNGS.DeleteFolder}
      />
    </div>
  );
};
