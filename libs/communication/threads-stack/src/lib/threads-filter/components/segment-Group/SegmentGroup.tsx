import React, { useMemo, useState } from 'react';
import './SegmentGroup.scss';
import { SegmentItem } from '../SegmentItem/SegmentItem';
import { Channel } from '../channel/channel';
// import { Channel } from '../channel/channel';
// import { SegmentItem } from '../segment-item/segment-item';

interface SegmentGroupProps {
  folders?: any[];
  channels?: any[];
  selectedChannelIds: string[];
  toggleChecked: (id: string, value: boolean) => void;
}

const getSelectedChannelsCount = (
  folder: any,
  selectedChannelIds: string[]
): number => {
  let count = 0;

  if (folder.channels) {
    count += folder.channels.filter((channel) =>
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
                  channels={item.channels}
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
          c.channelName && (
            <Channel
              id={c.id}
              name={c.channelName}
              isSelected={checked}
              onClick={() => toggleChecked(c.id, !checked)}
              key={c.id + id}
            />
          )
        );
      })}
    </div>
  );
};
