import React, { useMemo, useState } from 'react';
import './segment-group.scss';
import { Channel } from '../channel/channel';
import { SegmentItem } from '../segment-item/segment-item';
import {
  Channel as ChannelType,
  FolderItem,
  CustomerGroupListItem,
  SubFolders,
} from '@zonofi/seller-rtk-store';

interface SegmentGroupProps {
  folders?: FolderItem[];
  channels?: CustomerGroupListItem[];
  selectedChannelIds: string[];
  toggleChecked: (id: string, value: boolean) => void;
}

const getSelectedChannelsCount = (
  folder: SubFolders,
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
  toggleChecked,
}) => {
  const [expandedFolderId, setExpandedFolderIds] = useState<string[]>([]);

  return (
    <div className="segment-group primary-font-semibold" style={{ gap: '4px' }}>
      {folders?.map((item) => {
        const selectedChannelsCount = getSelectedChannelsCount(
          item,
          selectedChannelIds
        );
        const isExpanded = expandedFolderId.includes(item.id);
        return (
          <div
            key={item.id}
            className="segment-group primary-font-semibold"
            style={{ textTransform: 'capitalize', gap: '4px' }}
          >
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
                  toggleChecked={toggleChecked}
                />
              </div>
            )}
          </div>
        );
      })}
      {channels?.map((c, id) => {
        const checked = selectedChannelIds.includes(c.id);
        return (
          <Channel
            id={c.id}
            name={c.name}
            isSelected={checked}
            onClick={() => toggleChecked(c.id, !checked)}
            key={c.id + id}
          />
        );
      })}
    </div>
  );
};
