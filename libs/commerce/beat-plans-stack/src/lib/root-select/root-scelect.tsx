import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Box,
  InputBase,
  Popover,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  CircularProgress,
} from '@mui/material';
import { ArrowDropDown as ArrowDropDownIcon } from '@mui/icons-material';
import './root-select.scss';
import { FolderItem, CustomerGroupListItem } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, globalStyles } from '@zonofi/shared';

interface RootSelectProps {
  options: FolderItem[];
  selectedId: string | null;
  onSelect: (routeId: string, routeName: string, customerCount: number) => void;
  label?: string;
  placeholder?: string;
  existedIds?: string[];
}

export const RootSelect: React.FC<RootSelectProps> = ({
  options,
  selectedId,
  onSelect,
  label,
  placeholder = 'Select Route',
  existedIds = [],
}) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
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
      setExpanded(new Set(getAllIds(options)));
    }
  }, [open, options]);

  const toggleDropdown = (e: React.MouseEvent<HTMLElement>) => {
    setAnchor(open ? null : e.currentTarget);
    if (!open) setSearch('');
  };

  const allGroups = useMemo<CustomerGroupListItem[]>(() => {
    const arr: CustomerGroupListItem[] = [];
    const trav = (n: FolderItem) => {
      arr.push(...n.customerGroups);
      n.subFolders.forEach(trav);
    };
    options.forEach(trav);
    return arr;
  }, [options]);

  const filtered: FolderItem[] = useMemo(() => {
    if (!search.trim()) return options;
    const s = search.toLowerCase();
    const filterNode = (node: FolderItem): FolderItem | null => {
      const matchFolder = node.name.toLowerCase().includes(s);
      const childFolders = node.subFolders
        .map(filterNode)
        .filter((n): n is FolderItem => !!n);
      const groups = matchFolder
        ? node.customerGroups
        : node.customerGroups.filter((g) => g.name.toLowerCase().includes(s));
      if (matchFolder || childFolders.length || groups.length) {
        return { ...node, subFolders: childFolders, customerGroups: groups };
      }
      return null;
    };
    return options.map(filterNode).filter((n): n is FolderItem => !!n);
  }, [options, search]);

  const handleExpand = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const renderNode = (node: FolderItem, level = 0) => {
    const isExp = expanded.has(node.id);
    const hasChildren = node.subFolders.length + node.customerGroups.length > 0;

    return (
      <Box key={node.id} className={`fs-node level-${level}`}>
        <ListItem className="fs-list-item">
          <ListItemIcon
            onClick={() => handleExpand(node.id)}
            sx={{
              minWidth: 'unset',
              marginRight: '6px',
              cursor: hasChildren ? 'pointer' : 'default',
            }}
          >
            {hasChildren ? (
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
            sx={{ minWidth: 'unset', marginLeft: '12px', marginRight: '12px' }}
          >
            <img
              src={SHARED_SVGS.FolderIcon}
              style={node.subFolders.length ? {} : { marginLeft: -2 }}
            />
          </ListItemIcon>
          <ListItemText primary={node.name} className="primary-font-regular" />
        </ListItem>

        {isExp && (
          <List disablePadding>
            {node.customerGroups.map((group) => {
              const isDisabled = existedIds.includes(group.id);
              return (
                <ListItem
                  button
                  key={group.id}
                  selected={selectedId === group.id}
                  disabled={isDisabled}
                  onClick={() =>
                    !isDisabled &&
                    onSelect(group.id, group.name, group.customerCount)
                  }
                  sx={{
                    pl: (level + 1) * 2,
                    cursor: isDisabled ? 'default' : 'pointer',
                    opacity: isDisabled ? 0.5 : 1,
                  }}
                >
                  <ListItemIcon sx={{ marginRight: '12px', minWidth: 'unset' }}>
                    <div className="MuiListItemIcon">{group.emojiId}</div>
                  </ListItemIcon>
                  <ListItemText
                    primary={group.name}
                    secondary={`Customers: ${group.customerCount}`}
                    className="primary-font-regular"
                  />
                </ListItem>
              );
            })}
            {node.subFolders.map((child) => renderNode(child, level + 1))}
          </List>
        )}
      </Box>
    );
  };

  return (
    <Box className="fs-root-container-select">
      {label && <div className="fs-label input_text__title">{label}</div>}

      <Box className="fs-toggle" onClick={toggleDropdown}>
        <input
          readOnly
          placeholder={placeholder}
          value={allGroups.find((g) => g.id === selectedId)?.name || ''}
          style={{ fontSize: 14 }}
          className="fs-input primary-font-regular"
          ref={refInput}
        />
        <img
          src={open ? SHARED_SVGS.ArrowDown : SHARED_SVGS.ArrowUp}
          style={{ width: '14px' }}
        />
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
            <Box p={2} textAlign="center">
              <CircularProgress size={24} />
            </Box>
          )}
        </Box>
      </Popover>
    </Box>
  );
};

export default RootSelect;
