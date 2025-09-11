import React, { useState, MouseEvent, useEffect, useRef } from 'react';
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
  Skeleton,
} from '@mui/material';
import { MoreVert as MoreVertIcon } from '@mui/icons-material';
import { GetString, ZoInputText } from '@zonofi/zo-components';
import './groups-side-bar.scss';
import {
  CustomerGroupType,
  FolderItem,
  SegmentRule,
  dispatch,
  updateSearchActive,
} from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  globalStyles,
} from '@zonofi/shared';
import MoveFolderPopover from '../move-folder/move-folder';

interface GroupsSidebarPanelProps {
  foldersData: {
    data: FolderItem[];
    isLoading: boolean;
    isError: boolean;
  };
  searchText: string;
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
  onDeleteFolder: (payload: {
    folderId: string;
    type: CustomerGroupType;
  }) => void;
  onRenameGroup: (payload: {
    groupId: string;
    name: string;
    type: CustomerGroupType;
    emojiId: string;
    isAutomatic?: boolean;
    customerGroupRules?: SegmentRule[];
  }) => void;

  onMoveGroup: (payload: { groupId: string; parentId: string }) => void;
  onDeleteGroup: (payload: {
    groupId: string;
    type: CustomerGroupType;
  }) => void;
  setCreateGroupDrawerState: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      type: CustomerGroupType;
      groupId: string;
      isEdit: boolean;
    }>
  >;
  selectedCustomerGroupType: CustomerGroupType;
  setSelectedGroupId: React.Dispatch<React.SetStateAction<string>>;
  selectedGroupId: string;
  selectedMember: {
    id: string;
    emojiId: string;
    name: string;
    isAutomatic: boolean;
  };
  setOpenWorkflowDrawer: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      id: string;
    }>
  >;
  setSelectedMember: React.Dispatch<
    React.SetStateAction<{
      id: string;
      emojiId: string;
      name: string;
      isAutomatic: boolean;
    }>
  >;
}

type MenuTarget =
  | {
      kind: 'FOLDER';
      id: string;
      name: string;
      rootType: CustomerGroupType;
      isRoot: boolean;
    }
  | {
      kind: 'GROUP';
      id: string;
      emojiId: string;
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
  searchText,
  setCreateGroupDrawerState,
  setSelectedCustomerGroupType,
  selectedCustomerGroupType,
  setOpenWorkflowDrawer,
  setSelectedGroupId,
  setSelectedMember,
  selectedMember,
  selectedGroupId,
}) => {
  const { data } = foldersData;

  const folders = data;

  // only first three are roots
  const segRoot = folders?.find((x) => x?.name === 'Segments');
  const routeRoot = folders?.find((x) => x?.name === 'Routes');
  const LifeCycleRoot = folders?.find(
    (x) => x?.customerGroupType === 'CUSTOMER_LIFE_CYCLE'
  );
  const roots: Array<{ node: FolderItem; type: CustomerGroupType }> = [];
  if (LifeCycleRoot)
    roots.push({ node: LifeCycleRoot, type: 'CUSTOMER_LIFE_CYCLE' });
  if (segRoot) roots.push({ node: segRoot, type: 'SEGMENT' });
  if (routeRoot) roots.push({ node: routeRoot, type: 'ROUTE' });

  const seeded = useRef(false);
  const hasUpdatedRef = useRef(false);

  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [menuTarget, setMenuTarget] = useState<MenuTarget | null>(null);

  const [moveAnchor, setMoveAnchor] = useState<HTMLElement | null>(null);
  const [isMoving, setIsMoving] = useState(false);
  const [onMove, setOnMove] = useState<{
    isFolder: boolean;
    id: string;
  }>({
    isFolder: false,
    id: '',
  });

  useEffect(() => {
    if (!seeded.current && roots.length) {
      const toExpand = new Set<string>();
      roots.forEach(({ node }) => {
        toExpand.add(node.id);
        node.subFolders.forEach((child) => toExpand.add(child.id));
      });
      setExpanded(toExpand);
      seeded.current = true;
    }
  }, [roots]);

  const onMoveClick = (e: React.MouseEvent<HTMLElement>) => {
    setMoveAnchor(e.currentTarget);
    setIsMoving(true);
  };

  const [createState, setCreateState] = useState<{
    parentId: string;
    type: CustomerGroupType;
    placeholder: string;
  } | null>(null);

  const [renameState, setRenameState] = useState<{
    folderId?: string;
    groupId?: string;
    name: string;
    type: CustomerGroupType;
    placeholder: string;
    isFolder: boolean;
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
  const items = Array.from({ length: 30 }, (_, index) => `Item ${index + 1}`);

  const renderFolderMenu = () => {
    if (!menuTarget || menuTarget.kind !== 'FOLDER') return null;
    const { id, name, rootType, isRoot } = menuTarget;

    return (
      <Popover
        open
        anchorEl={anchorEl}
        onClose={() => {
          setSelectedGroupId('');
          closeMenu();
        }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        classes={{ paper: 'groups-sidebar__menu' }}
      >
        <MenuList>
          {isRoot ? (
            <>
              <MenuItem
                sx={{
                  backgroundColor: 'transparent',
                  '&:hover': {
                    backgroundColor: '#EBF6FD',
                  },
                  '&:focus': {
                    backgroundColor: '#EBF6FD',
                  },
                }}
                onClick={() => {
                  setCreateState({
                    parentId: id,
                    type: rootType,
                    placeholder: 'Enter Folder Name',
                  });
                  closeMenu();
                }}
              >
                <img src={SHARED_SVGS.FolderGrey} alt="" />
                <GetString
                  text="Create New Folder"
                  style={{ ...globalStyles.mL10 }}
                />
              </MenuItem>
              <MenuItem
                sx={{
                  backgroundColor: 'transparent',
                  '&:hover': {
                    backgroundColor: '#EBF6FD',
                  },
                  '&:focus': {
                    backgroundColor: '#EBF6FD',
                  },
                }}
                onClick={() => {
                  setCreateGroupDrawerState({
                    open: true,
                    type: rootType,
                    groupId: '',
                    isEdit: true,
                  });
                  setSelectedGroupId(id);
                  setSelectedCustomerGroupType(rootType);
                  closeMenu();
                }}
              >
                <img src={SHARED_SVGS.PlusOutline} alt="" />
                <GetString
                  text={
                    rootType === 'SEGMENT'
                      ? 'Create Segment'
                      : rootType === 'CUSTOMER_LIFE_CYCLE'
                        ? 'Create New Group'
                        : 'Create Route'
                  }
                  style={{ ...globalStyles.mL10 }}
                />
              </MenuItem>

              {rootType === 'CUSTOMER_LIFE_CYCLE' && (
                <>
                  <div
                    style={{
                      backgroundColor: '#D9D9D9',
                      height: '1px',
                      width: '100%',
                    }}
                  />
                  <MenuItem
                    sx={{
                      backgroundColor: 'transparent',
                      '&:hover': {
                        backgroundColor: '#EBF6FD',
                      },
                      '&:focus': {
                        backgroundColor: '#EBF6FD',
                      },
                    }}
                    onClick={() => {
                      setOpenWorkflowDrawer({ open: true, id: '' });
                      closeMenu();
                    }}
                  >
                    <img src={SHARED_SVGS.WorkFlow} alt="" />
                    <GetString
                      text={'View Workflow'}
                      style={{ ...globalStyles.mL10 }}
                    />
                  </MenuItem>
                </>
              )}
            </>
          ) : (
            <>
              <MenuItem
                sx={{
                  backgroundColor: 'transparent',
                  '&:hover': {
                    backgroundColor: '#EBF6FD',
                  },
                  '&:focus': {
                    backgroundColor: '#EBF6FD',
                  },
                }}
                onClick={() => {
                  setCreateGroupDrawerState({
                    open: true,
                    type: rootType,
                    groupId: '',
                    isEdit: true,
                  });
                  setSelectedCustomerGroupType(rootType);
                  closeMenu();
                  setSelectedGroupId(id);
                }}
              >
                <img src={SHARED_SVGS.PlusOutline} alt="" />
                <GetString
                  text={`Create ${
                    rootType === 'ROUTE'
                      ? 'Route'
                      : rootType === 'CUSTOMER_LIFE_CYCLE'
                        ? 'New Group'
                        : 'Segment'
                  }`}
                  style={{ ...globalStyles.mL10 }}
                />
              </MenuItem>

              <MenuItem
                sx={{
                  backgroundColor: 'transparent',
                  '&:hover': {
                    backgroundColor: '#EBF6FD',
                  },
                  '&:focus': {
                    backgroundColor: '#EBF6FD',
                  },
                }}
                onClick={() => {
                  setCreateState({
                    parentId: id,
                    type: rootType,
                    placeholder: 'Enter Sub Folder Name',
                  });
                  closeMenu();
                  setSelectedGroupId('');
                }}
              >
                <img src={SHARED_SVGS.FolderGrey} alt="" />
                <GetString
                  text="Create Sub Folder"
                  style={{ ...globalStyles.mL10 }}
                />
              </MenuItem>

              <MenuItem
                sx={{
                  backgroundColor: 'transparent',
                  '&:hover': {
                    backgroundColor: '#EBF6FD',
                  },
                  '&:focus': {
                    backgroundColor: '#EBF6FD',
                  },
                }}
                onClick={() => {
                  setNewName(name);
                  setRenameState({
                    folderId: id,
                    name: name,
                    type: rootType,
                    placeholder: `Rename Folder`,
                    isFolder: true,
                  });
                  closeMenu();
                }}
              >
                <img src={SHARED_SVGS.Rename} alt="" />
                <GetString
                  text="Rename Folder"
                  style={{ ...globalStyles.mL8 }}
                />
              </MenuItem>
              <MenuItem
                sx={{
                  backgroundColor: 'transparent',
                  '&:hover': {
                    backgroundColor: '#EBF6FD',
                  },
                  '&:focus': {
                    backgroundColor: '#EBF6FD',
                  },
                }}
                onClick={(e) => {
                  onMoveClick(e);
                  setOnMove({ isFolder: true, id: id });
                  setSelectedCustomerGroupType(rootType);
                }}
              >
                <img src={SHARED_SVGS.MoveChannelIcon} alt="" />
                <GetString
                  text="Move Folder"
                  style={{ ...globalStyles.mL10 }}
                />
              </MenuItem>
              <MenuItem
                sx={{
                  backgroundColor: 'transparent',
                  '&:hover': {
                    backgroundColor: '#EBF6FD',
                  },
                  '&:focus': {
                    backgroundColor: '#EBF6FD',
                  },
                }}
                onClick={() => {
                  onDeleteFolder({ folderId: id, type: rootType });
                  closeMenu();
                  setSelectedGroupId('');
                }}
              >
                <img src={SHARED_SVGS.TrashIcon} alt="" />
                <GetString
                  text="Delete Folder"
                  fontColor="#D32F2F"
                  style={{ ...globalStyles.mL10 }}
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
    const type_ =
      type === 'SEGMENT'
        ? 'Segment'
        : type === 'CUSTOMER_LIFE_CYCLE'
          ? 'Customer Life Cycle'
          : 'Route';
    return (
      <Popover
        open
        anchorEl={anchorEl}
        onClose={() => {
          closeMenu();
          setSelectedGroupId('');
        }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        classes={{ paper: 'groups-sidebar__menu' }}
      >
        <MenuList>
          <MenuItem
            sx={{
              backgroundColor: 'transparent',
              '&:hover': {
                backgroundColor: '#EBF6FD',
              },
              '&:focus': {
                backgroundColor: '#EBF6FD',
              },
            }}
            onClick={() => {
              setNewName(name.trim());
              setRenameState({
                groupId: id,
                name: name.trim(),
                type: type,
                placeholder: `Rename ${type_}`,
                isFolder: false,
              });
              closeMenu();
            }}
          >
            <img src={SHARED_SVGS.Rename} alt="" />
            <GetString
              text={
                type === 'CUSTOMER_LIFE_CYCLE' ? 'Rename' : `Rename ${type_}`
              }
              style={{ ...globalStyles.mL10 }}
            />
          </MenuItem>

          <MenuItem
            sx={{
              backgroundColor: 'transparent',
              '&:hover': {
                backgroundColor: '#EBF6FD',
              },
              '&:focus': {
                backgroundColor: '#EBF6FD',
              },
            }}
            onClick={(e) => {
              setCreateGroupDrawerState({
                open: true,
                type: type,
                groupId: id,
                isEdit: false,
              });
              setSelectedCustomerGroupType(type);
              setSelectedGroupId(id);
              closeMenu();
            }}
          >
            <img src={SHARED_SVGS.ViewEye} alt="" />
            <GetString text={`View Details`} style={{ ...globalStyles.mL10 }} />
          </MenuItem>

          <MenuItem
            sx={{
              backgroundColor: 'transparent',
              '&:hover': {
                backgroundColor: '#EBF6FD',
              },
              '&:focus': {
                backgroundColor: '#EBF6FD',
              },
            }}
            onClick={(e) => {
              setCreateGroupDrawerState({
                open: true,
                type: type,
                groupId: id,
                isEdit: true,
              });
              setSelectedCustomerGroupType(type);
              setSelectedGroupId(id);
              closeMenu();
            }}
          >
            <img src={SHARED_SVGS.EditIconBlack} alt="" />
            <GetString text={`Modify`} style={{ ...globalStyles.mL10 }} />
          </MenuItem>

          <MenuItem
            sx={{
              backgroundColor: 'transparent',
              '&:hover': {
                backgroundColor: '#EBF6FD',
              },
              '&:focus': {
                backgroundColor: '#EBF6FD',
              },
            }}
            onClick={(e) => {
              onMoveClick(e);
              setOnMove({ isFolder: false, id: id });
              setSelectedCustomerGroupType(type);
              // closeMenu();
            }}
          >
            <img src={SHARED_SVGS.MoveChannelIcon} alt="" />
            <GetString
              text={`Move ${type_ === 'Customer Life Cycle' ? 'Group' : type_}`}
              style={{ ...globalStyles.mL10 }}
            />
          </MenuItem>

          <MenuItem
            sx={{
              backgroundColor: 'transparent',
              '&:hover': {
                backgroundColor: '#EBF6FD',
              },
              '&:focus': {
                backgroundColor: '#EBF6FD',
              },
            }}
            onClick={() => {
              onDeleteGroup({ groupId: id, type: type });
              closeMenu();
            }}
          >
            <img src={SHARED_SVGS.TrashIcon} alt="" />
            <GetString
              text={
                type === 'CUSTOMER_LIFE_CYCLE' ? 'Delete' : `Delete ${type_}`
              }
              fontColor="#D32F2F"
              style={{ ...globalStyles.mL10 }}
            />
          </MenuItem>
        </MenuList>
      </Popover>
    );
  };

  const renderFolder = (
    folder: FolderItem,
    level: number,
    rootType?: CustomerGroupType,
    isRoot?: boolean
  ) => {
    const isExpanded = expanded.has(folder.id);
    if (!hasUpdatedRef.current && folder?.customerGroups?.length > 0) {
      hasUpdatedRef.current = true;
      setSelectedMember({
        id: folder?.customerGroups[0]?.id,
        emojiId: folder?.customerGroups[0]?.emojiId,
        name: folder?.customerGroups[0]?.name,
        isAutomatic: folder?.customerGroups[0]?.isAutomatic,
      });
      setSelectedGroupId(folder?.customerGroups[0]?.id);
    }

    return (
      <div key={folder.id} className={`groups-sidebar__folder level-${level}`}>
        <ListItemButton
          onClick={() => {
            toggle(folder.id);
            if (rootType !== selectedCustomerGroupType) {
              setSelectedCustomerGroupType(rootType || 'ROUTE');
            }
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 'unset',
            }}
          >
            {(folder?.subFolders?.length > 0 ||
              folder?.customerGroups?.length > 0) &&
              (isExpanded ? (
                <img src={SHARED_SVGS.FolderMaximize} alt="" />
              ) : (
                <img
                  src={SHARED_SVGS.FolderMinimise}
                  style={globalStyles.mR2}
                  alt=""
                />
              ))}
          </ListItemIcon>
          <ListItemIcon
            sx={{
              minWidth: 'unset',
              marginLeft: '12px',
              marginRight: '12px',
            }}
          >
            <img
              src={SHARED_SVGS.FolderIcon}
              style={{
                ...(folder?.subFolders?.length > 0 ||
                folder?.customerGroups?.length > 0
                  ? {}
                  : { marginLeft: 9.8 }),
              }}
              alt=""
            />
          </ListItemIcon>
          <ListItemText
            primary={
              <GetString
                text={
                  rootType && level === 0
                    ? rootType === 'SEGMENT'
                      ? 'Segments'
                      : rootType === 'CUSTOMER_LIFE_CYCLE'
                        ? 'Customer Life Cycle'
                        : 'Routes'
                    : folder.name
                }
                fontStyle={isRoot ? 'semibold' : 'regular'}
              />
            }
          />
          <MoreVertIcon
            className={`groups-sidebar__kebab ${
              selectedGroupId === folder.id
                ? 'groups-sidebar__kebab--visible'
                : ''
            }`}
            sx={{
              color: '#32A7E8',
              ...(selectedGroupId === folder.id
                ? { opacity: 1, pointerEvents: 'auto' }
                : {}),
            }}
            onClick={(e) => {
              setSelectedGroupId(folder.id);
              //@ts-ignore
              openMenu(e, {
                kind: 'FOLDER',
                id: folder.id,
                name: folder.name,
                rootType: rootType,
                isRoot: level === 0,
              });
            }}
          />
        </ListItemButton>
        {createState?.parentId === folder.id && (
          <ListItem className="groups-sidebar-panel__create-row">
            <ZoInputText
              name=""
              value={newName}
              title=""
              containerStyles={{
                backgroundColor: '#fff',
              }}
              inputFieldProps={{
                name: '',
                value: newName,
                onChange: (e) => setNewName(e.target.value),
                style: {
                  width: '100%',
                },
              }}
              placeholder={createState.placeholder}
              required={true}
              customZoInputContainerTitle={{
                paddingBottom: 2,
                marginBottom: 2,
                fontWeight: 500,
                fontFamily: 'Segoe-UI-VF',
              }}
              onBlur={() => {}}
            />
            <div
              onClick={() => {
                setCreateState(null);
                setNewName('');
              }}
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcCenter,
                backgroundColor: '#FCEBE7',
                cursor: 'pointer',
                ...globalStyles.p10,
              }}
            >
              <CustomSvg
                svg={SHARED_SVGS.CrossIconComponent}
                colors={{
                  fill: '#DD360C',
                }}
              />
            </div>

            <div
              style={{
                backgroundColor: '#DAEEFB',
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcCenter,
                cursor: 'pointer',
                ...globalStyles.p10,
              }}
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
            >
              <img src={SHARED_SVGS.RightBlue} />
            </div>
          </ListItem>
        )}

        {renameState?.folderId === folder.id && (
          <ListItem className="groups-sidebar-panel__create-row">
            <ZoInputText
              name=""
              value={newName}
              title=""
              containerStyles={{
                backgroundColor: '#fff',
              }}
              inputFieldProps={{
                name: '',
                value: newName,
                onChange: (e) => setNewName(e.target.value),
                style: {
                  width: '100%',
                },
              }}
              placeholder="Enter Folder Name"
              required={true}
              customZoInputContainerTitle={{
                paddingBottom: 2,
                marginBottom: 2,
                fontWeight: 500,
                fontFamily: 'Segoe-UI-VF',
              }}
              onBlur={() => {}}
            />
            <div
              onClick={() => {
                setRenameState(null);
                setNewName('');
              }}
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcCenter,
                backgroundColor: '#FCEBE7',
                cursor: 'pointer',
                ...globalStyles.p10,
              }}
            >
              <CustomSvg
                svg={SHARED_SVGS.CrossIconComponent}
                colors={{
                  fill: '#DD360C',
                }}
              />
            </div>

            <div
              style={{
                backgroundColor: '#DAEEFB',
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcCenter,
                cursor: 'pointer',
                ...globalStyles.p10,
              }}
              onClick={() => {
                if (newName.trim()) {
                  onRenameFolder({ folderId: folder.id, name: newName.trim() });
                }
                setRenameState(null);
                setNewName('');
              }}
            >
              <img src={SHARED_SVGS.RightBlue} />
            </div>
          </ListItem>
        )}

        <Collapse in={isExpanded} timeout="auto" unmountOnExit>
          <List disablePadding>
            {folder.customerGroups.map((cg) => (
              <>
                <ListItem
                  key={cg.id}
                  className="groups-sidebar__route"
                  sx={{
                    cursor: 'pointer',
                    ...(selectedMember?.id === cg?.id
                      ? { backgroundColor: '#EBF6FD' }
                      : {}),
                  }}
                  onClick={() => {
                    setSelectedMember({
                      id: cg.id,
                      name: cg.name,
                      emojiId: cg.emojiId,
                      isAutomatic: cg.isAutomatic,
                    });
                    setSelectedCustomerGroupType(
                      cg.customerGroupType as CustomerGroupType
                    );
                    dispatch(updateSearchActive(false));
                    setSelectedGroupId(cg.id);
                  }}
                >
                  <ListItemIcon
                    sx={{
                      marginRight: '16px',
                      minWidth: 'unset',
                      color: 'inherit',
                    }}
                  >
                    <div className="MuiListItemIcon">{cg?.emojiId}</div>
                  </ListItemIcon>

                  <ListItemText
                    primary={
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlCenter,
                        }}
                      >
                        <GetString text={cg.name} />
                        {cg?.isAutomatic && (
                          <CustomSvg
                            svg={SHARED_SVGS.AutomaticComponent}
                            colors={{
                              fill: '#B57900',
                            }}
                            height={14}
                            width={14}
                            style={{ ...globalStyles.mL4 }}
                          />
                        )}
                      </div>
                    }
                    secondary={
                      <GetString
                        text={`Customers: ${cg.customerCount}`}
                        fontStyle="regular"
                        fontSize="12px"
                        fontColor="#8c8c8c"
                      />
                    }
                  />
                  {cg.name !== 'Newly acquired leads' ? (
                    <MoreVertIcon
                      className={`groups-sidebar__kebab ${
                        selectedGroupId === cg.id
                          ? 'groups-sidebar__kebab--visible'
                          : ''
                      }`}
                      onClick={(e) => {
                        setSelectedGroupId(cg.id);
                        //@ts-ignore
                        openMenu(e, {
                          kind: 'GROUP',
                          id: cg.id,
                          name: cg.name,
                          emojiId: cg.emojiId,
                          type: rootType,
                        });
                      }}
                    />
                  ) : null}
                </ListItem>
                {renameState?.groupId === cg.id && (
                  <ListItem className="groups-sidebar-panel__create-row">
                    <ZoInputText
                      name=""
                      value={newName}
                      title=""
                      containerStyles={{
                        backgroundColor: '#fff',
                      }}
                      inputFieldProps={{
                        name: '',
                        value: newName,
                        onChange: (e) => setNewName(e.target.value),
                        style: {
                          width: '100%',
                        },
                      }}
                      placeholder="Enter Folder Name"
                      required={true}
                      customZoInputContainerTitle={{
                        paddingBottom: 2,
                        marginBottom: 2,
                        fontWeight: 500,
                        fontFamily: 'Segoe-UI-VF',
                      }}
                      onBlur={() => {}}
                    />
                    <div
                      onClick={() => {
                        setRenameState(null);
                        setNewName('');
                      }}
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexRowAlCenterJcCenter,
                        backgroundColor: '#FCEBE7',
                        cursor: 'pointer',
                        ...globalStyles.p10,
                      }}
                    >
                      <CustomSvg
                        svg={SHARED_SVGS.CrossIconComponent}
                        colors={{
                          fill: '#DD360C',
                        }}
                      />
                    </div>

                    <div
                      style={{
                        backgroundColor: '#DAEEFB',
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexRowAlCenterJcCenter,
                        cursor: 'pointer',
                        ...globalStyles.p10,
                      }}
                      onClick={() => {
                        if (newName.trim()) {
                          onRenameGroup({
                            groupId: cg.id,
                            name: newName,
                            type: renameState?.type,
                            emojiId: cg.emojiId,
                            isAutomatic: cg.isAutomatic,
                            customerGroupRules:
                              cg.customerGroupRules &&
                              cg.customerGroupRules?.length > 0
                                ? cg.customerGroupRules?.map((item) => ({
                                    id: item?.id,
                                    metricId: item?.metricId,
                                    metricPeriod: item?.metricPeriod,
                                    operator: item?.operator,
                                    metricValue: item?.metricValue,
                                    sequence: item?.sequence,
                                    groupOperator: item?.groupOperator,
                                    valueFrom: item?.metricValue,
                                  }))
                                : [],
                          });
                        }
                        setRenameState(null);
                        setNewName('');
                      }}
                    >
                      <img src={SHARED_SVGS.RightBlue} />
                    </div>
                  </ListItem>
                )}
              </>
            ))}

            {folder.subFolders.map((sub) =>
              renderFolder(sub, level + 1, rootType)
            )}
          </List>
        </Collapse>
      </div>
    );
  };

  return (
    <div className="groups-sidebar-panel">
      {foldersData?.isLoading ? (
        items.map((item, index) => {
          return (
            <Skeleton
              sx={{ height: '16px', ...globalStyles.m4 }}
              animation="wave"
              key={index}
            />
          );
        })
      ) : foldersData?.data?.length === 0 ? (
        searchText?.replace(' ', '')?.length > 0 ? (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoSearchResultsImage}
            heading={'No Search Results Found'}
            text="We couldn’t find any channel matching your search. Try a different keyword."
            textContainerStyles={{
              width: '250px',
            }}
          />
        ) : (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoChannelsImage}
            heading={'No Groups Available'}
            text="No Groups available. Groups help you manage business communication through WhatsApp or other platforms"
            textContainerStyles={{
              width: '230px',
            }}
          />
        )
      ) : (
        <>
          <List
            disablePadding
            sx={{
              overflowY: 'scroll',
            }}
          >
            {roots.map((r) => renderFolder(r.node, 0, r.type, true))}
          </List>
          {renderFolderMenu()}
          {renderGroupMenu()}
        </>
      )}
      <MoveFolderPopover
        open={isMoving}
        anchorEl={moveAnchor}
        options={
          selectedCustomerGroupType === 'ROUTE'
            ? folders?.filter((x) => x?.name === 'Routes')
            : selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE'
              ? folders?.filter(
                  (x) => x?.customerGroupType === 'CUSTOMER_LIFE_CYCLE'
                )
              : folders?.filter((x) => x?.name === 'Segments')
        }
        onClose={() => setIsMoving(false)}
        onMove={(targetFolderId) => {
          onMove.isFolder
            ? onMoveFolder({ parentId: targetFolderId, folderId: onMove.id })
            : onMoveGroup({
                groupId: onMove.id,
                parentId: targetFolderId,
              });
          setIsMoving(false);
          closeMenu();
        }}
      />
    </div>
  );
};
