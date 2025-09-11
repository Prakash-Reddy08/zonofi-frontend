import React, { useState } from 'react';
import './grow-dashboard-header.scss';
import { SHARED_SVGS } from '@zonofi/shared';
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
  tabs: GrowDashboardTabs[];
  setTabs: (tabs: GrowDashboardTabs[]) => void; // <-- added for reordering
}

export const GrowDashboardHeader: React.FC<GrowDashboardHeaderProps> = ({
  activeTabId,
  setActiveTabId,
  tabs,
  setTabs,
}) => {
  const [showManageTabs, setShowManageTabs] = useState(false);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const newTabs = Array.from(tabs);
    const [moved] = newTabs.splice(result.source.index, 1);
    newTabs.splice(result.destination.index, 0, moved);

    const reordered = newTabs.map((t, idx) => ({ ...t, sequence: idx + 1 }));
    setTabs(reordered);
  };

  return (
    <div className="grow-dashboard-header">
      <span className="grow-dashboard-header-title primary-font-semibold">
        Grow Dashboard
      </span>
      <div className="grow-dashboard-header-options">
        <div className="grow-dashboard-header-options-tabs">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`grow-dashboard-header-options-tab ${
                activeTabId === tab.id &&
                'grow-dashboard-header-options-tab-active primary-font-semibold'
              }`}
              onClick={() => setActiveTabId(tab.id)}
            >
              {tab.name}
            </div>
          ))}
        </div>

        <div className="grow-dashboard-header-settings">
          <img
            src={SHARED_SVGS.SettingsBlack}
            alt=""
            onClick={() => setShowManageTabs((prev) => !prev)}
          />

          {showManageTabs && (
            <div className="grow-dashboard-header-manage-tabs">
              <div className="grow-dashboard-header-manage-tabs-header">
                <div className="grow-dashboard-header-manage-tabs-header-title primary-font-semibold">
                  Manage Tabs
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

              <div className="grow-dashboard-header-manage-tabs-middle primary-font-regular">
                <img src={SHARED_SVGS.InfoIcon} alt="" width={16} />
                Drag to reorder tabs
              </div>

              <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId="tabs-list" direction="vertical">
                  {(provided) => (
                    <div
                      className="grow-dashboard-header-manage-tabs-list"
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
                              className={`grow-dashboard-header-manage-tabs-list-item primary-font-semibold ${
                                index !== tabs.length - 1 && 'border-bottom'
                              }`}
                              style={{
                                ...provided.draggableProps.style,
                              }}
                            >
                              <img src={SHARED_SVGS.GroupIcon} alt="" />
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
          )}
        </div>
      </div>
    </div>
  );
};
