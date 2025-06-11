import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useMemo, useState, useEffect } from 'react';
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
      style={{ backgroundColor, color, ...theme.fontConfig.regular }}
      className="chip-tag"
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
          className="more-chip-tags-count"
          style={{ ...theme.fontConfig.regular, color: theme.text.primary }}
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
      <div
        className="more-chip-tags-popup"
        style={{ width: 'auto', maxWidth: '140px' }}
      >
        {tags.map((tag, index) => (
          <ChipTag {...tag} key={index} />
        ))}
      </div>
    </Popup>
  );
};
export const Chips: React.FC<{ tags: ChipsListItem[] }> = ({ tags }) => {
  // const moreTags = useMemo(() => (tags || [])?.slice(2), [tags]);

  const [visibleTagsCount, setVisibleTagsCount] = useState(2);
  console.log(tags);

  const updateVisibleTags = () => {
    if (window.innerWidth < 1460) {
      setVisibleTagsCount(1);
    } else {
      setVisibleTagsCount(2);
    }
  };

  useEffect(() => {
    updateVisibleTags();
    window.addEventListener('resize', updateVisibleTags);
    return () => {
      window.removeEventListener('resize', updateVisibleTags);
    };
  }, []);

  const visibleTags = useMemo(
    () => tags.slice(0, visibleTagsCount),
    [tags, visibleTagsCount]
  );
  const moreTags = useMemo(
    () => tags.slice(visibleTagsCount),
    [tags, visibleTagsCount]
  );

  // To apply ellipsis on the second ChipTag if the text length is more than 12
  //  const chipTagsWithEllipsis = (tags || []).slice(0, 2).map((item, index) => {
  //   if (index === 1 && item.text.length > 12) {
  //     item.text = item.text.slice(0, 12) + '...'; // Truncate and add ellipsis
  //   }
  //   return <ChipTag {...item} key={index} />;
  // });

  return (
    // <div className="tags-list">
    //   {(tags || []).slice(0, 2).map((item, index) => (
    //     <ChipTag {...item} key={index} />
    //   ))}
    //   {moreTags?.length > 0 && <MoreChips tags={moreTags} />}
    // </div>
    <div className="tags-list">
      {visibleTags.map((item, index) => (
        <ChipTag {...item} key={index} />
      ))}
      {moreTags.length > 0 && <MoreChips tags={moreTags} />}
    </div>
    // <div className="tags-list">
    //   {chipTagsWithEllipsis}
    //   {moreTags?.length > 0 && <MoreChips tags={moreTags} />}
    // </div>
  );
};
