import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Box,
  InputBase,
  IconButton,
  Popover,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Tooltip,
  CircularProgress,
} from '@mui/material';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import Add from '@mui/icons-material/Add';
import './folder-select.scss';
import { CustomerGroupType, FolderItem } from '@zonofi/seller-rtk-store';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { ZoInputText } from '@zonofi/zo-components';

interface FolderSelectProps {
  options: FolderItem[];
  selectedId: string | null;
  onSelect: (folderId: string) => void;
  onCreate: (payload: {
    name: string;
    parentId: string;
    type: CustomerGroupType;
  }) => void;
  createType: CustomerGroupType;
  label?: string;
  placeholder?: string;
}

export const FolderSelect: React.FC<FolderSelectProps> = ({
  options,
  selectedId,
  onSelect,
  onCreate,
  createType,
  label = 'Assign to Folder',
  placeholder = 'Select',
}) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [createParent, setCreateParent] = useState<string | null>(null);
  const [newName, setNewName] = useState('');
  const [search, setSearch] = useState('');
  const refInput = useRef<HTMLInputElement>(null);

  const open = Boolean(anchor);

  const getAllIds = (nodes: FolderItem[]) => {
    const ids: string[] = [];
    const traverse = (n: FolderItem) => {
      ids.push(n.id);
      n.subFolders.forEach(traverse);
    };
    nodes.forEach(traverse);
    return ids;
  };

  useEffect(() => {
    if (open) {
      const allIds = getAllIds(options);
      setExpanded(new Set(allIds));
    }
  }, [open, options]);

  const toggleDropdown = (e: React.MouseEvent<HTMLElement>) => {
    setAnchor(open ? null : e.currentTarget);
    if (!open) {
      setSearch('');
      setCreateParent(null);
      setNewName('');
    }
  };

  const handleExpand = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  // filter tree by search
  const filtered: FolderItem[] = useMemo(() => {
    if (!search.trim()) return options;
    const s = search.toLowerCase();
    const filterNode = (node: FolderItem): FolderItem | null => {
      const matches = node.name.toLowerCase().includes(s);
      const kids = node.subFolders
        .map(filterNode)
        .filter((n): n is FolderItem => !!n);
      if (matches || kids.length) {
        return { ...node, subFolders: kids };
      }
      return null;
    };
    return options.map(filterNode).filter((n): n is FolderItem => !!n);
  }, [options, search]);

  const renderNode = (node: FolderItem, level = 0) => {
    const isExp = expanded.has(node.id);
    return (
      <Box key={node.id} className={`fs-node level-${level}`}>
        <ListItem
          button
          selected={selectedId === node.id}
          onClick={(e) => {
            toggleDropdown(e);
            onSelect(node.id);
          }}
          className="fs-list-item"
        >
          <ListItemIcon
            onClick={(e) => {
              e.stopPropagation();
              handleExpand(node.id);
            }}
            sx={{
              minWidth: 'unset',
              marginRight: '6px',
            }}
          >
            {node.subFolders.length ? (
              isExp ? (
                <img src={SHARED_SVGS.FolderMaximize} />
              ) : (
                <img
                  src={SHARED_SVGS.FolderMinimise}
                  style={globalStyles.mR2}
                />
              )
            ) : (
              <div style={{ width: 12 }} />
            )}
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
                ...(node?.subFolders?.length > 0 ? {} : { marginLeft: -2 }),
              }}
            />
          </ListItemIcon>
          <ListItemText primary={node.name} className="primary-font-regular" />
          <Tooltip title="Create Subfolder">
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                if (!node.subFolders.length) handleExpand(node.id);
                setCreateParent(node.id);
                setNewName('');
              }}
            >
              <Add fontSize="small" />
            </IconButton>
          </Tooltip>
        </ListItem>

        {createParent === node.id && (
          <Box className="fs-create-row level-indent">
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
              onClick={(e) => {
                if (newName?.length > 0) {
                  setNewName('');
                } else {
                  toggleDropdown(e);
                }
              }}
              style={{
                height: 30,
                width: 30,
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcCenter,
                ...globalStyles.mL12,
                backgroundColor: '#FCEBE7',
                cursor: 'pointer',
              }}
            >
              <CustomSvg
                svg={SHARED_SVGS.CrossIconComponent}
                colors={{
                  fill: '#DD360C',
                }}
                height={14}
                width={14}
              />
            </div>

            <div
              style={{
                height: 30,
                width: 30,
                backgroundColor: '#DAEEFB',
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcCenter,
                cursor: 'pointer',
                ...globalStyles.mL8,
              }}
              onClick={() => {
                if (newName.trim()) {
                  onCreate({
                    name: newName.trim(),
                    parentId: node.id,
                    type: createType,
                  });
                }
                setCreateParent(null);
              }}
            >
              <img src={SHARED_SVGS.RightBlue} />
            </div>
          </Box>
        )}

        {isExp && node.subFolders.length > 0 && (
          <List disablePadding>
            {node.subFolders.map((child) => renderNode(child, level + 1))}
          </List>
        )}
      </Box>
    );
  };

  return (
    <Box className="fs-container">
      {label && <div className="fs-label input_text__title">{label}</div>}
      <Box
        className="fs-toggle"
        onClick={toggleDropdown}
        sx={{
          '&:hover': { borderColor: '#000' },
        }}
      >
        <input
          readOnly
          placeholder={placeholder}
          value={
            options
              .flatMap((f) => {
                const flatten = (nodes: FolderItem[]): FolderItem[] =>
                  nodes.reduce(
                    (acc, x) => [...acc, x, ...flatten(x.subFolders)],
                    [] as FolderItem[]
                  );
                return flatten(options);
              })
              .find((f) => f.id === selectedId)?.name || ''
          }
          style={{ fontSize: 16 }}
          className="fs-input primary-font-regular"
        />
        <KeyboardArrowDown className={`fs-caret ${open ? 'open' : ''}`} />
      </Box>

      <Popover
        open={open}
        anchorEl={anchor}
        onClose={toggleDropdown}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        classes={{ paper: 'fs-popover' }}
        slotProps={{
          paper: {
            sx: { minWidth: '30.9%', paddingBottom: '8px' },
            className: 'fs-popover',
          },
        }}
      >
        <Box p={1}>
          <InputBase
            placeholder="Search folders"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="fs-search primary-font-regular"
          />
        </Box>
        <Divider />
        <Box className="fs-list-container">
          {filtered.length ? (
            filtered.map((root) => renderNode(root))
          ) : (
            <Box p={2}>
              <CircularProgress size={24} />
            </Box>
          )}
        </Box>
      </Popover>
    </Box>
  );
};

export default FolderSelect;
