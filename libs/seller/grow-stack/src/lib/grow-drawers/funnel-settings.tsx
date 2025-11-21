import { Drawer } from '@mui/material';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import './funnel-settings.scss';
import {
  DragDropContext,
  Draggable,
  DropResult,
  Droppable,
} from '@hello-pangea/dnd';
import { GrowDashboardTabs } from '../grow-dashboard-header/grow-dashboard-header';
import {
  CustomerGroupListItem,
  FolderItem,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllGroupsQuery,
  useLazyGetMetaConversationalDetailsQuery,
  useUpdateCustomerFunnelGroupMutation,
  useUpdateFunnelMutation,
  useUpdateMetaConversationalDetailsMutation,
} from '@zonofi/seller-rtk-store';
import Popup from 'reactjs-popup';
import { PopupActions } from 'reactjs-popup/dist/types';
import { ZoButton, ZoInputText, ZoSwitch } from '@zonofi/zo-components';
import { CustomerGroupDropdown } from '../components/customer-group-dropdown/customer-group-dropdown';
import { triggerToastMessage } from '@zonofi/seller-design-system';
interface FunnelSettingsProps {
  onClose: () => void;
  tabs: GrowDashboardTabs[];
  onDragEnd: (result: DropResult) => void;
  createNewFunnel: (name: string) => void;
  updateFunnelResponse: ReturnType<typeof useUpdateFunnelMutation>[1];
  editFunnelAPIResponse: ReturnType<
    typeof useUpdateCustomerFunnelGroupMutation
  >[1];
  updateFunnel: (id: string, name: string) => void;
  deleteFunnel: (funnelId: string) => void;
}
export const FunnelSettings: React.FC<FunnelSettingsProps> = ({
  onClose,
  tabs,
  onDragEnd,
  createNewFunnel,
  deleteFunnel,
  editFunnelAPIResponse,
  updateFunnel,
  updateFunnelResponse,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [showAddFunnelInput, setShowAddFunnelInput] = useState(false);
  const [funnelName, setFunnelName] = useState('');
  const [editFunnelId, setEditFunnelId] = useState('');
  const [deleteInputText, setDeleteInputText] = useState('');
  const popupRef = useRef<PopupActions>(null);
  const alertPopupRef = useRef<PopupActions>(null);
  const [isConversationalAPIActive, setIsConversationalAPIActive] =
    useState(false);
  const [selectedRelevantGroups, setSelectedRelevantGroups] = useState<
    CustomerGroupListItem[]
  >([]);
  const [selectedIrrelevantGroups, setSelectedIrrelevantGroups] = useState<
    CustomerGroupListItem[]
  >([]);
  const [datasetId, setDatasetId] = useState<string>('');
  const [
    getMetaConversationalDetailsAPI,
    getMetaConversationalDetailsAPIResponse,
  ] = useLazyGetMetaConversationalDetailsQuery();
  const [
    updateMetaConversationalDetailsAPI,
    updateMetaConversationalDetailsAPIResponse,
  ] = useUpdateMetaConversationalDetailsMutation();
  const [getAllGroupsAPI, getAllGroupsAPIResponse] = useLazyGetAllGroupsQuery();
  const [errorData, setErrorData] = useState<Record<string, string>>({});
  const filterGroups = useCallback(
    (groups: CustomerGroupListItem[]) => {
      const groupIds = groups.map((g) => g.id);
      const filteredGroups = (
        getAllGroupsAPIResponse?.data?.[0]?.folders?.[0]?.customerGroups || []
      ).filter((g) => !groupIds.includes(g.id));
      const folders = structuredClone(
        getAllGroupsAPIResponse?.data?.[0]?.folders?.[0]?.subFolders || []
      );
      const filterFolders = (folders: FolderItem[]) => {
        folders.forEach((folder) => {
          folder.customerGroups = folder.customerGroups.filter(
            (g) => !groupIds.includes(g.id)
          );
          if (folder.subFolders?.length) filterFolders(folder.subFolders);
        });
      };
      filterFolders(folders);
      return {
        folders,
        groups: filteredGroups,
      };
    },
    [getAllGroupsAPIResponse]
  );
  const [relevantGroups, relevantFolders] = useMemo(() => {
    const { folders, groups } = filterGroups(selectedIrrelevantGroups);
    return [groups, folders];
  }, [filterGroups, selectedIrrelevantGroups]);
  const [irrelevantGroups, irrelevantFolders] = useMemo(() => {
    const { folders, groups } = filterGroups(selectedRelevantGroups);
    return [groups, folders];
  }, [filterGroups, selectedRelevantGroups]);
  const getGroupsById = useCallback(
    (ids: string[]) => {
      const groups: CustomerGroupListItem[] = [];
      const traverse = (items: FolderItem[]) => {
        for (const folder of items) {
          folder.customerGroups.forEach((group) => {
            if (ids.includes(group.id)) {
              groups.push(group);
            }
          });
          if (folder.subFolders) {
            traverse(folder.subFolders);
          }
        }
      };
      traverse(getAllGroupsAPIResponse?.data?.[0]?.folders || []);
      return groups;
    },
    [getAllGroupsAPIResponse]
  );
  const validateForm = () => {
    if (!datasetId || !datasetId?.trim()) {
      setErrorData({
        datasetId: 'Dataset ID is required',
      });
      return false;
    }
    return true;
  };
  const onSave = () => {
    if (!validateForm()) return;
    updateMetaConversationalDetailsAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        datasetId: isConversationalAPIActive ? datasetId : '',
        groupIds: {
          qualified: isConversationalAPIActive
            ? selectedRelevantGroups.map((g) => g.id)
            : [],
          unqualified: isConversationalAPIActive
            ? selectedIrrelevantGroups.map((g) => g.id)
            : [],
        },
        isActive: isConversationalAPIActive,
        provider: 'Meta',
      },
    });
  };
  useEffect(() => {
    if (updateFunnelResponse.isSuccess || editFunnelAPIResponse.isSuccess) {
      setEditFunnelId('');
      setFunnelName('');
    }
  }, [updateFunnelResponse, editFunnelAPIResponse]);

  useEffect(() => {
    getAllGroupsAPI({
      sellerWorkspaceId: workspaceId,
      customerGroupTypes: ['CUSTOMER_LIFE_CYCLE'],
    });
    getMetaConversationalDetailsAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, []);
  useEffect(() => {
    if (
      getMetaConversationalDetailsAPIResponse.isSuccess &&
      getAllGroupsAPIResponse.isSuccess
    ) {
      setDatasetId(getMetaConversationalDetailsAPIResponse?.data?.datasetId);
      const relevantGroupIds =
        getMetaConversationalDetailsAPIResponse?.data?.groupIds?.qualified ||
        [];
      const irrelevantGroupIds =
        getMetaConversationalDetailsAPIResponse?.data?.groupIds?.unqualified ||
        [];
      setSelectedRelevantGroups(getGroupsById(relevantGroupIds));
      setSelectedIrrelevantGroups(getGroupsById(irrelevantGroupIds));
      setIsConversationalAPIActive(
        getMetaConversationalDetailsAPIResponse?.data?.isActive
      );
    }
  }, [
    getMetaConversationalDetailsAPIResponse,
    getAllGroupsAPIResponse,
    getGroupsById,
  ]);
  useEffect(() => {
    if (updateMetaConversationalDetailsAPIResponse.isSuccess) {
      onClose();
      triggerToastMessage({
        message: 'Settings updated successfully',
        type: 'success',
      });
    }
    if (updateMetaConversationalDetailsAPIResponse.isError) {
      triggerToastMessage({
        message:
          (updateMetaConversationalDetailsAPIResponse.error as any)?.data
            ?.message?.message || 'Something went wrong',
        type: 'error',
      });
    }
  }, [updateMetaConversationalDetailsAPIResponse]);

  return (
    <Drawer
      open={true}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          overflowX: 'hidden',
          display: 'flex',
          flex: '1',
          flexDirection: 'column',
          backgroundColor: '#ECF0F5',
          zIndex: 999999,
        },
      }}
      onClose={onClose}
      className="grow-dashboard-funnel-settings"
    >
      <div className="grow-dashboard-funnel-settings-header">
        <span className="grow-dashboard-funnel-settings-header-title primary-font-semibold">
          Settings
        </span>
        <img
          src={SHARED_SVGS.CloseIconNew}
          className={`grow-dashboard-funnel-settings-header-close-button`}
          onClick={onClose}
          alt=""
        />
      </div>
      <div className="grow-dashboard-funnel-settings-body">
        <div className="grow-dashboard-funnel-settings-body-manage-funnels">
          <div className="grow-dashboard-funnel-settings-body-manage-funnels-header">
            <div className="grow-dashboard-funnel-settings-body-manage-funnels-header-title primary-font-semibold seller-font-size-medium">
              Manage Funnels
            </div>
            <div className="grow-dashboard-funnel-settings-body-manage-funnels-header-sub-title primary-font-regular seller-font-size-regular">
              Drag to reorder your funnel tabs
            </div>
          </div>
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="tabs-list" direction="vertical">
              {(provided) => (
                <div
                  className="grow-dashboard-funnel-settings-body-manage-funnels-list primary-font-regular seller-font-size-regular"
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                >
                  {tabs.map((tab, index) => (
                    <Draggable
                      key={tab.id}
                      draggableId={tab.id}
                      index={index}
                      isDragDisabled={showAddFunnelInput}
                    >
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`grow-dashboard-funnel-settings-body-manage-funnels-list-item ${
                            (index !== tabs.length - 1 || showAddFunnelInput) &&
                            'border-bottom'
                          }`}
                          style={{
                            ...provided.draggableProps.style,
                          }}
                        >
                          <img
                            src={SHARED_SVGS.GroupIcon}
                            alt=""
                            width={12}
                            height={12}
                          />
                          {editFunnelId === tab.id ? (
                            <>
                              <input
                                name="new-funnel-name"
                                placeholder="Add new funnel"
                                className="add-new-funnel-input"
                                onChange={(e) => {
                                  setFunnelName(e.target.value);
                                }}
                                value={funnelName}
                                autoFocus
                              />
                              <img
                                alt=""
                                src={SHARED_SVGS.AcceptTick}
                                onClick={() => {
                                  if (!funnelName) return;
                                  updateFunnel(tab.id, funnelName);
                                }}
                                style={{
                                  width: 16,
                                  marginRight: 8,
                                  cursor: 'pointer',
                                }}
                              />
                              <img
                                alt=""
                                src={SHARED_SVGS.CloseBlackOutlineCircle}
                                onClick={() => {
                                  setEditFunnelId('');
                                  setFunnelName('');
                                }}
                                style={{
                                  width: 16,
                                  cursor: 'pointer',
                                }}
                              />
                            </>
                          ) : (
                            <>
                              {tab.name}
                              {tab.name !== 'Conversations' && (
                                <div className="edit-funnel-container">
                                  <img
                                    alt=""
                                    src={SHARED_SVGS.EditIconBlack}
                                    onClick={() => {
                                      setShowAddFunnelInput(false);
                                      setEditFunnelId(tab.id);
                                      setFunnelName(tab.name);
                                    }}
                                    className="edit-funnel-icon"
                                  />
                                  <Popup
                                    ref={popupRef}
                                    trigger={
                                      <span
                                        style={{
                                          cursor: 'pointer',
                                          display: 'inline-flex',
                                        }}
                                      >
                                        <CustomSvg
                                          svg={SHARED_SVGS.DeleteIcon}
                                          className="delete-funnel-icon"
                                          colors={{ fill: 'red' }}
                                          width={16}
                                          height={16}
                                        />
                                      </span>
                                    }
                                    position="left center"
                                    arrow={true}
                                    contentStyle={{ zIndex: 100000 }}
                                  >
                                    <div className="delete-funnel-container">
                                      <div className="delete-funnel-container-header">
                                        <span className="delete-funnel-container-header-title primary-font-semibold">
                                          Delete Funnel
                                        </span>
                                        <span className="delete-funnel-container-header-subtitle primary-font-regular">
                                          Are you sure you want to delete{' '}
                                          <strong>"{tab?.name}"</strong> funnel?
                                        </span>
                                      </div>
                                      <ZoInputText
                                        title="Please enter funnel name to confirm"
                                        name="delete"
                                        placeholder=""
                                        required={true}
                                        value={deleteInputText}
                                        onBlur={() => {}}
                                        inputFieldProps={{
                                          onChange: (e) =>
                                            setDeleteInputText(e?.target.value),
                                          style: { padding: '7px 0px' },
                                        }}
                                      />
                                      <div className="delete-funnel-container-actions">
                                        <ZoButton
                                          label="Cancel"
                                          onClick={() => {
                                            setDeleteInputText('');
                                            popupRef.current?.close();
                                          }}
                                          variant="secondary"
                                          style={{
                                            width: '124px',
                                            height: '32px',
                                          }}
                                        />
                                        <ZoButton
                                          label={'Delete'}
                                          onClick={() => {
                                            deleteFunnel(tab.id);
                                            setDeleteInputText('');
                                            popupRef.current?.close();
                                          }}
                                          variant="primaryDanger"
                                          style={{
                                            width: '124px',
                                            height: '32px',
                                          }}
                                          disabled={
                                            deleteInputText !== tab?.name
                                          }
                                        />
                                      </div>
                                    </div>
                                  </Popup>
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {showAddFunnelInput && (
                    <div
                      className={`grow-dashboard-funnel-settings-body-manage-funnels-list-item`}
                    >
                      <img
                        src={SHARED_SVGS.GroupIcon}
                        alt=""
                        width={12}
                        height={12}
                      />
                      <input
                        name="new-funnel-name"
                        placeholder="Add new funnel"
                        className="add-new-funnel-input"
                        onChange={(e) => {
                          setFunnelName(e.target.value);
                        }}
                        value={funnelName}
                        autoFocus
                      />
                      <img
                        alt=""
                        src={SHARED_SVGS.AcceptTick}
                        onClick={() => {
                          if (!funnelName) return;
                          createNewFunnel(funnelName);
                        }}
                        style={{
                          width: 16,
                          marginRight: 8,
                        }}
                      />
                      <img
                        alt=""
                        src={SHARED_SVGS.CloseBlackOutlineCircle}
                        onClick={() => {
                          setShowAddFunnelInput(false);
                          setFunnelName('');
                        }}
                        style={{
                          width: 16,
                        }}
                      />
                    </div>
                  )}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
          <ZoButton
            size="small"
            onClick={() => {
              setShowAddFunnelInput(true);
            }}
            disabled={showAddFunnelInput}
            variant="secondary"
            label="Add New"
            startIcon={<img src={SHARED_SVGS.AddCircleBlueOutlined} alt="" />}
            style={{
              border: 'none',
              width: 'max-content',
            }}
          />
          {/* <div className="horizontal-divider"></div>
          <div className="grow-dashboard-funnel-settings-body-manage-funnels-checkbox-section primary-font-regular seller-font-size-regular">
            <img src={SHARED_SVGS.DefaultCheckboxNew} alt="" />
            Apply this funnel sequence as the default for all your team members.
            Once applied, they won't be able to rearrange their funnel tabs.
          </div> */}
        </div>
        <div className="grow-dashboard-funnel-settings-body-conversational-api-settings">
          <div className="grow-dashboard-funnel-settings-body-conversational-api-settings-checkbox">
            <div className="grow-dashboard-funnel-settings-body-conversational-api-settings-checkbox-left">
              <div className="grow-dashboard-funnel-settings-body-conversational-api-settings-checkbox-left-top primary-font-semibold seller-font-size-medium">
                Integrate Conversational API
              </div>
              <div className="grow-dashboard-funnel-settings-body-conversational-api-settings-checkbox-left-bottom primary-font-regular seller-font-size-regular">
                Your relevant groups are shared with Facebook to target your
                campaign to the right audience.
              </div>
            </div>
            <ZoSwitch
              checked={isConversationalAPIActive}
              onClick={() => {
                setIsConversationalAPIActive((prev) => !prev);
              }}
              color="#2ABB7F"
            />
          </div>
          {isConversationalAPIActive && (
            <div className="grow-dashboard-funnel-settings-body-conversational-api-settings-specifygroup">
              <div className="grow-dashboard-funnel-settings-body-conversational-api-settings-specifygroup-dataset">
                <div className="grow-dashboard-funnel-settings-body-conversational-api-settings-specifygroup-dataset-header">
                  <span className="title primary-font-regular">
                    Data Set ID
                  </span>
                  <Popup
                    trigger={
                      <div className="sub-title primary-font-semibold seller-font-size-regular">
                        Where to find?
                      </div>
                    }
                    position={'left center'}
                    contentStyle={{
                      zIndex: 10000000,
                    }}
                    closeOnDocumentClick
                    ref={alertPopupRef}
                    className="grow-dashboard-dialog"
                    arrow={true}
                    offsetX={14}
                    arrowStyle={{
                      zIndex: 10000000,
                    }}
                  >
                    <div className="grow-dashboard-dialog-header">
                      <span className="primary-font-semibold seller-font-size-sub-heading">
                        Where to find data set id?
                      </span>
                      <img
                        src={SHARED_SVGS.CloseCrossIcon}
                        onClick={() => {
                          alertPopupRef.current?.close();
                        }}
                        alt=""
                      />
                    </div>
                    <div className="grow-dashboard-dialog-body">
                      <div className="grow-dashboard-step">
                        <div className="primary-font-semibold seller-font-size-medium">
                          Step 1 → Access Data Sources:
                        </div>
                        <ul>
                          <li className="primary-font-regular seller-font-size-medium">
                            Login into{' '}
                            <a
                              href="https://business.facebook.com/events_manager2/"
                              target="_blank"
                              rel="noreferrer"
                            >
                              business.facebook.com/events_manager2/
                            </a>{' '}
                            Facebook Business Manager Account.
                          </li>
                          <li className="primary-font-regular seller-font-size-medium">
                            Begin on the homepage and use the left-hand menu to
                            click on the “Data Sources” tab.
                          </li>
                        </ul>
                      </div>

                      <div className="grow-dashboard-step">
                        <div className="primary-font-semibold seller-font-size-medium">
                          Step 2 → Navigate to Store Settings:
                        </div>
                        <ul>
                          <li className="primary-font-regular seller-font-size-medium">
                            Once in your Data Sources, use the search function
                            to locate the desired store.
                          </li>
                          <li className="primary-font-regular seller-font-size-medium">
                            Within the box titled with your store name, use the
                            top navigation menu to locate and click on the
                            “Settings” tab.
                          </li>
                        </ul>
                      </div>

                      <div className="grow-dashboard-step">
                        <div className="primary-font-semibold seller-font-size-medium">
                          Step 3 → Locate Dataset ID:
                        </div>
                        <ul>
                          <li className="primary-font-regular seller-font-size-medium">
                            Once in your store settings, locate the section of
                            the page titled “Dataset ID”.
                          </li>
                          <li className="primary-font-regular seller-font-size-medium">
                            Copy the number to input here.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </Popup>
                </div>
                <ZoInputText
                  name="datasetid"
                  inputFieldProps={{
                    value: datasetId,
                    onChange: (e) => {
                      if (errorData['datasetId']) {
                        setErrorData((prev) => {
                          const copy = { ...prev };
                          delete copy['datasetId'];
                          return copy;
                        });
                      }
                      setDatasetId(e.target.value);
                    },
                    placeholder: 'Enter Id',
                  }}
                  placeholder="Enter Id"
                  onBlur={() => {}}
                  error={Boolean(errorData['datasetId'])}
                  helperText={errorData['datasetId']}
                  helperTextProps={{
                    style: {
                      color: 'red',
                    },
                  }}
                />
              </div>
              <div className="grow-dashboard-funnel-settings-body-conversational-api-settings-specifygroup-relevant">
                <span className="title primary-font-regular">
                  Specify your Relevant Groups
                </span>
                <CustomerGroupDropdown
                  rootGroups={relevantGroups}
                  subFolders={relevantFolders}
                  onChange={setSelectedRelevantGroups}
                  selected={selectedRelevantGroups}
                />
              </div>
              <div className="grow-dashboard-funnel-settings-body-conversational-api-settings-specifygroup-relevant">
                <span className="title primary-font-regular">
                  Specify your IRRelevant Groups
                </span>
                <CustomerGroupDropdown
                  rootGroups={irrelevantGroups}
                  subFolders={irrelevantFolders}
                  onChange={setSelectedIrrelevantGroups}
                  selected={selectedIrrelevantGroups}
                />
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="grow-dashboard-funnel-settings-footer">
        <ZoButton
          onClick={() => {
            onClose();
          }}
          variant="secondaryDanger"
          label="Cancel"
        />
        <ZoButton onClick={onSave} variant="primary" label="Save" />
      </div>
    </Drawer>
  );
};
