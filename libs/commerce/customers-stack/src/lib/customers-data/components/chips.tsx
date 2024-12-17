import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useMemo } from 'react';
import Popup from 'reactjs-popup';
import './chips.scss';
export interface ChipsListItem {
  text: string;
  color?: string;
  backgroundColor: string;
  icon?: string;
}
const ChipTag: React.FC<ChipsListItem> = ({
  text,
  backgroundColor,
  color,
  icon,
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div
      style={{ backgroundColor, color, ...theme.fontConfig.semiBold }}
      className="comms-font-size-mini chip-tag"
    >
      {icon && <img src={icon} alt="tag-icon" />}
      {text}
    </div>
  );
};

const MoreChips: React.FC<{ tags: ChipsListItem[] }> = ({ tags = [] }) => {
  const { theme } = useContext(ThemeContext);

  if (tags.length === 0) return null;
  return (
    <Popup
      trigger={
        <div
          className="more-chip-tags-count comms-font-size-mini"
          style={{ ...theme.fontConfig.semiBold, color: theme.text.primary }}
        >
          {`+ ${tags.length}`}
        </div>
      }
      on={['hover']}
      closeOnEscape
      arrow={false}
      arrowStyle={{ display: 'none' }}
      position={['bottom left', 'top left']}
    >
      <div className="more-chip-tags-popup">
        {tags.map((tag, index) => (
          <ChipTag {...tag} key={index} />
        ))}
      </div>
    </Popup>
  );
};
export const Chips: React.FC<{ tags: ChipsListItem[] }> = ({ tags }) => {
  const moreTags = useMemo(() => (tags || [])?.slice(2), [tags]);
  console.log(tags);
  return (
    <div className="tags-list">
      {(tags || []).slice(0, 2).map((item, index) => (
        <ChipTag {...item} key={index} />
      ))}
      {moreTags?.length > 0 && <MoreChips tags={moreTags} />}
    </div>
  );
};
