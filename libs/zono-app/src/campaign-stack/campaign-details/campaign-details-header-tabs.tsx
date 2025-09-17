import React, { cloneElement, useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import { CampaignTabActions, CampaignTabEnums } from '../../types';
import { colors, globalStyles } from '../../styles';
import { TouchableEvent, Text } from '../../common';
import { SVGS } from '../../assets';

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
}

export const CampaignDetailsHeaderTabs: React.FC<
  CampaignDetailsHeaderTabsProps
> = ({ activeTab, tabs, onTabPress, onSearchPress, onDownloadPress }) => {
  const hiddenActions = useMemo<
    Partial<Record<CampaignTabEnums, CampaignTabActions[]>>
  >(
    () => ({
      [CampaignTabEnums.ANALYTICS]: ['search', 'download'],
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

      {isActionVisible(activeTab, 'download') && (
        <TouchableEvent onPress={onDownloadPress}>
          <SVGS.DownloadCircle />
        </TouchableEvent>
      )}
    </View>
  );
};
