import { Drawer } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import './sequence-sort-order-modal.scss';
import { ZoButton } from '@zonofi/zo-components';
import {
  useUpdateTurnoverSchemeSortOrderMutation,
  useAppSelector,
  getWorkspaceId,
  useLazyGetTurnoverConfigQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { SlabSettingsTab, SlabSettingsTabFooter } from './slab-settings-tab';

type SchemeStatus = 'Active' | 'Coming Soon' | 'Upcoming' | 'Expired';

interface TurnoverScheme {
  id: string;
  name: string;
  validity: string;
  status: SchemeStatus;
  schemeCode?: string;
  startDate?: string;
  endDate?: string;
  sortOrder?: number | null;
  createdAt?: string | null;
  is_disabled?: boolean;
}

interface Props {
  onCloseDrawer: () => void;
  schemes: TurnoverScheme[];
  isLoading?: boolean;
  onSaveSuccess?: () => void;
  /** When provided, "config settings" link in slab tab opens this (e.g. open config/turnover drawer) instead of navigating. */
  onOpenConfigSettings?: () => void;
}

export const SequenceSortOrderModal: React.FC<Props> = ({
  onCloseDrawer,
  schemes: initialSchemes,
  isLoading: isLoadingSchemes = false,
  onSaveSuccess,
  onOpenConfigSettings,
}) => {
  const [schemes, setSchemes] = useState<TurnoverScheme[]>(initialSchemes);
  const [isEditMode, setIsEditMode] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [isSavingSlabs, setIsSavingSlabs] = useState(false);
  const [isSlabEditMode, setIsSlabEditMode] = useState(false);
  const slabSettingsTabRef = React.useRef<any>(null);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [updateSortOrder, { isLoading: isUpdating }] =
    useUpdateTurnoverSchemeSortOrderMutation();
  const [fetchTurnoverConfig] = useLazyGetTurnoverConfigQuery();

  // Fetch scheme type from config settings
  const [schemeTypeFromConfig, setSchemeTypeFromConfig] = useState<
    'POINTS' | 'VALUE'
  >('VALUE');

  // Fetch scheme type on mount
  React.useEffect(() => {
    const fetchSchemeType = async () => {
      if (!workspaceId) {
        return;
      }

      try {
        const response = await fetchTurnoverConfig({
          workspaceId: workspaceId,
          sellerWorkspaceId: workspaceId,
        }).unwrap();

        // Extract scheme type from config.schema_type
        // Map "Value based" -> "VALUE", "Points based" -> "POINTS"
        const schemaType = (response?.config as any)?.schema_type;
        if (schemaType) {
          const normalizedType = schemaType.toLowerCase().trim();
          if (normalizedType.includes('point')) {
            setSchemeTypeFromConfig('POINTS');
          } else if (normalizedType.includes('value')) {
            setSchemeTypeFromConfig('VALUE');
          } else {
            // Default to 'VALUE' if unknown
            setSchemeTypeFromConfig('VALUE');
          }
        } else {
          // Default to 'VALUE' if not found
          setSchemeTypeFromConfig('VALUE');
        }
      } catch (error) {
        console.error('Error fetching scheme type from config:', error);
        // Default to 'VALUE' on error
        setSchemeTypeFromConfig('VALUE');
      }
    };

    fetchSchemeType();
  }, [workspaceId, fetchTurnoverConfig]);

  // Handle edit mode change from slab settings tab
  const handleSlabEditModeChange = (isEdit: boolean) => {
    setIsSlabEditMode(isEdit);
  };

  // Sort schemes based on sort_order: items with sort_order > 0 first (ascending), then items with 0/null at bottom (by created_at desc)
  const sortSchemesBySortOrder = React.useCallback(
    (schemesToSort: TurnoverScheme[]): TurnoverScheme[] => {
      return [...schemesToSort].sort((a, b) => {
        const sortOrderA = a.sortOrder ?? 0;
        const sortOrderB = b.sortOrder ?? 0;

        // Items with sort_order > 0 come first, sorted ascending
        if (sortOrderA > 0 && sortOrderB > 0) {
          return sortOrderA - sortOrderB;
        }
        // Items with sort_order > 0 come before items with 0/null
        if (sortOrderA > 0 && sortOrderB <= 0) {
          return -1;
        }
        if (sortOrderA <= 0 && sortOrderB > 0) {
          return 1;
        }
        // Both have 0/null, sort by created_at desc
        const createdA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const createdB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return createdB - createdA;
      });
    },
    []
  );

  // Update schemes when props change and sort them
  React.useEffect(() => {
    console.log(
      '[SequenceSortOrderModal] Initial schemes received (unsorted):',
      {
        count: initialSchemes.length,
        schemes: initialSchemes.map((s) => ({
          id: s.id,
          name: s.name,
          schemeCode: s.schemeCode,
          sortOrder: s.sortOrder,
          createdAt: s.createdAt,
          is_disabled: s.is_disabled,
        })),
      }
    );

    const sorted = sortSchemesBySortOrder(initialSchemes);
    console.log('[SequenceSortOrderModal] Schemes after sorting:', {
      count: sorted.length,
      schemes: sorted.map((s, index) => ({
        position: index + 1,
        id: s.id,
        name: s.name,
        schemeCode: s.schemeCode,
        sortOrder: s.sortOrder,
        is_disabled: s.is_disabled,
      })),
    });

    setSchemes(sorted);
  }, [initialSchemes, sortSchemesBySortOrder]);

  const onDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = Array.from(schemes);
    const [moved] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, moved);

    console.log('[SequenceSortOrderModal] Drag ended - New order:', {
      movedItem: {
        id: moved.id,
        name: moved.name,
        schemeCode: moved.schemeCode,
      },
      fromIndex: result.source.index,
      toIndex: result.destination.index,
      newOrder: items.map((s, index) => ({
        index: index + 1,
        id: s.id,
        name: s.name,
        schemeCode: s.schemeCode,
      })),
    });

    setSchemes(items);
  };

  const handleSave = async () => {
    if (!workspaceId) {
      console.error('Workspace ID is required');
      return;
    }

    try {
      const sortOrderData = schemes.map((scheme, index) => ({
        id: scheme.id,
        sortOrder: index + 1,
      }));

      console.log('[SequenceSortOrderModal] Saving sort order - Payload:', {
        sellerWorkspaceId: workspaceId,
        schemes: sortOrderData,
        schemesWithNames: sortOrderData.map((item) => {
          const scheme = schemes.find((s) => s.id === item.id);
          return {
            ...item,
            name: scheme?.name,
            schemeCode: scheme?.schemeCode,
          };
        }),
      });

      const response = await updateSortOrder({
        sellerWorkspaceId: workspaceId,
        schemes: sortOrderData,
      }).unwrap();

      console.log(
        '[SequenceSortOrderModal] Sort order updated successfully - Response:',
        response
      );
      console.log(
        '[SequenceSortOrderModal] Current schemes state after save:',
        {
          count: schemes.length,
          schemes: schemes.map((s, index) => ({
            index: index + 1,
            id: s.id,
            name: s.name,
            schemeCode: s.schemeCode,
            expectedSortOrder: index + 1,
          })),
        }
      );

      setIsEditMode(false);
      // Call onSaveSuccess callback to refetch the list
      if (onSaveSuccess) {
        console.log(
          '[SequenceSortOrderModal] Calling onSaveSuccess to refetch list...'
        );
        onSaveSuccess();
      }
      // Optionally close the drawer or show success message
    } catch (error) {
      console.error(
        '[SequenceSortOrderModal] Error updating sort order:',
        error
      );
      // Optionally show error message
    }
  };

  const handleCancel = () => {
    setIsEditMode(false);
    // Optionally reset schemes to original order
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
            Settings
          </div>
        </div>
        <div className="sequence-sort-order-modal-header-right">
          {activeTab === 0 && !isEditMode && (
            <img
              src={SHARED_SVGS.EditBlackIcon}
              alt=""
              onClick={() => setIsEditMode(true)}
              className="sequence-sort-order-modal-header-right-edit-button"
            />
          )}
          {activeTab === 1 && !isSlabEditMode && (
            <img
              src={SHARED_SVGS.EditBlackIcon}
              alt=""
              onClick={() => {
                if (slabSettingsTabRef.current) {
                  slabSettingsTabRef.current.handleEdit();
                }
              }}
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

      <div className="sequence-sort-order-modal-tabs">
        <div
          className={`sequence-sort-order-modal-tab ${
            activeTab === 0 ? 'active' : ''
          }`}
          onClick={() => setActiveTab(0)}
        >
          Sequence
        </div>
        <div
          className={`sequence-sort-order-modal-tab ${
            activeTab === 1 ? 'active' : ''
          }`}
          onClick={() => setActiveTab(1)}
        >
          Slabs
        </div>
      </div>

      <div className="sequence-sort-order-modal-body">
        {activeTab === 0 ? (
          // Sort Order Tab
          <>
            {isLoadingSchemes ? (
              <div className="sequence-sort-order-modal-body-empty">
                Loading schemes...
              </div>
            ) : schemes.length === 0 ? (
              <div className="sequence-sort-order-modal-body-empty">
                No schemes found
              </div>
            ) : (
              <>
                <span className="sequence-sort-order-modal-body-text primary-font-regular">
                  Define the sort order(sequence) of the turnover schemes.
                </span>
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
                                        className={`status-pill primary-font-regular seller-font-size-regular ${
                                          scheme.is_disabled
                                            ? 'disabled'
                                            : scheme.status === 'Active'
                                              ? 'active'
                                              : scheme.status === 'Upcoming'
                                                ? 'coming'
                                                : scheme.status === 'Expired'
                                                  ? 'expired'
                                                  : 'coming'
                                        }`}
                                      >
                                        {scheme.is_disabled
                                          ? 'Disabled'
                                          : scheme.status}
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
              </>
            )}
          </>
        ) : (
          // Slab Settings Tab
          <SlabSettingsTab
            ref={slabSettingsTabRef}
            schemeType={schemeTypeFromConfig}
            onSaveSuccess={onSaveSuccess}
            onEditModeChange={handleSlabEditModeChange}
            onOpenConfigSettings={onOpenConfigSettings}
          />
        )}
      </div>

      {activeTab === 0 && isEditMode && (
        <div className="sequence-sort-order-modal-footer">
          <ZoButton
            variant="secondaryDanger"
            onClick={handleCancel}
            label="Cancel"
            disabled={isUpdating}
            className="sequence-sort-order-modal-footer-cancel"
          />
          <ZoButton
            variant="primary"
            onClick={handleSave}
            label={isUpdating ? 'Saving...' : 'Save'}
            disabled={isUpdating}
            className="sequence-sort-order-modal-footer-save"
          />
        </div>
      )}
      {activeTab === 1 && isSlabEditMode && (
        <div className="sequence-sort-order-modal-footer">
          <SlabSettingsTabFooter
            onCancel={() => {
              if (slabSettingsTabRef.current) {
                slabSettingsTabRef.current.handleCancel();
                setIsSlabEditMode(false);
              }
            }}
            onSave={async () => {
              if (slabSettingsTabRef.current) {
                setIsSavingSlabs(true);
                try {
                  await slabSettingsTabRef.current.handleSave();
                  setIsSlabEditMode(false);
                } finally {
                  setIsSavingSlabs(false);
                }
              }
            }}
            isSaving={isSavingSlabs}
          />
        </div>
      )}
    </Drawer>
  );
};
