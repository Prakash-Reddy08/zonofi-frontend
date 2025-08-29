import React, { useState, useMemo, useEffect } from 'react';
import {
  Box,
  InputBase,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  CircularProgress,
} from '@mui/material';
import './group-select.scss';
import { FolderItem } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, globalStyles } from '@zonofi/shared';

interface GroupSelectProps {
  options: FolderItem[];
  selectedId: string | null;
  onSelect: (groupId: string, groupName: string) => void;
  existedIds?: string[];
}

export const GroupSelect: React.FC<GroupSelectProps> = ({
  options,
  selectedId,
  onSelect,
  existedIds = [],
}) => {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState('');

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
    setExpanded(new Set(getAllIds(options)));
  }, []);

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

    console.log('options47', options);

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
                  onClick={() => !isDisabled && onSelect(group.id, group.name)}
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

  console.log('options47', options, filtered);

  return (
    <Box
      className="fs-popover"
      style={{ minWidth: '30.9%', paddingBottom: '8px' }}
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
        {filtered.length > 0 ? (
          filtered.map((group) => renderNode(group))
        ) : (
          <Box p={2} textAlign="center">
            <CircularProgress size={24} />
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default GroupSelect;
