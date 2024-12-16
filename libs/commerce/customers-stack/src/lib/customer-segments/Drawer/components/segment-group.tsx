import React, { useState } from 'react';
import Icon from 'react-native-easy-icon';
import './segment-group.scss';
import { Channel } from './channel';
import { SegmentItem } from './segment-item';
export interface Channel {
  id: number;
  name: string;
}

export interface Folder {
  id: string;
  name: string;
  colorCode: string;
  shadeVariation: string;
  channels: Channel[];
  subFolders?: Folder[];
}

interface SegmentGroupProps {
  folders: Folder[];
}
export const SegmentGroup: React.FC<SegmentGroupProps> = ({ folders }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return folders.map((item) => {
    return (
      <div key={item.id} className="segment-group primary-font-semibold">
        <SegmentItem
          badge={1}
          isExpanded={isExpanded}
          setIsExpanded={setIsExpanded}
          text={item.name}
        />
        {item.subFolders && item.subFolders.length > 0 && isExpanded && (
          <div className="child-segment">
            <SegmentGroup folders={item.subFolders} />
          </div>
        )}
        {item.channels.map((c, id) => {
          return (
            <Channel
              id={c.id}
              name={c.name}
              isSelected={false}
              onClick={() => {}}
              key={c.id + id}
            />
          );
        })}
      </div>
    );
  });
};
