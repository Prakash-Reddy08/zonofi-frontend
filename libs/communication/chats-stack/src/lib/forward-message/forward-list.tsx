import { Avatar } from '@zonofi/chats-web';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ThemeContext } from '@zonofi/shared';
import React from 'react';

interface ForwardListItem {
  id: string;
  name: string;
}

interface ForwardListProps {
  list: ForwardListItem[];
  selectedIds: string[];
  onItemPress: (val: string) => void;
}

export const ForwardList: React.FC<ForwardListProps> = ({
  list,
  selectedIds,
  onItemPress,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const renderListItem = (item: ForwardListItem) => {
    const { id, name } = item;
    return (
      <div key={id} className={`pn-forward__container__list__item`}>
        {selectedIds.includes(id) ? (
          <COMMS_SVGS.CheckboxChecked
            color={theme.secondary}
            onClick={() => onItemPress(id)}
            style={{ marginRight: 8 }}
          />
        ) : (
          <COMMS_SVGS.CheckboxUnchecked
            onClick={() => onItemPress(id)}
            style={{ marginRight: 8 }}
          />
        )}
        <Avatar id={id} size={'x_mini'} title={name} />
        {name}
      </div>
    );
  };

  return (
    <div className="pn-forward__container__list">
      {list.map(renderListItem)}
    </div>
  );
};
