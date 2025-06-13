import React, { useState, useMemo, useRef } from 'react';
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
import {
  ExpandLess,
  ExpandMore,
  Add as AddIcon,
  Close as CloseIcon,
  Check as CheckIcon,
  ArrowDropDown as ArrowDropDownIcon,
} from '@mui/icons-material';
import './folder-select.scss';
import { CustomerGroupType, FolderItem } from '@zonofi/seller-rtk-store';

export interface CustomerGroupTypeMap {
  ROUTE: 'ROUTE';
  SEGMENT: 'SEGMENT';
}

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
  // which nodes are expanded
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  // where we are inline-creating
  const [createParent, setCreateParent] = useState<string | null>(null);
  const [newName, setNewName] = useState('');
  // search filter
  const [search, setSearch] = useState('');
  const refInput = useRef<HTMLInputElement>(null);

  const open = Boolean(anchor);
  const toggleDropdown = (e: React.MouseEvent<HTMLElement>) => {
    setAnchor(open ? null : e.currentTarget);
    setSearch('');
    setExpanded(new Set());
    setCreateParent(null);
    setNewName('');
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
        .filter((n) => n !== null) as FolderItem[];
      if (matches || kids.length) {
        return { ...node, subFolders: kids };
      }
      return null;
    };
    return options.map(filterNode).filter((n) => n !== null) as FolderItem[];
  }, [options, search]);

  const renderNode = (node: FolderItem, level = 0) => {
    const isExp = expanded.has(node.id);
    return (
      <Box key={node.id} className={`fs-node level-${level}`}>
        <ListItem
          button
          selected={selectedId === node.id}
          onClick={() => onSelect(node.id)}
          className="fs-list-item"
        >
          <ListItemIcon
            onClick={(e) => {
              e.stopPropagation();
              handleExpand(node.id);
            }}
          >
            {node.subFolders.length ? (
              isExp ? (
                <ExpandLess />
              ) : (
                <ExpandMore />
              )
            ) : (
              <div style={{ width: 24 }} />
            )}
          </ListItemIcon>
          <ListItemText primary={node.name} />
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
              <AddIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </ListItem>

        {/* inline create */}
        {createParent === node.id && (
          <Box className="fs-create-row level-indent">
            <input
              ref={refInput}
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="New folder name"
              className="fs-create-input"
            />
            <IconButton
              size="small"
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
              <CheckIcon />
            </IconButton>
            <IconButton size="small" onClick={() => setCreateParent(null)}>
              <CloseIcon />
            </IconButton>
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
      <Box className="fs-toggle" onClick={toggleDropdown}>
        <input
          readOnly
          placeholder={placeholder}
          value={
            options
              .flatMap((f) => {
                // flatten for lookup
                const flat = (n: FolderItem[]): FolderItem[] =>
                  n.reduce(
                    (acc, x) => [...acc, x, ...flat(x.subFolders)],
                    [] as FolderItem[]
                  );
                return flat(options);
              })
              .find((f) => f.id === selectedId)?.name || ''
          }
          className="fs-input"
        />
        <ArrowDropDownIcon className={`fs-caret ${open ? 'open' : ''}`} />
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
            sx: {
              minWidth: '30.9%',
              width: '30.9%',
            },
            className: 'fs-popover',
          },
        }}
      >
        <Box p={1}>
          <InputBase
            placeholder="Search folders"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="fs-search"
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
