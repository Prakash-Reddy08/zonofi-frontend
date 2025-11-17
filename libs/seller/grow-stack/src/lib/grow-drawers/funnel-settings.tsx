import { Checkbox, Drawer, FormControl, MenuItem, Select } from '@mui/material';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import React, { useEffect, useRef, useState } from 'react';
import './funnel-settings.scss';
import {
  DragDropContext,
  Draggable,
  DropResult,
  Droppable,
} from '@hello-pangea/dnd';
import { GrowDashboardTabs } from '../grow-dashboard-header/grow-dashboard-header';
import {
  useUpdateCustomerFunnelGroupMutation,
  useUpdateFunnelMutation,
} from '@zonofi/seller-rtk-store';
import Popup from 'reactjs-popup';
import { PopupActions } from 'reactjs-popup/dist/types';
import { ZoButton, ZoInputText, ZoSwitch } from '@zonofi/zo-components';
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
  const [showAddFunnelInput, setShowAddFunnelInput] = useState(false);
  const [funnelName, setFunnelName] = useState('');
  const [editFunnelId, setEditFunnelId] = useState('');
  const [deleteInputText, setDeleteInputText] = useState('');
  const popupRef = useRef<PopupActions>(null);

  const [selectedGroup, setSelectedGroup] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const groupOptions = ['🔥 Warm', '🆕 New Lead', '❄️ Cold', '🚫 Irrelevant'];

  useEffect(() => {
    if (updateFunnelResponse.isSuccess || editFunnelAPIResponse.isSuccess) {
      setEditFunnelId('');
      setFunnelName('');
    }
  }, [updateFunnelResponse, editFunnelAPIResponse]);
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
                        style={{
                          opacity: 0.4,
                        }}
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
          <div className="horizontal-divider"></div>
          <div className="grow-dashboard-funnel-settings-body-manage-funnels-checkbox-section primary-font-regular seller-font-size-regular">
            <img
              src={SHARED_SVGS.DefaultCheckboxNew}
              alt=""
              style={{
                opacity: 0.4,
              }}
            />
            Apply this funnel sequence as the default for all your team members.
            Once applied, they won't be able to rearrange their funnel tabs.
          </div>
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
            <ZoSwitch checked={true} onClick={() => {}} color="#2ABB7F" />
          </div>
          <div className="grow-dashboard-funnel-settings-body-conversational-api-settings-specifygroup">
            <div className="grow-dashboard-funnel-settings-body-conversational-api-settings-specifygroup-relevant">
              <span className="title primary-font-regular">
                Specify your Relevant Groups
              </span>
              <div className="selectDropdown primary-font-regular seller-font-size-regular">
                <FormControl fullWidth size="small">
                  <Select
                    value=""
                    onOpen={() => setIsOpen(true)}
                    onClose={() => setIsOpen(false)}
                    displayEmpty
                    sx={{
                      background: '#EBF6FD',
                      borderRadius: '4px',
                      height: '32px',
                      padding: '4px 8px 4px 2px',
                      fontSize: '14px',
                      fontWeight: 500,
                      color: '#32A7E8',
                      border: 0,
                      width: '130px',

                      '& .MuiSelect-select': {
                        paddingRight: '0px !important',
                        paddingLeft: '8px',
                      },
                    }}
                    IconComponent={() => (
                      <div
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease',
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <img
                          src={SHARED_SVGS.ArrowDownBlue}
                          style={{ width: 16, height: 16 }}
                          alt=""
                        />
                      </div>
                    )}
                  >
                    <MenuItem disabled value="">
                      Select Group
                    </MenuItem>
                    {groupOptions.map((item) => (
                      <MenuItem
                        key={item}
                        value={item}
                        onClick={(e) => {
                          e.stopPropagation();

                          if (!selectedGroup.includes(item)) {
                            setSelectedGroup([...selectedGroup, item]); // ADD
                          }
                        }}
                        sx={{
                          width: '250px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                        }}
                      >
                        <Checkbox
                          checked={selectedGroup.includes(item)}
                          onChange={() => {}}
                          size="small"
                          sx={{ padding: 0 }}
                        />
                        <span>{item}</span>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </div>
              <div className="menuitemSec">
                {selectedGroup.map((grp) => (
                  <div key={grp} className="listSec">
                    <span className="primary-font-regular listText">{grp}</span>
                    <SHARED_SVGS.DeleteNewIcon
                      style={{ width: 20, height: 20, cursor: 'pointer' }}
                      onClick={() =>
                        setSelectedGroup(selectedGroup.filter((v) => v !== grp))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="grow-dashboard-funnel-settings-body-conversational-api-settings-specifygroup-irrelevant"></div>
          </div>
        </div>
      </div>
    </Drawer>
  );
};
