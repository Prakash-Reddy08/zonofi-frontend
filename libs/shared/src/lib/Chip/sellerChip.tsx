import { ThemeContext } from '../contexts/ThemeContext';
import React, { useContext, useMemo } from 'react';
import Popup from 'reactjs-popup';
import './sellerChip.scss';

export interface ChipsListItem {
  text: string;
  color?: string;
  backgroundColor?: string;
  icon?: string;
  emoji?: string;
  fontSize?: string;
}
const ChipTag: React.FC<ChipsListItem> = ({
  text,
  backgroundColor = '#f5f5f5',
  color,
  icon,
  emoji,
  fontSize = '10px',
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div
      style={{
        backgroundColor,
        color,
        ...theme.fontConfig.regular,
        display: 'flex',
        alignItems: 'center',
        fontSize,
      }}
      className="seller-chip-tag"
    >
      {emoji && <span style={{ fontSize }}>{emoji}</span>}
      {icon && <img src={icon} alt="tag-icon" />}
      {text}
    </div>
  );
};

const MoreChips: React.FC<{ tags: ChipsListItem[]; fontSize?: string }> = ({
  tags = [],
  fontSize = 10,
}) => {
  const { theme } = useContext(ThemeContext);

  if (tags.length === 0) return null;
  return (
    <Popup
      trigger={
        <div
          className="seller-more-chip-tags-count"
          style={{
            ...theme.fontConfig.regular,
            fontSize,
            display: 'flex',
            alignItems: 'center',
            marginRight: '4px',
          }}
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
      <div className="seller-more-chip-tags-popup">
        {tags.map((tag, index) => (
          <ChipTag {...tag} key={index} />
        ))}
      </div>
    </Popup>
  );
};
export const Chips: React.FC<{
  tags: ChipsListItem[];
  fontSize?: string;
  limit?: number;
}> = ({ tags, fontSize, limit = 4 }) => {
  const moreTags = useMemo(() => (tags || [])?.slice(limit), [tags]);

  return (
    <div className="seller-tags-list">
      {(tags || []).slice(0, limit).map((item, index) => (
        <ChipTag {...item} key={index} fontSize={fontSize} />
      ))}
      {moreTags?.length > 0 && (
        <MoreChips tags={moreTags} fontSize={fontSize} />
      )}
    </div>
  );
};
