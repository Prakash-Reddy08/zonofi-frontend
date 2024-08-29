import { ChannelListItem } from '@zonofi/comms-helpers';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ThemeContext } from '@zonofi/shared';
import { Emoji } from 'emoji-picker-react';
import React, { useState } from 'react';
import Icon from 'react-native-easy-icon';

interface ForwardChannelListProps {
  list: ChannelListItem[];
  selectedChannels: string[];
  onChannelPress: (id: string) => void;
}

export const ForwardChannelList: React.FC<ForwardChannelListProps> = (
  props
) => {
  const { list, selectedChannels, onChannelPress } = props;

  const { theme } = React.useContext(ThemeContext);

  const channnelIds = selectedChannels.map((x) => x);
  const folders: string[] = [];

  const filterNestedList = (list: ChannelListItem[]): ChannelListItem[] => {
    return list.filter((item) => {
      if (item.isFolder && item.child && item.child.length > 0) {
        folders.push(item.id);
        item.child = filterNestedList(item.child);
      }
      return !item.isFolder || (item.child && item.child.length > 0);
    });
  };

  const filteredList = filterNestedList(list);
  const [expanded, setExpanded] = useState<string[]>(folders);

  const onFolderClick = (id: string) => {
    if (expanded.includes(id)) {
      setExpanded((prev) => prev.filter((x) => x !== id));
    } else {
      setExpanded((prev) => [...prev, id]);
    }
  };

  const renderListItem = (item: ChannelListItem) => {
    const { id, isFolder, name, child = [], iconId, isRoot } = item;
    const isExpanded = expanded.includes(id);

    return (
      <div
        key={id}
        className={`pn-forward__container__list__item ${
          isFolder
            ? 'pn-forward__container__list__folder'
            : isRoot
            ? 'pn-forward__container__list__root-channel'
            : ''
        }`}
      >
        <div style={{ position: 'absolute', left: 48 }}>
          {isFolder ? (
            <span style={{ height: 16, width: 16 }} />
          ) : channnelIds.includes(id) ? (
            <COMMS_SVGS.CheckboxChecked
              style={{ color: theme.secondary }}
              onClick={() => onChannelPress(id)}
            />
          ) : (
            <COMMS_SVGS.CheckboxUnchecked onClick={() => onChannelPress(id)} />
          )}
        </div>
        <div
          className="pn-forward__container__list__item"
          onClick={() => {
            if (isFolder) {
              onFolderClick(id);
            }
          }}
        >
          {isFolder ? (
            <Icon
              name={isExpanded ? 'caretdown' : 'caretright'}
              size={14}
              color="#BFC0C2"
              type="antdesign"
            />
          ) : (
            <Emoji unified={iconId || 'U+1F310'} size={14} />
          )}
          {name}
        </div>
        {isFolder && isExpanded && (
          <ForwardChannelList {...props} list={child || []} />
        )}
      </div>
    );
  };

  return (
    <div className="pn-forward__container__list">
      {filteredList.map(renderListItem)}
    </div>
  );
};
