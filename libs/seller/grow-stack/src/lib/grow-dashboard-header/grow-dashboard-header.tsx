import React, { useState } from 'react';
import './grow-dashboard-header.scss';
import { SHARED_SVGS, useOuterClick } from '@zonofi/shared';
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from '@hello-pangea/dnd';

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
}

export const GrowDashboardHeader: React.FC<GrowDashboardHeaderProps> = ({
  activeTabId,
  setActiveTabId,
  setActiveTabName,
  tabs,
  onDragEnd,
}) => {
  const [showManageTabs, setShowManageTabs] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const settingsRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.grow-dashboard-header-settings'))
      return;
    setShowManageTabs(false);
  });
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
            showSettings ? 'show' : ''
          }`}
          ref={settingsRef}
        >
          <SHARED_SVGS.SettingsIconComponent
            className={`grow-dashboard-header-settings-button ${
              showManageTabs ? 'selected' : ''
            }`}
            width={20}
            height={20}
            onClick={() => setShowManageTabs((prev) => !prev)}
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
                          >
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={`grow-dashboard-header-manage-tabs-list-item ${
                                  index !== tabs.length - 1 && 'border-bottom'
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
                                {tab.name}
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </DragDropContext>
              </div>
              <div
                className="grow-dashboard-header-backdrop"
                onClick={() => {
                  setShowManageTabs(false);
                }}
              />
            </React.Fragment>
          )}
        </div>
      </div>
    </div>
  );
};
