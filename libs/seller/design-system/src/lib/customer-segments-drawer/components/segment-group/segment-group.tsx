import React, { useState, useEffect } from 'react';
import './segment-group.scss';
import { Channel } from '../channel/channel';
import { SegmentItem } from '../segment-item/segment-item';
import {
  RootCustomerGroups,
  SubFolders,
  FolderItem,
} from '@zonofi/seller-rtk-store';

interface SegmentGroupProps {
  folders?: FolderItem[];
  channels?: RootCustomerGroups[];
  selectedChannelIds: string[];
  preSelectedChIds?: string[];
  toggleChecked: (id: string, value: boolean) => void;
  isSingleSelection?: boolean;
}

const getSelectedChannelsCount = (
  folder: FolderItem,
  selectedChannelIds: string[]
): number => {
  let count = 0;

  if (folder.subFolders) {
    count += folder.subFolders.filter((channel) =>
      selectedChannelIds.includes(channel.id)
    ).length;
  }
  if (folder.subFolders) {
    folder.subFolders.forEach((subFolder) => {
      count += getSelectedChannelsCount(subFolder, selectedChannelIds);
    });
  }

  return count;
};

export const SegmentGroup: React.FC<SegmentGroupProps> = ({
  folders,
  channels,
  selectedChannelIds,
  preSelectedChIds = [],
  toggleChecked,
  isSingleSelection,
}) => {
  const [expandedFolderId, setExpandedFolderIds] = useState<string[]>([]);

  // Expand all folders initially
  useEffect(() => {
    if (folders) {
      setExpandedFolderIds(folders.map((folder) => folder.id));
    }
  }, [folders]);

  return (
    <div className="segment-group primary-font-semibold">
      {folders?.map((item) => {
        const selectedChannelsCount = getSelectedChannelsCount(
          item,
          selectedChannelIds
        );
        const isExpanded = expandedFolderId.includes(item.id);
        return (
          <div key={item.id} className="segment-group primary-font-semibold">
            <SegmentItem
              badge={selectedChannelsCount}
              isExpanded={isExpanded}
              toggleExpand={() => {
                if (isExpanded) {
                  setExpandedFolderIds((prev) =>
                    prev.filter((id) => id !== item.id)
                  );
                } else {
                  setExpandedFolderIds((prev) => [...prev, item.id]);
                }
              }}
              text={item.name}
            />
            {isExpanded && (
              <div className="child-segment">
                <SegmentGroup
                  folders={item.subFolders}
                  channels={item.customerGroups}
                  selectedChannelIds={selectedChannelIds}
                  preSelectedChIds={preSelectedChIds}
                  toggleChecked={toggleChecked}
                  isSingleSelection={isSingleSelection}
                />
              </div>
            )}
          </div>
        );
      })}
      {channels?.map((c, id) => {
        const checked = selectedChannelIds.includes(c.id);
        const disabled = preSelectedChIds.includes(c.id);
        console.log('disabled, checked : ', {
          disabled,
          checked,
          preSelectedChIds,
        });
        return (
          <Channel
            id={c.id}
            name={c.name}
            isSelected={checked}
            onClick={() =>
              toggleChecked(c.id, isSingleSelection ? true : !checked)
            }
            key={c.id + id}
            isSingleSelection={isSingleSelection}
            disabled={disabled}
          />
        );
      })}
    </div>
  );
};
