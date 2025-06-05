import React from 'react';
import Icon from 'react-native-easy-icon';
import './search-segments.scss';
interface SearchRoutesProps {
  value: string;
  onChange: (value: string) => void;
  placeHolder: string;
}
export const SearchRoutes: React.FC<SearchRoutesProps> = ({
  value,
  onChange,
  placeHolder,
}) => {
  return (
    <div className="search-input-container routes">
      <Icon name="search1" type="antdesign" size={18} />
      <input
        type="text"
        className="search-input"
        placeholder={placeHolder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};
