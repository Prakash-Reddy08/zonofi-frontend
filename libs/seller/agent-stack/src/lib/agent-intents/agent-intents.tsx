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
import { Button } from '@mui/material';
import { AgentIntentsDrawer } from './agent-intent-drawer';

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
    deleteIntent,
    updateIntent,
    setIntentLists,
    updateNewIntentState,
    drawerState,
    setDrawerState,
  } = useAgentsIntents();
  return (
    <>
      <div className="agent-intents-container">
        <div className="agent-intents-container-header">
          <CustomHeader
            left={['heading']}
            right={['other']}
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
            search={{
              placeholderText: 'Search by Intent Name',
              searchActiveScreen: 'campaignScreen',
            }}
            heading={{
              text: 'Intents',
            }}
            extraJSXElements={[
              <Button
                variant="outlined"
                startIcon={
                  <SHARED_SVGS.AddCircleUnfilled
                    color="#33a7e8"
                    width={18}
                    height={18}
                  />
                }
                onClick={() => {
                  const addNewIntent = {
                    id: 'new',
                    title: '',
                    type: 'custom',
                    description: '',
                  };
                  if (!intentslist?.some((item) => item.id === 'new')) {
                    if (intentslist?.length === 0) {
                      setIntentLists([addNewIntent]);
                    } else {
                      setIntentLists((prev) => [addNewIntent, ...prev]);
                    }
                  }

                  setInputList(addNewIntent);
                }}
                sx={{
                  // borderColor: '#78c4ef',
                  color: '#33A7E8',
                  textTransform: 'none',
                  backgroundColor: '#e8f4fb',
                  borderColor: 'transparent',
                  '&:hover': {
                    backgroundColor: '#e0f2fe',
                    borderColor: '#33A7E8',
                  },
                  fontSize: {
                    xs: 14, // Default for extra small screens
                    sm: 14, // Small screens
                    md: 14, // Medium screens
                    lg: 14, // Large screens (up to 1440px  if (intentslist?.some((item) => item.id !== 'new')) {)
                    xl: 16, // Extra large screens (1441px and above)
                  },
                }}
              >
                <span className="primary-font-semibold">Add New Intent</span>
              </Button>,
            ]}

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
          {intentslist
            ?.filter((each) => each?.id && each.id !== '')
            .map((each) => {
              if (
                each?.id === inputList?.id &&
                !drawerState &&
                each?.type !== 'Default'
              ) {
                return (
                  <div className="agent-intents-container-body-edit">
                    <span className="agent-intents-container-body-edit-title primary-font-semibold">
                      {each?.id === 'new' ? 'Add' : 'Edit'} Intent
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
                      maxRows={4}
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
                      {each?.id !== 'new' && (
                        <ZoButton
                          onClick={() => {
                            setWarningModal({
                              open: true,
                              heading: `Delete Intent`,
                              description: `Do you want to delete this intent?`,
                              onClick: () => {
                                deleteIntent(each?.id);
                              },
                              varient: 'delete',
                            });
                          }}
                          label="Delete"
                          variant="secondaryDanger"
                          style={{ width: '124px' }}
                          startIcon={
                            <SHARED_SVGS.DeleteIcon
                              height={16}
                              width={16}
                              color="#DD360C"
                            />
                          }
                        />
                      )}
                      <ZoButton
                        onClick={() => {
                          setInputList({
                            id: '',
                            title: '',
                            type: '',
                            description: '',
                          });
                          updateNewIntentState();
                        }}
                        label="Cancel"
                        variant="secondary"
                        style={{ width: '124px' }}
                        startIcon={
                          <img
                            src={SHARED_SVGS?.CloseBlueIcon}
                            width={16}
                            height={16}
                          />
                        }
                      />
                      <ZoButton
                        onClick={() => {
                          updateIntent();
                        }}
                        disabled={
                          inputList?.title.trim() === '' ||
                          inputList?.description.trim() === ''
                        }
                        label="Save"
                        style={{ width: '124px' }}
                      />
                    </div>
                  </div>
                );
              } else if (each?.id !== 'new') {
                return (
                  <div
                    className="agent-intents-container-body-item"
                    key={each?.id}
                  >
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
                          ...(each?.type !== 'Default'
                            ? [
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
                                      heading: `Delete Intent`,
                                      description: `Do you want to delete this intent?`,
                                      onClick: () => {
                                        deleteIntent(each?.id);
                                      },
                                      varient: 'delete',
                                    });
                                  },
                                  fontColor: '#DD360C',
                                },
                              ]
                            : []),
                          {
                            icon: SHARED_SVGS.ViewEyeNew,
                            text: 'View',
                            size: 20,
                            className: 'custom-kabab-option',
                            nativeID: 'generic-table-cell-text',
                            onClick: () => {
                              setInputList((prev) => {
                                return each;
                              });

                              setDrawerState(true);
                            },
                            fontColor: 'black',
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
              }
              return null;
            })}
        </div>
        <AgentIntentsDrawer
          drawerState={drawerState}
          onClose={() => {
            setDrawerState(false);
            setInputList({
              id: '',
              title: '',
              type: '',
              description: '',
            });
          }}
          inputList={inputList}
        />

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
      {intentslist?.length === 0 && (
        <div className="agent-intents-container-no-data primary-font-regular">
          No Intents found. Click on "Add New Intent" to create one.
        </div>
      )}
    </>
  );
};
