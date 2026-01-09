import { Drawer } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import './sequence-sort-order-modal.scss';
import { ZoButton } from '@zonofi/zo-components';

type SchemeStatus = 'Active' | 'Coming Soon';

interface TurnoverScheme {
  id: string;
  name: string;
  validity: string;
  status: SchemeStatus;
}

const initialSchemes: TurnoverScheme[] = [
  {
    id: '1',
    name: 'New year 26',
    validity: '19/02 - 20/03/2025',
    status: 'Coming Soon',
  },
  {
    id: '2',
    name: 'Summer 20',
    validity: '19/02 - 20/03/2025',
    status: 'Active',
  },
  {
    id: '3',
    name: 'This new year new scheme all new',
    validity: '19/02 - 20/03/2025',
    status: 'Active',
  },
  {
    id: '4',
    name: 'Summer 20',
    validity: '19/02 - 20/03/2025',
    status: 'Active',
  },
  {
    id: '5',
    name: 'Summer 20',
    validity: '19/02 - 20/03/2025',
    status: 'Active',
  },
  {
    id: '6',
    name: 'Summer 20',
    validity: '19/02 - 20/03/2025',
    status: 'Active',
  },
  {
    id: '7',
    name: 'Summer 20',
    validity: '19/02 - 20/03/2025',
    status: 'Active',
  },
  {
    id: '8',
    name: 'Summer 20',
    validity: '19/02 - 20/03/2025',
    status: 'Coming Soon',
  },
  {
    id: '9',
    name: 'Summer 20',
    validity: '19/02/2025 - 20/03/2026',
    status: 'Active',
  },
];

interface Props {
  onCloseDrawer: () => void;
}

export const SequenceSortOrderModal: React.FC<Props> = ({ onCloseDrawer }) => {
  const [schemes, setSchemes] = useState(initialSchemes);
  const [isEditMode, setIsEditMode] = useState(false);
  const onDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = Array.from(schemes);
    const [moved] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, moved);
    setSchemes(items);
  };

  return (
    <Drawer
      open
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          overflowX: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#ECF0F5',
        },
      }}
      onClose={onCloseDrawer}
      className="sequence-sort-order-modal"
    >
      <div className="sequence-sort-order-modal-header">
        <div className="sequence-sort-order-modal-header-text">
          <div className="sequence-sort-order-modal-header-text-title primary-font-semibold">
            Sort Order (Sequence)
          </div>
          <div className="sequence-sort-order-modal-header-text-sub-title  primary-font-regular">
            for New year 26
          </div>
        </div>
        <div className="sequence-sort-order-modal-header-right">
          {!isEditMode && (
            <img
              src={SHARED_SVGS.EditBlackIcon}
              alt=""
              onClick={() => setIsEditMode(true)}
              className="sequence-sort-order-modal-header-right-edit-button"
            />
          )}
          <div className="sequence-sort-order-modal-header-right-line" />
          <img
            src={SHARED_SVGS.CloseIconNew}
            className="sequence-sort-order-modal-header-right-close-button"
            onClick={onCloseDrawer}
            alt=""
          />
        </div>
      </div>

      <div className="sequence-sort-order-modal-body">
        <div className="sequence-table">
          <div className="sequence-table-header primary-font-semibold seller-font-size-regular">
            <span>Scheme Name</span>
            <span>Validity</span>
            <span>Status</span>
          </div>

          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="schemes">
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={{
                    background: '#fff',
                    borderRadius: '0 0 8px 8px',
                    overflow: 'hidden',
                  }}
                >
                  {schemes.map((scheme, index) => {
                    const isLast = index === schemes.length - 1;
                    return (
                      <Draggable
                        key={scheme.id}
                        draggableId={scheme.id}
                        index={index}
                        isDragDisabled={!isEditMode}
                      >
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            className={`sequence-row ${snapshot.isDragging ? 'dragging' : ''}`}
                            // style={{
                            //   ...({
                            //     borderRadius: isLast ? '0 0 8px 8px' : '',
                            //   } as any),
                            // }}
                          >
                            <div className="sequence-row-name primary-font-regular seller-font-size-regular">
                              {isEditMode && (
                                <img
                                  {...provided.dragHandleProps}
                                  className="drag-handle"
                                  src={SHARED_SVGS.GroupIcon}
                                />
                              )}
                              {scheme.name}
                            </div>
                            <div className="primary-font-regular seller-font-size-regular">
                              {scheme.validity}
                            </div>
                            <div>
                              <span
                                className={`status-pill primary-font-regular seller-font-size-regular ${scheme.status === 'Active' ? 'active' : 'coming'}`}
                              >
                                {scheme.status}
                              </span>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    );
                  })}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </div>
      </div>

      {isEditMode && (
        <div className="sequence-sort-order-modal-footer">
          <ZoButton
            variant={'secondaryDanger'}
            onClick={() => setIsEditMode(false)}
            label={'Cancel'}
          />
          <ZoButton onClick={() => {}} label={'Save'} />
        </div>
      )}
    </Drawer>
  );
};
