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
import { FolderItem, TransitionRuleType } from '@zonofi/seller-rtk-store';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';

interface GroupSelectProps {
  options: FolderItem[];
  selectedId: string | null;
  onSelect: (groupId: string, groupName: string) => void;
  existedIds?: string[];
  fromCreateGroup?: boolean;
  onCreate?: () => void;
  showRoot?: boolean;
}

export const GroupSelect: React.FC<GroupSelectProps> = ({
  options,
  selectedId,
  onSelect,
  existedIds = [],
  fromCreateGroup = false,
  onCreate,
  showRoot = true,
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

  const renderNode = (node: FolderItem, level = 0, showHeader = true) => {
    const hasChildren = node.subFolders.length + node.customerGroups.length > 0;
    // If header is hidden (root), always expanded; else rely on state
    const isExp = showHeader ? expanded.has(node.id) : true;

    return (
      <Box key={node.id} className={`fs-node level-${level}`}>
        {showHeader && (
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
              sx={{
                minWidth: 'unset',
                marginLeft: '12px',
                marginRight: '12px',
              }}
            >
              <img
                src={SHARED_SVGS.FolderIcon}
                style={node.subFolders.length ? {} : { marginLeft: -2 }}
              />
            </ListItemIcon>
            <ListItemText
              primary={node.name}
              className="primary-font-regular"
            />
          </ListItem>
        )}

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
                    onSelect(group.id, TransitionRuleType.SPECIFIC)
                  }
                  sx={{
                    padding: '4px 16px',
                    pl: (level + 1) * 2,
                    cursor: isDisabled ? 'default' : 'pointer',
                    opacity: isDisabled ? 0.5 : 1,
                    '&:hover': { backgroundColor: '#EBF6FD' },
                  }}
                >
                  <ListItemIcon sx={{ marginRight: '6px', minWidth: 'unset' }}>
                    <span style={{ fontSize: 14 }}>{group.emojiId}</span>
                  </ListItemIcon>
                  <ListItemText
                    primary={group.name}
                    className="primary-font-regular"
                  />
                  <ListItemIcon sx={{ marginLeft: '4px', minWidth: 'unset' }}>
                    {group?.isAutomatic && (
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
                  </ListItemIcon>
                </ListItem>
              );
            })}

            {node.subFolders.map((child) =>
              renderNode(child, (showHeader ? level + 1 : level) + 0, true)
            )}
          </List>
        )}
      </Box>
    );
  };

  return (
    <Box
      className="fs-popover"
      style={{ minWidth: '30.9%', paddingBottom: '8px' }}
    >
      <Box>
        <InputBase
          placeholder="Search Groups"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="fs-search primary-font-regular"
        />
      </Box>
      <Divider />
      {fromCreateGroup && (
        <>
          <Box p={1}>
            <GetString
              text="CUSTOMER LIFE CYCLE GROUPS"
              fontColor="#8C8C8C"
              fontSize="12px"
            />
          </Box>
        </>
      )}

      <Box className="fs-list-container">
        {filtered.length > 0 ? (
          <>
            {fromCreateGroup && (
              <>
                <ListItem
                  onClick={() => {
                    onSelect('', TransitionRuleType.ALLOW_ALL_FROM);
                  }}
                  sx={{
                    cursor: 'pointer',
                    '&:hover': { backgroundColor: '#EBF6FD' },
                  }}
                >
                  <Box>
                    <ListItemText
                      primary={'Any'}
                      className="primary-font-regular"
                    />
                  </Box>
                </ListItem>
                <ListItem
                  onClick={() => {
                    onSelect('', TransitionRuleType.PREVENT_ALL_FROM);
                  }}
                  sx={{
                    cursor: 'pointer',
                    '&:hover': { backgroundColor: '#EBF6FD' },
                  }}
                >
                  <Box>
                    <ListItemText
                      primary={'None'}
                      className="primary-font-regular"
                    />
                  </Box>
                </ListItem>
              </>
            )}

            {filtered.map((root) => renderNode(root, 0, showRoot))}
          </>
        ) : (
          <Box p={2} textAlign="center">
            <CircularProgress size={24} />
          </Box>
        )}
      </Box>
      {fromCreateGroup && (
        <ListItem
          onClick={() => {
            onCreate && onCreate();
          }}
          sx={{
            cursor: 'pointer',
            position: 'absolute',
            bottom: 0,
            height: 50,
          }}
        >
          <GetString text="+ Add Group" fontColor="#32A7E8" fontSize="14px" />
        </ListItem>
      )}
    </Box>
  );
};

export default GroupSelect;
