import React, { useMemo, useState } from 'react';
import './segment-group.scss';
import { Channel as ChannelType, Folder } from '@zonofi/seller-rtk-store';
import { RoutesItem } from '../segment-item/routes-item';
import { RoutesChannel } from '../channel/routesChannel';
import { SVGS } from '@zonofi/commerce-design-system';
import { CircularProgress } from '@mui/material';
import { AddRoutes } from '../add-segment/add-routes';
import { CustomerTeamMemberDrawer, ICustomerTeamMemberDrawerProps } from '../../views/assign-customer-and-team-member-drawer';

interface RoutesGroupProps {
  folders?: Folder[];
  channels?: ChannelType[];
  selectedChannelIds: string[];
  toggleChecked: (id: string, value: boolean) => void;
  onAddFolder?: (newFolder: { parentId: string; name: string }) => void;
  editingRouteId?: string | null;
  editingRouteName?: string;
  setEditingRouteId?: (id: string | null) => void;
  setEditingRouteName?: (name: string) => void;

}

const getSelectedChannelsCount = (
  folder: Folder,
  selectedChannelIds: string[]
): number => {
  let count = 0;

  if (folder.channels) {
    count += folder.channels.filter((channel) =>
      selectedChannelIds.includes(channel.id)
    ).length;
  }

  if (folder.subFolders) {
    folder.subFolders.forEach((subFolder) => {
      count += getSelectedChannelsCount(subFolder, selectedChannelIds);
    });
  }

  return count;
};


export const RoutesGroup: React.FC<RoutesGroupProps> = ({
  folders,
  channels,
  selectedChannelIds,
  toggleChecked,
  onAddFolder,
}) => {
  const [expandedFolderId, setExpandedFolderIds] = useState<string[]>([]);

  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const [editingRouteId, setEditingRouteId] = useState<string | null>(null);
  const [editingRouteName, setEditingRouteName] = useState('');
  const [isRouteUpdating, setIsRouteUpdating] = useState(false);

  // const [isCustomerTeamMemberDrawer, setIsCustomerTeamMemberDrawer] = useState<ICustomerTeamMemberDrawerProps>({
  //   open: false,
  //   type: 'new',
  // });

  const [isCustomerTeamMemberDrawer, setIsCustomerTeamMemberDrawer] = useState(false);

  const [selectedCustomerIds, setSelectedCustomerIds] = useState<string[]>([]);
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>([]);
  const [selectedMemberType, setSelectedMemberType] = useState<'customer' | 'teamMember'>('customer');
  const [refreshChannelData, setRefreshChannelData] = useState(false);
  const [channelId, setChannelId] = useState<string>('');

  const handleMenuOpen = (id: string) => {
    setOpenMenuId(openMenuId === id ? null : id);
  };

  const handleAction = (action: string, folderId: string) => {
    console.log(action, folderId);
    setOpenMenuId(null);
    // Perform action logic...
  };

  const handleEditRoute = (routeId: string, routeName: string) => {
    setEditingRouteId(routeId);
    setEditingRouteName(routeName);
  };

  return (
    <div className="segment-group routesSec primary-font-semibold">
      {folders?.map((item) => {
        const selectedChannelsCount = getSelectedChannelsCount(
          item,
          selectedChannelIds
        );
        const isExpanded = expandedFolderId.includes(item.id);

        const [creatingSubFolderId, setCreatingSubFolderId] = useState<string | null>(null);
        const [subFolderName, setSubFolderName] = useState('');
        const [isSaving, setIsSaving] = useState(false);

        const [renamingFolderId, setRenamingFolderId] = useState<string | null>(null);
        const [renameValue, setRenameValue] = useState('');
        const [isRenaming, setIsRenaming] = useState(false);

        const [deletingFolderId, setDeletingFolderId] = useState<string | null>(null);
        const [deletingFolderName, setDeletingFolderName] = useState<string>('');

        const [creatingRouteInFolderId, setCreatingRouteInFolderId] = useState<string | null>(null);
        const [routeName, setRouteName] = useState('');
        const [isRouteSaving, setIsRouteSaving] = useState(false);

        const [isCustomerTeamMemberDrawer, setIsCustomerTeamMemberDrawer] = useState(false);

        const handleAddSubFolder = (parentId: string) => {
          setCreatingSubFolderId(parentId);
          setSubFolderName('');
        };

        const handleSaveSubFolder = async () => {
          if (!subFolderName || !creatingSubFolderId) return;

          setIsSaving(true);
          await onAddFolder?.({ parentId: creatingSubFolderId, name: subFolderName });
          setIsSaving(false);
          setCreatingSubFolderId(null);
        };

        const handleAction = (action: string, folderId: string, folderName?: string) => {
          setOpenMenuId(null);
          if (action === 'sub-folder') {
            handleAddSubFolder(folderId);
          } else if (action === 'rename') {
            setRenamingFolderId(folderId);
            setRenameValue(folderName || '');
          } else if (action === 'delete') {
            setDeletingFolderId(folderId);
            setDeletingFolderName(folderName || '');
          } else if (action === 'route') {
            setCreatingRouteInFolderId(folderId);
            setRouteName('');
          } else {
            console.log(action, folderId);
            // Other action logic...
          }
        };

        const handleSaveRename = async () => {
          if (!renameValue || !renamingFolderId) return;

          setIsRenaming(true);
          // 🔧 Trigger your rename folder action here
          console.log('Renaming folder', renamingFolderId, 'to', renameValue);
          // await onRenameFolder?.({ id: renamingFolderId, name: renameValue }); // If you pass `onRenameFolder` as a prop
          setIsRenaming(false);
          setRenamingFolderId(null);
        };



        return (
          <div key={item.id} className="segment-group folderSec primary-font-semibold">
            {/* <RoutesItem
              badge={selectedChannelsCount}
              isExpanded={isExpanded}
              toggleExpand={() => {
                if (isExpanded) {
                  setExpandedFolderIds((prev) =>
                    prev.filter((id) => id !== item.id)
                  );
                } else {
                  setExpandedFolderIds((prev) => [...prev, item.id]);
                }
              }}
              text={item.name}
            /> */}
            <div className="segment-group-item">
              <div className="group-header" onMouseEnter={() => { }} onMouseLeave={() => { }}>
                <RoutesItem
                  badge={selectedChannelsCount}
                  isExpanded={isExpanded}
                  toggleExpand={() => {
                    if (isExpanded) {
                      setExpandedFolderIds((prev) => prev.filter((id) => id !== item.id));
                    } else {
                      setExpandedFolderIds((prev) => [...prev, item.id]);
                    }
                  }}
                  text={item.name}
                />
                <div className="more-button">
                  <button onClick={() => handleMenuOpen(item.id)}><SVGS.DotsActiveMenu width={20} height={20} /></button>
                  {openMenuId === item.id && (
                    <div className="dropdown-menu">
                      <button onClick={() => handleAction('sub-folder', item.id)}>Create Sub Folder</button>
                      <button onClick={() => handleAction('route', item.id)}>Create Route</button>
                      <button onClick={() => handleAction('rename', item.id, item.name)}>Rename Folder</button>
                      <button onClick={() => handleAction('delete', item.id)}>Delete Folder</button>
                    </div>
                  )}
                </div>
              </div>
              {isExpanded && (
                <div className="child-segment">
                  <RoutesGroup
                    folders={item.subFolders}
                    channels={item.channels}
                    selectedChannelIds={selectedChannelIds}
                    toggleChecked={toggleChecked}
                    onAddFolder={onAddFolder}
                    editingRouteId={editingRouteId}
                    editingRouteName={editingRouteName}
                    setEditingRouteId={setEditingRouteId}
                    setEditingRouteName={setEditingRouteName}
                  />
                </div>
              )}
              {creatingSubFolderId === item.id && (
                <div className="add-input-container routesSec subFolder primary-font-regular">
                  <input
                    type="text"
                    className="add-input"
                    placeholder="Enter Sub Folder Name"
                    value={subFolderName}
                    onChange={(e) => setSubFolderName(e.target.value)}
                  />
                  {isSaving ? (
                    <div className="loader"><CircularProgress size={'15px'} color={'primary'} /></div>
                  ) : (
                    <>
                      <div className="cancel" onClick={() => setCreatingSubFolderId(null)}>
                        <SVGS.CloseRedIcon />
                      </div>
                      <div
                        onClick={handleSaveSubFolder}
                        className={`save ${subFolderName.length === 0 ? 'disabled' : ''}`}
                      >
                        <SVGS.TickIcon />
                      </div>
                    </>
                  )}
                </div>
              )}
              {renamingFolderId === item.id && (
                <div className="add-input-container routesSec subFolder rename primary-font-regular">
                  <input
                    type="text"
                    className="add-input"
                    placeholder={item.name}
                    value={renameValue}
                    onChange={(e) => setRenameValue(e.target.value)}
                  />
                  {isRenaming ? (
                    <div className="loader"><CircularProgress size={'15px'} color={'primary'} /></div>
                  ) : (
                    <>
                      <div
                        onClick={handleSaveRename}
                        className={`save ${renameValue.length === 0 ? 'disabled' : ''}`}
                      >
                        Save
                      </div>
                      <div className="cancel" onClick={() => setRenamingFolderId(null)}>
                        Cancel
                      </div>
                    </>
                  )}
                </div>
              )}
              {deletingFolderId === item.id && (
                <div className="delete-popup routesSec delete primary-font-regular">
                  <div className="popup-content">
                    <div className="popup-title">Delete Folder</div>
                    <div className="popup-description">
                      Are you sure you want to delete this folder & added routes?
                    </div>
                    <div className="popup-actions">
                      <button className="cancel-btn" onClick={() => setDeletingFolderId(null)}>Cancel</button>
                      <button
                        className="delete-btn"
                        onClick={() => {
                          // 🗑️ Trigger your delete logic here
                          console.log('Deleting folder', deletingFolderId);
                          // await onDeleteFolder?.(deletingFolderId); if you pass delete function via props
                          setDeletingFolderId(null);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {creatingRouteInFolderId === item.id && (
                <div className='createroutesNew'>
                  <AddRoutes
                    type="route"
                    placeHolder="Enter Route Name"
                    onCancel={() => setCreatingRouteInFolderId(null)}
                    onSave={async (routeName, folderId) => {
                      setIsRouteSaving(true);
                      console.log('Saving route:', routeName, 'for folder:', folderId);
                      // ⛏️ Call your API or function here
                      // await onAddRoute?.({ name: routeName, folderId });
                      setIsRouteSaving(false);
                      setCreatingRouteInFolderId(null);
                    }}
                    isAdding={isRouteSaving}
                    value={routeName}
                    setValue={setRouteName}
                    folderList={folders?.map(f => ({ id: f.id, name: f.name })) || []}
                  />
                </div>
              )}

              {editingRouteId && (
                <AddRoutes
                  type="route"
                  isEditMode={true}
                  placeHolder="Edit Route Name"
                  onCancel={() => setEditingRouteId(null)}
                  onSave={async (newName) => {
                    setIsRouteUpdating(true);
                    console.log('Editing route:', editingRouteId, 'to', newName);
                    // TODO: API call to update route
                    setIsRouteUpdating(false);
                    setEditingRouteId(null);
                  }}
                  isAdding={isRouteUpdating}
                  value={editingRouteName}
                  setValue={setEditingRouteName}
                />
              )
              }
            </div>
          </div>
        );
      })}
      {channels?.map((c, id) => {
        const checked = selectedChannelIds.includes(c.id);
        return (
          <RoutesChannel
            id={c.id}
            name={c.channelName}
            isSelected={checked}
            onClick={() => toggleChecked(c.id, !checked)}
            onEditRoute={handleEditRoute}
            editingRouteId={editingRouteId}
            editingRouteName={editingRouteName}
            setEditingRouteId={setEditingRouteId}
            setEditingRouteName={setEditingRouteName}
            isCustomerTeamMemberDrawer={isCustomerTeamMemberDrawer}
            setIsCustomerTeamMemberDrawer={setIsCustomerTeamMemberDrawer}
            key={c.id + id}
          />
        );
      })}
      <CustomerTeamMemberDrawer isOpen={isCustomerTeamMemberDrawer}
        onClose={() => { setIsCustomerTeamMemberDrawer(false) }}
        type={"assign"}
        selectedCustomers={[]}
        refreshCustomerScreen={() => { }}
        channelId={channelId}
        selectedCustomerIds={selectedCustomerIds}
        setSelectedCustomerIds={setSelectedCustomerIds}
        selectedMemberIds={selectedMemberIds}
        setSelectedMemberIds={setSelectedMemberIds}
        selectedMemberType={selectedMemberType}
        setSelectedMemberType={setSelectedMemberType}
        refreshChannelData={refreshChannelData}
        setRefreshChannelData={setRefreshChannelData}
        footerLabel="Assign"
        handleFooterBtnClick={() => {
          // logic to handle assign/save
        }}
        isLoading={false} // or some loading state
        clearSelectedMembers={() => {
          setSelectedCustomerIds([]);
          setSelectedMemberIds([]);
        }}
      />

    </div>
  );
};
