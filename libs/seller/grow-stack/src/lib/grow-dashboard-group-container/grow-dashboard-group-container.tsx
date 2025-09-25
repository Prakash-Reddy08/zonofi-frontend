import React, { useState } from 'react';
import './grow-dashboard-group-container.scss';
import {
  KebabMenu,
  KebabMenuCampaignProps,
  KebabMenuProps,
} from '@zonofi/zo-components';
import { Draggable, Droppable } from '@hello-pangea/dnd';
import { SHARED_SVGS } from '@zonofi/shared';
import { camelCase, startCase } from 'lodash';
import CustomerGroupKebabMenu from '../components/customer-group-kebab-menu/customer-group-kebab-menu';
import { GetCustomerGroupKebabMenuOptions } from '../hooks/use-grow-dashboard-drawers';
interface GrowDashboardGroupContainerProps {
  children: React.ReactNode;
  categoryName: string;
  id: string;
  index: number;
  onLoadMore?: (groupId: string) => void;
  getKebabMenuOptions?: GetCustomerGroupKebabMenuOptions;
  emoji: string;
  isAutomatedGroup?: boolean;
}

export const GrowDashboardGroupContainer: React.FC<
  GrowDashboardGroupContainerProps
> = ({
  children,
  categoryName,
  id,
  index,
  onLoadMore,
  getKebabMenuOptions,
  emoji,
  isAutomatedGroup,
}) => {
  const [showHoverIcon, setShowHoverIcon] = useState<boolean>(false);
  return (
    <Draggable draggableId={id} index={index}>
      {(provided, snapshot) => {
        const baseStyle = provided.draggableProps.style || {};
        const baseTransform = baseStyle.transform || '';

        const customTransform = snapshot.isDragging
          ? `${baseTransform} rotate(2deg)`
          : baseTransform;
        return (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            className="grow-dashboard-group-container"
            style={{
              ...provided.draggableProps.style,
              transform: customTransform,
              border: snapshot.isDragging
                ? '3px solid #32A7E8'
                : '1px solid #D9D9D9',
            }}
          >
            <div
              className={`grow-dashboard-group-container-grab ${
                showHoverIcon ? 'show-override' : ''
              }`}
              {...provided.dragHandleProps}
            >
              <img
                alt=""
                src={SHARED_SVGS.DragHandleBlack}
                className="grow-dashboard-group-container-drag-icon"
              />
            </div>
            <div
              className="grow-dashboard-group-container-header"
              onMouseEnter={() => {
                setShowHoverIcon(true);
              }}
              onMouseLeave={() => {
                setShowHoverIcon(false);
              }}
              {...provided.dragHandleProps}
            >
              <div className="font-16-bold-tertiary grow-dashboard-group-container-header-name">
                <div className="grow-dashboard-group-container-header-name-icon">
                  {emoji}
                </div>
                {startCase(camelCase(categoryName))}
                {isAutomatedGroup && (
                  <img alt="" src={SHARED_SVGS.AutomaticGroupIcon} />
                )}
              </div>
              <CustomerGroupKebabMenu
                groupId={id}
                getKebabMenuOptions={getKebabMenuOptions}
              />
            </div>

            <Droppable
              droppableId={id}
              type="ITEM"
              isDropDisabled={isAutomatedGroup}
            >
              {(provided, snapshot) => {
                return (
                  <div
                    className="grow-dashboard-group-container-content"
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    style={{
                      backgroundColor: snapshot.isDraggingOver
                        ? '#f0f8ff'
                        : 'transparent',
                      minHeight: '50px',
                      transition: 'background-color 0.2s ease',
                    }}
                  >
                    {children}
                    {provided.placeholder}
                  </div>
                );
              }}
            </Droppable>
          </div>
        );
      }}
    </Draggable>
  );
};
