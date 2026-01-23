import React, { useState, useRef, useEffect, useMemo, useContext } from 'react';
import { ChevronDown } from 'lucide-react';
import { SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import { FolderItem, CustomerGroupListItem } from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';

interface CustomerSegmentSelectorProps {
  selectedSegments: string[];
  onChange: (segments: string[]) => void;
  folders?: FolderItem[];
  channels?: CustomerGroupListItem[];
  isLoading: boolean;
}

const TagItem: React.FC<{ mainText: string; onDelete: () => void }> = ({
  mainText,
  onDelete,
}) => {
  const backGrounds = colors.productTagColors;
  const bgColor = backGrounds[mainText.length % backGrounds.length];
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className="tag-item"
      style={{
        backgroundColor: bgColor.background,
        padding: '2px 4px',
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <span
        style={{
          color: bgColor?.color ?? colors.white.color,
          fontSize: 12,
          ...theme.fontConfig.regular,
        }}
      >
        {mainText}
      </span>
      <img
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        src={SHARED_SVGS.CloseIconSmall}
        alt=""
        style={{
          marginLeft: '2px',
        }}
      />
    </div>
  );
};

// Helper function to get segment name by ID
const getSegmentName = (
  segmentId: string,
  folders?: FolderItem[],
  channels?: CustomerGroupListItem[]
): string => {
  // Search in channels first
  if (channels) {
    const channel = channels.find((c) => c.id === segmentId);
    if (channel) return channel.name;
  }

  // Recursively search in folders
  const searchInFolders = (folderList: FolderItem[]): string | null => {
    for (const folder of folderList) {
      // Check customerGroups in this folder
      if (folder.customerGroups) {
        const group = folder.customerGroups.find((g) => g.id === segmentId);
        if (group) return group.name;
      }

      // Recursively search in subFolders
      if (folder.subFolders && folder.subFolders.length > 0) {
        const found = searchInFolders(folder.subFolders);
        if (found) return found;
      }
    }
    return null;
  };

  if (folders) {
    const found = searchInFolders(folders);
    if (found) return found;
  }

  return segmentId;
};

// Helper function to count selected segments in a folder
const getSelectedSegmentsCount = (
  folder: FolderItem,
  selectedSegmentIds: string[]
): number => {
  let count = 0;

  if (folder.customerGroups) {
    count += folder.customerGroups.filter((group) =>
      selectedSegmentIds.includes(group.id)
    ).length;
  }

  if (folder.subFolders) {
    folder.subFolders.forEach((subFolder) => {
      count += getSelectedSegmentsCount(subFolder, selectedSegmentIds);
    });
  }

  return count;
};

// Component to render a folder item (expandable)
const FolderItemComponent: React.FC<{
  folder: FolderItem;
  level: number;
  selectedSegmentIds: string[];
  onToggleSegment: (segmentId: string) => void;
  expandedFolders: string[];
  onToggleFolder: (folderId: string) => void;
}> = ({
  folder,
  level,
  selectedSegmentIds,
  onToggleSegment,
  expandedFolders,
  onToggleFolder,
}) => {
  const isExpanded = expandedFolders.includes(folder.id);
  const selectedCount = getSelectedSegmentsCount(folder, selectedSegmentIds);

  return (
    <div className="segment-dropdown-item">
      <div
        className={`segment-folder-item ${
          isExpanded ? 'expanded' : ''
        } primary-font-semibold`}
        style={{ paddingLeft: `${level * 20}px` }}
        onClick={() => onToggleFolder(folder.id)}
      >
        <span className={`caret ${isExpanded ? 'open' : ''}`}>
          <Icon type="antdesign" name="caretright" size={12} color="#000" />
        </span>
        <span className="segment-folder-label">
          {folder.name}
          {selectedCount > 0 && <span className="badge">{selectedCount}</span>}
        </span>
      </div>
      {isExpanded && (
        <div>
          {/* Render customer groups in this folder */}
          {folder.customerGroups?.map((group) => {
            const isSelected = selectedSegmentIds.includes(group.id);
            return (
              <div
                key={group.id}
                className="segment-option primary-font-regular"
                style={{ paddingLeft: `${(level + 1) * 16}px` }}
                onClick={() => onToggleSegment(group.id)}
              >
                <img
                  alt="checkbox"
                  src={
                    isSelected
                      ? SHARED_SVGS.CheckBoxZonoBlue
                      : SHARED_SVGS.CheckBoxDefault
                  }
                  style={{ cursor: 'pointer', marginRight: '0px' }}
                />
                <span>{group.name}</span>
              </div>
            );
          })}
          {/* Recursively render subfolders */}
          {folder.subFolders?.map((subFolder) => (
            <FolderItemComponent
              key={subFolder.id}
              folder={subFolder}
              level={level + 1}
              selectedSegmentIds={selectedSegmentIds}
              onToggleSegment={onToggleSegment}
              expandedFolders={expandedFolders}
              onToggleFolder={onToggleFolder}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const CustomerSegmentSelector: React.FC<
  CustomerSegmentSelectorProps
> = ({
  selectedSegments,
  onChange,
  folders = [],
  channels = [],
  isLoading,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedFolders, setExpandedFolders] = useState<string[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Expand all folders initially
  useEffect(() => {
    if (folders && folders.length > 0) {
      const expandAllFolders = (folderList: FolderItem[]): string[] => {
        let ids: string[] = [];
        folderList.forEach((folder) => {
          ids.push(folder.id);
          if (folder.subFolders && folder.subFolders.length > 0) {
            ids = [...ids, ...expandAllFolders(folder.subFolders)];
          }
        });
        return ids;
      };
      setExpandedFolders(expandAllFolders(folders));
    }
  }, [folders]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSegmentClick = (segmentId: string) => {
    if (selectedSegments.includes(segmentId)) {
      onChange(selectedSegments.filter((id) => id !== segmentId));
    } else {
      onChange([...selectedSegments, segmentId]);
    }
  };

  const handleRemoveSegment = (segmentId: string) => {
    onChange(selectedSegments.filter((id) => id !== segmentId));
  };

  const handleToggleFolder = (folderId: string) => {
    if (expandedFolders.includes(folderId)) {
      setExpandedFolders(expandedFolders.filter((id) => id !== folderId));
    } else {
      setExpandedFolders([...expandedFolders, folderId]);
    }
  };

  if (isLoading) {
    return (
      <div className="form-field segment-selector">
        <span className="primary-font-regular">Choose Customer Segments</span>
        <div className="segment-select">
          <span className="placeholder primary-font-regular">
            Loading segments...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="form-field segment-selector" ref={dropdownRef}>
      <span className="primary-font-regular">Choose Customer Segments</span>
      <div
        className={`segment-select ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="selected-segments">
          {selectedSegments.length > 0 ? (
            <div className="segment-tags">
              {selectedSegments.slice(0, 2).map((segmentId) => (
                <TagItem
                  key={segmentId}
                  mainText={_.startCase(
                    _.toLower(
                      getSegmentName(segmentId, folders, channels) || ''
                    )
                  )}
                  onDelete={() => handleRemoveSegment(segmentId)}
                />
              ))}
              {selectedSegments.length > 2 && (
                <span className="more-segments primary-font-regular">
                  +{selectedSegments.length - 2} more
                </span>
              )}
            </div>
          ) : (
            <span className="placeholder">Select customer segments</span>
          )}
        </div>
        <ChevronDown
          size={18}
          className={`dropdown-icon ${isOpen ? 'open' : ''}`}
        />
      </div>
      {isOpen && (
        <div className="segment-dropdown">
          {/* Render channels (root level segments) */}
          {channels.map((channel) => {
            const isSelected = selectedSegments.includes(channel.id);
            return (
              <div
                key={channel.id}
                className="segment-option primary-font-regular"
                onClick={() => handleSegmentClick(channel.id)}
              >
                <img
                  alt="checkbox"
                  src={
                    isSelected
                      ? SHARED_SVGS.CheckBoxZonoBlue
                      : SHARED_SVGS.CheckBoxDefault
                  }
                  style={{ cursor: 'pointer', marginRight: '8px' }}
                />
                <span>{channel.name}</span>
              </div>
            );
          })}
          {/* Render folders */}
          {folders.map((folder) => (
            <FolderItemComponent
              key={folder.id}
              folder={folder}
              level={0}
              selectedSegmentIds={selectedSegments}
              onToggleSegment={handleSegmentClick}
              expandedFolders={expandedFolders}
              onToggleFolder={handleToggleFolder}
            />
          ))}
        </div>
      )}
    </div>
  );
};
