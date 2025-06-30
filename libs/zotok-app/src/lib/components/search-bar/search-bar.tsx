import React, { useState } from 'react';
import './search-bar.scss';
import { View } from '../../common';
import { SVGS } from '../../assets';

export const SearchBar: React.FC = () => {
  return (
    <View className="search-bar">
      <img src={SVGS.SearchIcon} />
      <input
        type="text"
        className="search-input"
        placeholder={'Search'}
        // value={''}
        onChange={() => {}}
      />
    </View>
  );
};
