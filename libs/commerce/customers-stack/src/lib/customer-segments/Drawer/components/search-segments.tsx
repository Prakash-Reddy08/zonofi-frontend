import React from 'react';
import Icon from 'react-native-easy-icon';
import './search-segments.scss';
interface SearchSegmentProps {
  value: string;
  onChange: (value: string) => void;
  placeHolder?: string;
}
export const SearchSegment: React.FC<SearchSegmentProps> = ({
  value,
  onChange,
  placeHolder = 'Search customer segment',
}) => {
  return (
    <div className="search-input-container">
      <Icon name="search1" type="antdesign" size={15} />
      <input
        type="text"
        className="search-input"
        placeholder="Search customer segment"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};
