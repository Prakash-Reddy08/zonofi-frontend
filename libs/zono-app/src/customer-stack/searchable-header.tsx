import React from 'react';
import { View } from 'react-native';
import { AnimatedSearchBar, TopHeader } from '../common';
import { colors, globalStyles } from '../styles';
import { ACTUAL_WIDTH } from '../constants';

interface SearchableHeaderProps {
  headerText: string;
  subHeaderText: string;
  onGoBack: () => void;
  placeholder?: string;
  showSearch?: boolean;
  onSearchClick?: () => void;
}

export const SearchableHeader: React.FC<SearchableHeaderProps> = ({
  placeholder = '',
  headerText = '',
  subHeaderText = '',
  onGoBack = () => {},
  showSearch = false,
  onSearchClick = () => {},
}) => {
  return showSearch ? (
    <View style={[{ paddingTop: 28 }]}>
      <AnimatedSearchBar
        placeholder={placeholder}
        showSearchIcon
        iconColor={colors['lightTheme'].secondaryBlack}
        placeholderTextColor={colors['lightTheme'].textSecondary}
        placeHolderStyle={[
          globalStyles.ttHovesRegular16,
          globalStyles.height47,
          globalStyles.pV0,
        ]}
        ICON_SIZE={16}
        autoFocus={false}
        onPress={onSearchClick}
        searchParentViewStyle={{
          backgroundColor: colors['lightTheme'].white,
          paddingVertical: 12,
        }}
        hideVerticalSpace={true}
      />
    </View>
  ) : (
    <TopHeader
      headerText={headerText}
      onGoBack={onGoBack}
      subHeaderText={subHeaderText}
      onSearchClick={onSearchClick}
      subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
      truncateText={false}
    />
  );
};
