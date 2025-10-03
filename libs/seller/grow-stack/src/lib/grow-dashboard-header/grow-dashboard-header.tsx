import React, { useEffect, useState, useRef } from 'react';
import './grow-dashboard-header.scss';
import {
  SHARED_SVGS,
  globalStyles,
  CustomSvg,
  useOuterClick,
} from '@zonofi/shared';
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from '@hello-pangea/dnd';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import {
  useUpdateCustomerFunnelGroupMutation,
  useUpdateFunnelMutation,
} from '@zonofi/seller-rtk-store';
import Popup from 'reactjs-popup';
import { PopupActions } from 'reactjs-popup/dist/types';

export interface GrowDashboardTabs {
  id: string;
  name: string;
  sequence: number;
}
interface GrowDashboardHeaderProps {
  activeTabId: string;
  setActiveTabId: (val: string) => void;
  setActiveTabName: (val: string) => void;
  tabs: GrowDashboardTabs[];
  onDragEnd: (result: DropResult) => void;
  setIsListView: (val: boolean) => void;
  isListView: boolean;
  showViewType: boolean;
  createNewFunnel: (name: string) => void;
  updateFunnelResponse: ReturnType<typeof useUpdateFunnelMutation>[1];
  editFunnelAPIResponse: ReturnType<
    typeof useUpdateCustomerFunnelGroupMutation
  >[1];
  updateFunnel: (id: string, name: string) => void;
  deleteFunnel: (funnelId: string) => void;
}

export const GrowDashboardHeader: React.FC<GrowDashboardHeaderProps> = ({
  activeTabId,
  setActiveTabId,
  setActiveTabName,
  tabs,
  onDragEnd,
  isListView,
  setIsListView,
  showViewType,
  createNewFunnel,
  updateFunnelResponse,
  updateFunnel,
  deleteFunnel,
  editFunnelAPIResponse,
}) => {
  const [showManageTabs, setShowManageTabs] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showAddFunnelInput, setShowAddFunnelInput] = useState(false);
  const [funnelName, setFunnelName] = useState('');
  const [editFunnelId, setEditFunnelId] = useState('');
  const [deleteInputText, setDeleteInputText] = useState('');
  const popupRef = useRef<PopupActions>(null);

  useEffect(() => {
    if (updateFunnelResponse.isSuccess || editFunnelAPIResponse.isSuccess) {
      setEditFunnelId('');
      setFunnelName('');
    }
  }, [updateFunnelResponse || editFunnelAPIResponse]);
  return (
    <div className="grow-dashboard-header">
      <div
        className="grow-dashboard-header-options"
        onMouseEnter={() => {
          setShowSettings(true);
        }}
        onMouseLeave={() => {
          setShowSettings(false);
        }}
      >
        <div className="grow-dashboard-header-options-tabs">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`grow-dashboard-header-options-tab ${
                activeTabId === tab.id &&
                'grow-dashboard-header-options-tab-active primary-font-semibold'
              }`}
              onClick={() => {
                setActiveTabId(tab.id);
                setActiveTabName(tab?.name);
              }}
            >
              {tab.name}
            </div>
          ))}
        </div>

        <div
          className={`grow-dashboard-header-settings ${
            showSettings || showManageTabs ? 'show' : ''
          }`}
        >
          <SHARED_SVGS.SettingsIconComponent
            className={`grow-dashboard-header-settings-button ${
              showManageTabs ? 'selected' : ''
            }`}
            width={20}
            height={20}
            onClick={() => {
              setShowManageTabs((prev) => !prev);
              setFunnelName('');
              setActiveTabId('');
              setShowAddFunnelInput(false);
            }}
          />

          {showManageTabs && (
            <React.Fragment>
              <div className="grow-dashboard-header-manage-tabs">
                <div className="grow-dashboard-header-manage-tabs-header">
                  <div className="grow-dashboard-header-manage-tabs-header-title primary-font-semibold">
                    Manage Funnels
                  </div>
                  <img
                    src={SHARED_SVGS.CloseWhiteIcon}
                    className={`grow-dashboard-header-manage-tabs-header-close-button`}
                    onClick={() => {
                      setShowManageTabs(false);
                    }}
                    width={16}
                    alt=""
                  />
                </div>

                <div className="grow-dashboard-header-manage-tabs-middle primary-font-regular seller-font-size-small">
                  <img src={SHARED_SVGS.InfoIcon} alt="" width={16} />
                  Drag to reorder tabs
                </div>

                <DragDropContext onDragEnd={onDragEnd}>
                  <Droppable droppableId="tabs-list" direction="vertical">
                    {(provided) => (
                      <div
                        className="grow-dashboard-header-manage-tabs-list primary-font-regular seller-font-size-regular"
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
                                className={`grow-dashboard-header-manage-tabs-list-item ${
                                  (index !== tabs.length - 1 ||
                                    showAddFunnelInput) &&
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
                                          position="right center"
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
                                                <strong>"{tab?.name}"</strong>{' '}
                                                funnel?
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
                                                  setDeleteInputText(
                                                    e?.target.value
                                                  ),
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
                            className={`grow-dashboard-header-manage-tabs-list-item`}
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
                {!showAddFunnelInput && (
                  <ZoButton
                    size="small"
                    onClick={() => {
                      setShowAddFunnelInput(true);
                    }}
                    variant="secondary"
                    label="Add New"
                    startIcon={
                      <img src={SHARED_SVGS.AddCircleBlueOutlined} alt="" />
                    }
                    style={{
                      marginBottom: '10px',
                      marginLeft: '10px',
                      border: 'none',
                      width: 'max-content',
                    }}
                  />
                )}
              </div>
              <div
                className="grow-dashboard-header-backdrop"
                onClick={() => {
                  setShowSettings(false);
                  setShowManageTabs(false);
                  setShowAddFunnelInput(false);
                  setFunnelName('');
                  setActiveTabId('');
                }}
              />
            </React.Fragment>
          )}
        </div>
      </div>

      {showViewType && (
        <div style={{ width: 72, height: 36, ...globalStyles.displayFlex }}>
          <div
            style={{
              width: '50%',
              height: '100%',
              borderRadius: '6px 0px 0px 6px',
              cursor: 'pointer',
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenterJcCenter,
              border: '1px solid #D9D9D9',
              backgroundColor: !isListView ? '#32A7E8' : 'transparent',
            }}
            onClick={() => setIsListView && setIsListView(false)}
          >
            <img
              src={
                !isListView
                  ? SHARED_SVGS.GridViewWhite
                  : SHARED_SVGS.GridViewBlack
              }
              alt={''}
            />
          </div>
          <div
            style={{
              width: '50%',
              height: '100%',
              borderRadius: '0px 6px 6px 0px',
              cursor: 'pointer',
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenterJcCenter,
              border: '1px solid #D9D9D9',
              backgroundColor: isListView ? '#32A7E8' : 'transparent',
            }}
            onClick={() => setIsListView && setIsListView(true)}
          >
            <CustomSvg
              svg={SHARED_SVGS.ListViewComp}
              colors={{
                fill: isListView ? '#fff' : '#000',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
