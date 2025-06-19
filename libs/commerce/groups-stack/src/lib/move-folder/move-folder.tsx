import React, { useState, useMemo, useEffect } from 'react';
import {
  Box,
  Popover,
  InputBase,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
  CircularProgress,
} from '@mui/material';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import '../folder-select/folder-select.scss';
import { FolderItem } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { DualButton } from '@zonofi/zo-components';

interface MoveFolderPopoverProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
  onMove: (targetFolderId: string) => void;
  options: FolderItem[];
}

export const MoveFolderPopover: React.FC<MoveFolderPopoverProps> = ({
  anchorEl,
  open,
  onClose,
  onMove,
  options,
}) => {
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<string | null>(null);

  const filtered: FolderItem[] = useMemo(() => {
    if (!search.trim()) return options;
    const term = search.toLowerCase();
    const filterNode = (node: FolderItem): FolderItem | null => {
      const match = node.name.toLowerCase().includes(term);
      const kids = node.subFolders
        .map(filterNode)
        .filter((n): n is FolderItem => !!n);
      return match || kids.length ? { ...node, subFolders: kids } : null;
    };
    return options.map(filterNode).filter((n): n is FolderItem => !!n);
  }, [options, search]);

  const getAllIds = (nodes: FolderItem[]): string[] => {
    const ids: string[] = [];
    const walk = (n: FolderItem) => {
      ids.push(n.id);
      n.subFolders.forEach(walk);
    };
    nodes.forEach(walk);
    return ids;
  };

  useEffect(() => {
    if (open) {
      setSearch('');
      setSelected(null);
      setExpanded(new Set(getAllIds(options)));
    }
  }, [open, options]);

  const toggleNode = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const renderNode = (node: FolderItem, level = 0) => {
    const isExp = expanded.has(node.id);
    return (
      <Box key={node.id} className={`fs-node level-${level}`}>
        <ListItem
          button
          selected={selected === node.id}
          onClick={() => setSelected(node.id)}
          className="fs-list-item"
        >
          <ListItemIcon
            onClick={(e) => {
              e.stopPropagation();
              toggleNode(node.id);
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
        </ListItem>

        {isExp && node.subFolders.length > 0 && (
          <List disablePadding>
            {node.subFolders.map((child) => renderNode(child, level + 1))}
          </List>
        )}
      </Box>
    );
  };

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      transformOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      classes={{ paper: 'fs-popover' }}
      slotProps={{
        paper: {
          sx: {
            marginLeft: '148px',
            minWidth: 300,
            maxHeight: 400,
            display: 'flex',
            flexDirection: 'column',
          },
        },
      }}
    >
      <Box p={1}>
        <InputBase
          fullWidth
          placeholder="Search folders…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="fs-search primary-font-regular"
        />
      </Box>
      <Divider />

      <Box sx={{ flex: 1, overflowY: 'auto' }}>
        {filtered.length > 0 ? (
          filtered.map((root) => renderNode(root))
        ) : (
          <div className="no-folder-found primary-font-regular">
            No Folder Found
          </div>
        )}
      </Box>

      <Divider />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 1,
          p: 1,
        }}
      >
        <DualButton
          primary={{
            text: 'Cancel',
            onClick: () => {
              onClose();
            },
            disabled: false,
            backgroundColor: 'transparent',
            borderRadius: '4px',
            fontColor: '#32A7E8',
            border: 'none',
            font: 'semibold',
          }}
          buttonStyles={{
            height: 36.5,
          }}
          secondary={{
            text: 'Move',
            onClick: () => {
              if (selected) onMove(selected);
              onClose();
            },
            disabled: !selected,
            backgroundColor: !selected ? '#999' : '#32A7E8',
            borderRadius: '4px',
            border: 'none',
            font: 'semibold',
          }}
        />
      </Box>
    </Popover>
  );
};

export default MoveFolderPopover;
