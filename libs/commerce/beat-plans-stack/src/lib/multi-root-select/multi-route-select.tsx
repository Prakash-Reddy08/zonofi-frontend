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
import './multi-route-select.scss';
import { FolderItem, CustomerGroupListItem } from '@zonofi/seller-rtk-store';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';

interface MultiRouteSelectProps {
  options: FolderItem[];
  selectedRouteIds?: string[] | null;
  setSelectedRouteIds?: React.Dispatch<React.SetStateAction<string[] | null>>;
  selectedFolderId?: string | null;
  setSelectedFolderId?: React.Dispatch<React.SetStateAction<string | null>>;
  setSelectedFolderName?: React.Dispatch<React.SetStateAction<string | null>>;
  label?: string;
  placeholder?: string;
  existedIds?: string[];
  showRoutes?: boolean;
}

export const MultiRouteSelect: React.FC<MultiRouteSelectProps> = ({
  options,
  selectedRouteIds = null,
  setSelectedRouteIds,
  selectedFolderId = null,
  setSelectedFolderId,
  setSelectedFolderName,
  label,
  placeholder,
  existedIds = [],
  showRoutes = true,
}) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState<string>('');
  const refInput = useRef<HTMLInputElement>(null);
  const open = Boolean(anchor);

  // Flatten all group items
  const allGroups = useMemo<CustomerGroupListItem[]>(() => {
    const arr: CustomerGroupListItem[] = [];
    const trav = (n: FolderItem) => {
      arr.push(...n.customerGroups);
      n.subFolders.forEach(trav);
    };
    options?.forEach(trav);
    return arr;
  }, [options]);

  // Flatten all folder items
  const flatFolders = useMemo<FolderItem[]>(() => {
    const arr: FolderItem[] = [];
    const trav = (n: FolderItem) => {
      arr.push(n);
      n.subFolders.forEach(trav);
    };
    options?.forEach(trav);
    return arr;
  }, [options]);

  // Expand all nodes on open
  useEffect(() => {
    if (open) {
      const ids: string[] = [];
      const collect = (node: FolderItem) => {
        ids.push(node.id);
        node.subFolders.forEach(collect);
      };
      options?.forEach(collect);
      setExpanded(new Set(ids));
    }
  }, [open, options]);

  const toggleDropdown = (e: React.MouseEvent<HTMLElement>) => {
    setAnchor(open ? null : e.currentTarget);
    if (!open) setSearch('');
  };

  // Filter tree based on search
  const filtered = useMemo<FolderItem[]>(() => {
    if (!search.trim()) return options;
    const term = search.toLowerCase();
    const filterNode = (node: FolderItem): FolderItem | null => {
      const folderMatch = node.name.toLowerCase().includes(term);

      // Filter subfolders recursively
      const childFolders = node.subFolders
        .map(filterNode)
        .filter((n): n is FolderItem => Boolean(n));

      // Only include groups if showRoutes is true
      const groups = showRoutes
        ? folderMatch
          ? node.customerGroups
          : node.customerGroups.filter((g) =>
              g.name.toLowerCase().includes(term)
            )
        : [];

      if (folderMatch || childFolders.length || groups.length) {
        return { ...node, subFolders: childFolders, customerGroups: groups };
      }
      return null;
    };

    return options.map(filterNode).filter((n): n is FolderItem => Boolean(n));
  }, [options, search, showRoutes]);

  // Compute display value
  const displayValue = useMemo<string>(() => {
    if (showRoutes && selectedRouteIds && selectedRouteIds.length) {
      return selectedRouteIds
        .map((id) => allGroups.find((g) => g.id === id)?.name)
        .filter((n): n is string => Boolean(n))
        .join(', ');
    }
    if (selectedFolderId) {
      return flatFolders.find((f) => f.id === selectedFolderId)?.name || '';
    }
    return '';
  }, [showRoutes, selectedRouteIds, selectedFolderId, allGroups, flatFolders]);

  const renderNode = (node: FolderItem, level = 0) => {
    const isExpanded = expanded.has(node.id);
    const hasChildFolders = node.subFolders.length > 0;
    const hasGroups = showRoutes && node.customerGroups.length > 0;
    const hasChildren = hasChildFolders || hasGroups;
    const folderSelected = selectedFolderId === node.id;

    return (
      <Box key={node.id} className={`fs-node level-${level}`}>
        <ListItem className="fs-list-item">
          <ListItemIcon
            onClick={() => {
              if (!hasChildren) return;
              setExpanded((prev) => {
                const next = new Set(prev);
                next.has(node.id) ? next.delete(node.id) : next.add(node.id);
                return next;
              });
            }}
            sx={{
              minWidth: 'unset',
              // mr: '6px',
              cursor: hasChildren ? 'pointer' : 'default',
            }}
          >
            {hasChildren ? (
              isExpanded ? (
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

          <ListItemIcon sx={{ minWidth: 'unset', ml: '12px', mr: '12px' }}>
            <img
              src={SHARED_SVGS.FolderIcon}
              style={hasChildFolders ? {} : { marginLeft: -2 }}
            />
          </ListItemIcon>

          <ListItemText
            primary={node.name}
            className="primary-font-regular"
            sx={{
              fontWeight: folderSelected ? 'bold' : 'normal',
              cursor: 'pointer',
            }}
            onClick={(e) => {
              setSelectedFolderId?.(node.id);
              setSelectedFolderName?.(node.name);
              setSelectedRouteIds?.(null);
              toggleDropdown(e);
            }}
          />
        </ListItem>

        {isExpanded && (
          <List disablePadding>
            {hasGroups &&
              node.customerGroups.map((group) => {
                const isDisabled = existedIds.includes(group.id);
                const selected =
                  showRoutes && Boolean(selectedRouteIds?.includes(group.id));
                return (
                  <ListItem
                    key={group.id}
                    selected={selected}
                    disabled={isDisabled}
                    onClick={(e) => {
                      if (isDisabled) return;
                      setSelectedFolderId?.(null);
                      setSelectedFolderName?.(null);
                      setSelectedRouteIds?.((prev) => {
                        const next = prev ? [...prev] : [];
                        return next.includes(group.id)
                          ? next.filter((i) => i !== group.id)
                          : [...next, group.id];
                      });
                      toggleDropdown(e);
                    }}
                    sx={{
                      pl: (level + 1) * 2,
                      cursor: isDisabled ? 'default' : 'pointer',
                      opacity: isDisabled ? 0.5 : 1,
                      height: '52px',
                    }}
                  >
                    <ListItemIcon sx={{ mr: '12px', minWidth: 'unset' }}>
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
    <Box className="fs-root-multi-container-select">
      {label && <div className="fs-label input_text__title">{label}</div>}

      <Box
        className={`fs-toggle ${open ? 'open' : ''}`}
        onClick={toggleDropdown}
      >
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
        >
          <CustomSvg
            svg={SHARED_SVGS.GroupTabIconComponent}
            width={20}
            height={20}
            colors={{
              fill: '#262626',
            }}
          />
          <div
            style={{
              height: 16,
              width: 1,
              backgroundColor: '#D9D9D9',
              ...globalStyles.mL8,
              ...globalStyles.mR8,
            }}
          />
        </div>
        <input
          readOnly
          placeholder={
            placeholder ??
            (showRoutes ? 'Select Routes or Folder' : 'Select Folder')
          }
          value={displayValue}
          style={{ fontSize: 14 }}
          className="fs-input primary-font-regular"
          ref={refInput}
        />
        <img
          src={open ? SHARED_SVGS.SelectArrowUp : SHARED_SVGS.SelectArrowDown}
          style={{ width: 20, height: 20 }}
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
        <Box p={1} sx={{ display: 'flex' }}>
          <InputBase
            placeholder="Search folders"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="fs-search primary-font-regular"
            startAdornment={
              <img
                src={SHARED_SVGS.SearchNew}
                style={{ width: 20, height: 20, marginRight: 8 }}
              />
            }
          />
        </Box>
        <Divider />
        <Box className="fs-list-container">
          {filtered?.length ? (
            filtered?.map((node) => renderNode(node))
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

export default MultiRouteSelect;
