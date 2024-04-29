import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors, Strings } from '@zonofi/shared';
import _ from 'lodash';
import { SVGS } from '../assets';

/* eslint-disable-next-line */
export interface SearchBarProps {
  searchText: string;
  setSearchText?: (value: string) => void;
  setSearchActive?: (state: boolean) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchText,
  setSearchText,
  setSearchActive,
  placeholder,
}) => {
  const [text, setText] = useState(searchText);

  const onClear = () => {
    setText('');
    setSearchText && setSearchText('');
  };

  const onSubmit = () => {
    setSearchText && setSearchText(text);
  };

  const onCancel = () => {
    setSearchActive && setSearchActive(false);
    setSearchText && setSearchText('');
    setText('');
  };

  return (
    <View style={styles.searchBarView}>
      <View style={styles.inputView}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder={placeholder ?? Strings.SEARCH}
          placeholderTextColor={colors.manatee.color}
          style={styles.textInput}
        />
        <Icon
          name="close"
          type="antdesign"
          size={20}
          color={colors.manatee.color}
          onPress={onClear}
        />
      </View>
      <View style={styles.searchBarActionView}>
        <TouchableOpacity onPress={onSubmit}>
          <Text style={[styles.searchBarGo]}>GO</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={onCancel}>
        <img src={SVGS.CloseIcon} alt="" height="20px" />
      </TouchableOpacity>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  searchBarView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: '5%',
  },
  inputView: {
    width: '30vw',
    borderColor: colors.charlestonGreen.secondary,
    borderWidth: 3,
    borderRadius: 6,
    color: colors.white.color,
    fontSize: 12,
    paddingHorizontal: 11,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: '1vw',
  },
  searchBarActionView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  searchBarGo: {
    color: colors.metallicSilver.color,
    fontSize: 12,
    letterSpacing: 1.2,
    paddingRight: 10,
  },
  iconView: {
    position: 'absolute',
    top: 10,
    right: 25,
    backgroundColor: colors.onyx.color,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 99,
  },
  textInput: {
    color: colors.white.color,
    paddingVertical: 0,
    width: '21rem',
  },
});

export default SearchBar;
