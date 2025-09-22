import React, { cloneElement, useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import { CampaignTabActions, CampaignTabEnums } from '../../types';
import { colors, globalStyles } from '../../styles';
import { TouchableEvent, Text, AnimatedSearchBar } from '../../common';
import { SVGS } from '../../assets';
import { Strings } from '../../locales';

interface CampaignDetailsHeaderTabsProps {
  activeTab: CampaignTabEnums;
  tabs: {
    key: CampaignTabEnums;
    label: string;
    icon: React.ReactElement;
  }[];
  onTabPress?: (tab: CampaignTabEnums) => void;
  onSearchPress?: () => void;
  onDownloadPress?: () => void;
  onFilterPress?: () => void;
  showSearch?: boolean;
  placeholder?: string;
}

export const CampaignDetailsHeaderTabs: React.FC<
  CampaignDetailsHeaderTabsProps
> = ({
  activeTab,
  tabs,
  onTabPress,
  onSearchPress,
  onDownloadPress,
  onFilterPress,
  showSearch = false,
  placeholder = Strings.SEARCH,
}) => {
  const hiddenActions = useMemo<
    Partial<Record<CampaignTabEnums, CampaignTabActions[]>>
  >(
    () => ({
      [CampaignTabEnums.ANALYTICS]: ['search', 'filter', 'download'],
      [CampaignTabEnums.STATS]: ['search'],
      [CampaignTabEnums.AUDIENCE]: ['filter'],
      [CampaignTabEnums.PRODUCTS]: ['search'],
    }),
    []
  );

  const isActionVisible = (tab: CampaignTabEnums, action: CampaignTabActions) =>
    !hiddenActions[tab]?.includes(action);

  return (
    <View
      style={[
        globalStyles.p12,
        globalStyles.flexRowAlCenter,
        globalStyles.gap8,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      {showSearch ? (
        <AnimatedSearchBar
          placeholder={placeholder}
          showSearchIcon
          iconColor={colors['lightTheme'].dimGray}
          placeholderTextColor={colors['lightTheme'].dimGray}
          placeHolderStyle={[globalStyles.ttHovesRegular16]}
          ICON_SIZE={18}
          autoFocus={false}
          searchParentViewStyle={{
            ...globalStyles.pH0,
            marginVertical: -2,
          }}
          searchContainerStyle={{
            ...globalStyles.borderWidth1,
            borderColor: colors['lightTheme'].mistGray,
          }}
          searchBarHeight={40}
          hideVerticalSpace
          onPress={onSearchPress}
        />
      ) : (
        <>
          {isActionVisible(activeTab, 'search') && (
            <TouchableEvent onPress={onSearchPress}>
              <SVGS.SearchCircle />
            </TouchableEvent>
          )}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[globalStyles.gap8]}
          >
            {tabs.map(({ key, icon, label }) => {
              const isActive = activeTab === key;
              return (
                <TouchableEvent
                  key={key}
                  style={[
                    globalStyles.pH14,
                    globalStyles.pV8,
                    globalStyles.borderRd50,
                    globalStyles.borderWidth1,
                    globalStyles.flexRowAlCenter,
                    globalStyles.gap2,
                    {
                      borderColor: isActive
                        ? colors['lightTheme'].black
                        : colors['lightTheme'].dimGray,
                      backgroundColor: isActive
                        ? colors['lightTheme'].black
                        : colors['lightTheme'].white,
                    },
                  ]}
                  onPress={() => onTabPress?.(key)}
                >
                  {cloneElement(icon, {
                    fill: isActive
                      ? colors['lightTheme'].white
                      : colors['lightTheme'].jetBlack,
                  })}
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold14,
                      {
                        color: isActive
                          ? colors['lightTheme'].white
                          : colors['lightTheme'].dimGray,
                      },
                    ]}
                  >
                    {label}
                  </Text>
                </TouchableEvent>
              );
            })}
          </ScrollView>
          {isActionVisible(activeTab, 'filter') && (
            <TouchableEvent onPress={onFilterPress}>
              <SVGS.FilterCircle />
            </TouchableEvent>
          )}
          {isActionVisible(activeTab, 'download') && (
            <TouchableEvent onPress={onDownloadPress}>
              <SVGS.DownloadCircle />
            </TouchableEvent>
          )}
        </>
      )}
    </View>
  );
};
