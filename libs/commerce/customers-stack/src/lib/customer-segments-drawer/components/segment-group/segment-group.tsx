import React, { useMemo, useState } from 'react';
import './segment-group.scss';
import { Channel } from '../channel/channel';
import { SegmentItem } from '../segment-item/segment-item';
import { Channel as ChannelType, Folder } from '@zonofi/seller-rtk-store';

interface SegmentGroupProps {
  folders?: Folder[];
  channels?: ChannelType[];
  selectedChannelIds: string[];
  toggleChecked: (id: string, value: boolean) => void;
}

const getSelectedChannelsCount = (
  folder: Folder,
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
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="segment-group primary-font-semibold">
      {folders?.map((item) => {
        const selectedChannelsCount = useMemo(
          () => getSelectedChannelsCount(item, selectedChannelIds),
          [item, selectedChannelIds]
        );
        return (
          <div key={item.id} className="segment-group primary-font-semibold">
            <SegmentItem
              badge={selectedChannelsCount}
              isExpanded={isExpanded}
              setIsExpanded={setIsExpanded}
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
          <Channel
            id={c.id}
            name={c.channelName}
            isSelected={checked}
            onClick={() => toggleChecked(c.id, !checked)}
            key={c.id + id}
          />
        );
      })}
    </div>
  );
};
