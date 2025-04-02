import {
  dispatch,
  getMobileSearchByScreen,
  MobileSiftScreen,
  updateMobileSearchByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { debounce } from 'lodash';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { Text } from '../text';
import { TextInput } from '../text-input';

const INPUT_HEIGHT = 36;
interface SearchComponentProps {
  screen: MobileSiftScreen;
}

const SearchComponent: React.FC<SearchComponentProps> = ({ screen }) => {
  const { active = false, searchKey = '' } = useAppSelector(
    getMobileSearchByScreen(screen)
  );
  const [query, setQuery] = React.useState<string>(searchKey);

  const debouncedSearch = React.useCallback(
    debounce((searchQuery: string) => {
      dispatch(
        updateMobileSearchByScreen({
          screen,
          active,
          searchKey: searchQuery,
        })
      );
    }, 300),
    [dispatch, screen, active]
  );

  const handleInputChange = React.useCallback(
    (text: string) => {
      setQuery(text);
      debouncedSearch(text);
    },
    [debouncedSearch]
  );

  const onCancel = React.useCallback(() => {
    setQuery('');
    dispatch(
      updateMobileSearchByScreen({
        screen,
        searchKey: '',
        active: false,
      })
    );
  }, [screen]);

  const onClearSearch = React.useCallback(() => {
    setQuery('');
    dispatch(
      updateMobileSearchByScreen({
        screen,
        searchKey: '',
      })
    );
  }, [screen]);

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <SVGS.SearchCircle width={44} height={36} />
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={handleInputChange}
          placeholder={Strings.SEARCH_PLACEHOLDER}
          placeholderTextColor={colors['lightTheme'].black}
        />
        {!!query && (
          <TouchableOpacity activeOpacity={0.8} onPress={onClearSearch}>
            <SVGS.CrossBlack width={18} height={18} />
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity onPress={onCancel} activeOpacity={0.8}>
        <Text style={styles.cancel}>{Strings.CANCEL}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...globalStyles.pH16,
    ...globalStyles.pV12,
    ...globalStyles.flexRowAlCenter,
    ...globalStyles.gap9,
  },
  searchBar: {
    ...globalStyles.flex1,
    ...globalStyles.flexRowAlCenter,
    ...globalStyles.borderRd32,
    ...globalStyles.borderWidth1,
    ...globalStyles.pR12,
    backgroundColor: colors['lightTheme'].snowColor,
    borderColor: colors['lightTheme'].mistGray,
  },
  input: {
    flex: 1,
    height: INPUT_HEIGHT,
    backgroundColor: colors['lightTheme'].snowColor,
    ...globalStyles.ttHovesRegular16,
    ...globalStyles.pV0,
    marginTop: 2,
    color: colors['lightTheme'].black,
  },
  cancel: {
    ...globalStyles.ttHovesMedium16,
    color: colors['lightTheme'].black,
  },
});

export default SearchComponent;
