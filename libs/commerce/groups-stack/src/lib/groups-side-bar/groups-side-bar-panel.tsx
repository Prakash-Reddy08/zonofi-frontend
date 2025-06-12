import React, { useState, MouseEvent } from 'react';
import {
  Collapse,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Popover,
  MenuList,
  MenuItem,
  TextField,
  CircularProgress,
  Typography,
} from '@mui/material';
import {
  MoreVert as MoreVertIcon,
  Close as CloseIcon,
  Check as CheckIcon,
} from '@mui/icons-material';
import { GetString } from '@zonofi/zo-components';
import './groups-side-bar.scss';
import { CustomerGroupType, FolderItem } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';

interface GroupsSidebarPanelProps {
  foldersData: {
    data: FolderItem[];
    isLoading: boolean;
    isError: boolean;
  };
  setSelectedCustomerGroupType: React.Dispatch<
    React.SetStateAction<CustomerGroupType>
  >;
  onCreateFolder: (payload: {
    name: string;
    parentId: string;
    type: CustomerGroupType;
  }) => void;
  onRenameFolder: (payload: { folderId: string; name: string }) => void;
  onMoveFolder: (payload: { parentId: string; folderId: string }) => void;
  onDeleteFolder: (payload: { folderId: string }) => void;
  onRenameGroup: (payload: {
    groupId: string;
    name: string;
    type: CustomerGroupType;
  }) => void;

  onMoveGroup: (payload: { groupId: string; parentId: string }) => void;
  onDeleteGroup: (payload: { groupId: string }) => void;
  setCreateGroupDrawerState: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      type: CustomerGroupType;
    }>
  >;
}

type MenuTarget =
  | {
      kind: 'FOLDER';
      id: string;
      name: string;
      rootType?: CustomerGroupType;
    }
  | {
      kind: 'GROUP';
      id: string;
      name: string;
      type: CustomerGroupType;
    };

export const GroupsSidebarPanel: React.FC<GroupsSidebarPanelProps> = ({
  foldersData,
  onCreateFolder,
  onRenameFolder,
  onMoveFolder,
  onDeleteFolder,
  onRenameGroup,
  onMoveGroup,
  onDeleteGroup,
  setCreateGroupDrawerState,
  setSelectedCustomerGroupType,
}) => {
  const { data: folders, isLoading, isError } = foldersData;

  // only first two are roots
  const segRoot = folders[0];
  const routeRoot = folders[1];
  const roots: Array<{ node: FolderItem; type: CustomerGroupType }> = [];
  if (segRoot) roots.push({ node: segRoot, type: 'SEGMENT' });
  if (routeRoot) roots.push({ node: routeRoot, type: 'ROUTE' });

  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [menuTarget, setMenuTarget] = useState<MenuTarget | null>(null);

  // inline-create state
  const [createState, setCreateState] = useState<{
    parentId: string;
    type: CustomerGroupType;
    placeholder: string;
  } | null>(null);
  const [newName, setNewName] = useState('');

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const openMenu = (e: MouseEvent<HTMLElement>, target: MenuTarget) => {
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
    setMenuTarget(target);
  };
  const closeMenu = () => {
    setAnchorEl(null);
    setMenuTarget(null);
  };

  if (isLoading) return <CircularProgress />;
  if (isError)
    return (
      <Typography color="error">
        <GetString text="Error loading folders" />
      </Typography>
    );

  const renderFolderMenu = () => {
    if (!menuTarget || menuTarget.kind !== 'FOLDER') return null;
    const { id, name, rootType } = menuTarget;

    return (
      <Popover
        open
        anchorEl={anchorEl}
        onClose={closeMenu}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        classes={{ paper: 'groups-sidebar__menu' }}
      >
        <MenuList>
          {rootType ? (
            <>
              <MenuItem
                onClick={() => {
                  setCreateState({
                    parentId: id,
                    type: rootType,
                    placeholder: 'Enter Folder Name',
                  });
                  closeMenu();
                }}
              >
                <GetString text="Create New Folder" fontStyle="semibold" />
              </MenuItem>
              <MenuItem
                onClick={() => {
                  setCreateState({
                    parentId: id,
                    type: rootType,
                    placeholder:
                      rootType === 'SEGMENT'
                        ? 'Enter Segment Name'
                        : 'Enter Route Name',
                  });
                  closeMenu();
                }}
              >
                <GetString
                  text={
                    rootType === 'SEGMENT' ? 'Create Segment' : 'Create Route'
                  }
                  fontStyle="semibold"
                />
              </MenuItem>
            </>
          ) : (
            <>
              <MenuItem
                onClick={() => {
                  setCreateState({
                    parentId: id,
                    type: 'ROUTE',
                    placeholder: 'Enter Route Name',
                  });
                  closeMenu();
                }}
              >
                <GetString text="Create Route" fontStyle="semibold" />
              </MenuItem>
              <MenuItem
                onClick={() => {
                  setCreateState({
                    parentId: id,
                    type: 'SEGMENT',
                    placeholder: 'Enter Sub Folder Name',
                  });
                  closeMenu();
                }}
              >
                <GetString text="Create Sub Folder" fontStyle="semibold" />
              </MenuItem>
              <MenuItem
                onClick={() => {
                  const nn = window.prompt('Rename folder', name);
                  if (nn?.trim()) {
                    onRenameFolder({ folderId: id, name: nn.trim() });
                  }
                  closeMenu();
                }}
              >
                <GetString text="Rename Folder" fontStyle="semibold" />
              </MenuItem>
              <MenuItem
                onClick={() => {
                  const np = window.prompt('Target parent folder ID', '');
                  if (np) onMoveFolder({ parentId: np, folderId: id });
                  closeMenu();
                }}
              >
                <GetString text="Move Folder" fontStyle="semibold" />
              </MenuItem>
              <MenuItem
                onClick={() => {
                  if (window.confirm('Delete this folder & its routes?')) {
                    onDeleteFolder({ folderId: id });
                  }
                  closeMenu();
                }}
              >
                <GetString
                  text="Delete Folder"
                  fontStyle="semibold"
                  fontColor="#D32F2F"
                />
              </MenuItem>
            </>
          )}
        </MenuList>
      </Popover>
    );
  };

  const renderGroupMenu = () => {
    if (!menuTarget || menuTarget.kind !== 'GROUP') return null;
    const { id, name, type } = menuTarget;

    return (
      <Popover
        open
        anchorEl={anchorEl}
        onClose={closeMenu}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        classes={{ paper: 'groups-sidebar__menu' }}
      >
        <MenuList>
          <MenuItem
            onClick={() => {
              const nn = window.prompt('Rename route', name);
              if (nn?.trim())
                onRenameGroup({ groupId: id, name: nn.trim(), type });
              closeMenu();
            }}
          >
            <GetString text="Rename Route" fontStyle="semibold" />
          </MenuItem>
          <MenuItem
            onClick={() => {
              const np = window.prompt('Target folder ID', '');
              if (np) onMoveGroup({ groupId: id, parentId: np });
              closeMenu();
            }}
          >
            <GetString text="Move Route" fontStyle="semibold" />
          </MenuItem>
          <MenuItem
            onClick={() => {
              if (window.confirm('Delete this route?'))
                onDeleteGroup({ groupId: id });
              closeMenu();
            }}
          >
            <GetString
              text="Delete Route"
              fontStyle="semibold"
              fontColor="#D32F2F"
            />
          </MenuItem>
        </MenuList>
      </Popover>
    );
  };

  const renderFolder = (
    folder: FolderItem,
    level: number,
    rootType?: CustomerGroupType
  ) => {
    const isExpanded = expanded.has(folder.id);

    return (
      <div key={folder.id} className={`groups-sidebar__folder level-${level}`}>
        <ListItemButton onClick={() => toggle(folder.id)}>
          <ListItemIcon>
            {isExpanded ? (
              <img src={SHARED_SVGS.FolderMaximize} />
            ) : (
              <img src={SHARED_SVGS.FolderMinimise} />
            )}
          </ListItemIcon>
          <ListItemIcon>
            <img src={SHARED_SVGS.FolderIcon} />
          </ListItemIcon>
          <ListItemText primary={<GetString text={folder.name} />} />
          <MoreVertIcon
            className="groups-sidebar__kebab"
            onClick={(e) =>
              //@ts-ignore
              openMenu(e, {
                kind: 'FOLDER',
                id: folder.id,
                name: folder.name,
                rootType: level === 0 ? rootType : undefined,
              })
            }
          />
        </ListItemButton>

        <Collapse in={isExpanded} timeout="auto" unmountOnExit>
          <List disablePadding>
            {createState?.parentId === folder.id && (
              <ListItem className="groups-sidebar__create-row">
                <TextField
                  placeholder={createState.placeholder}
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  size="small"
                  variant="outlined"
                  className="groups-sidebar__create-input"
                />
                <CloseIcon
                  className="groups-sidebar__create-cancel"
                  onClick={() => {
                    setCreateState(null);
                    setNewName('');
                  }}
                />
                <CheckIcon
                  className="groups-sidebar__create-confirm"
                  onClick={() => {
                    if (newName.trim()) {
                      onCreateFolder({
                        name: newName.trim(),
                        parentId: folder.id,
                        type: createState.type,
                      });
                    }
                    setCreateState(null);
                    setNewName('');
                  }}
                />
              </ListItem>
            )}

            {folder.customerGroups.map((cg) => (
              <ListItem key={cg.id} className="groups-sidebar__route">
                <ListItemText
                  primary={<GetString text={cg.name} />}
                  secondary={
                    <GetString
                      text={`Customers: ${cg.customerCount}`}
                      fontStyle="regular"
                    />
                  }
                />
                <MoreVertIcon
                  className="groups-sidebar__kebab"
                  onClick={(e) =>
                    //@ts-ignore
                    openMenu(e, {
                      kind: 'GROUP',
                      id: cg.id,
                      name: cg.name,
                      type: cg.customerGroupType,
                    })
                  }
                />
              </ListItem>
            ))}

            {folder.subFolders.map((sub) => renderFolder(sub, level + 1))}
          </List>
        </Collapse>
      </div>
    );
  };

  return (
    <div className="groups-sidebar-panel">
      <List disablePadding>
        {roots.map((r) => renderFolder(r.node, 0, r.type))}
      </List>
      {renderFolderMenu()}
      {renderGroupMenu()}
    </div>
  );
};
