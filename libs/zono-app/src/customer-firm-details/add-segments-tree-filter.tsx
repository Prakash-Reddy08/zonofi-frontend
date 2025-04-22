import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ListRenderItemInfo,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';

// Types
interface ChannelType {
  id: string;
  channelName: string;
}

interface Folder {
  id: string;
  name: string;
  channels?: ChannelType[];
  subFolders?: Folder[];
}

interface SegmentGroupProps {
  folders?: Folder[];
  channels?: ChannelType[];
  selectedChannelIds: string[];
  alreadySelectedChannelIds: string[]
  toggleChecked: (id: string, value: boolean) => void;
}

export const AddSegmentsTreeFilter: React.FC<SegmentGroupProps> = ({
    folders = [],
    channels = [],
    selectedChannelIds = [],
    alreadySelectedChannelIds = [],
    toggleChecked,
  }) => {
    const [expandedFolderIds, setExpandedFolderIds] = useState<string[]>([]);
  
    const toggleExpand = (id: string) => {
      setExpandedFolderIds((prev) =>
        prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
      );
    };
  
    // Prepare the unified data for FlatList
    const combinedData = [
      ...folders.map((folder) => ({ ...folder, type: 'folder' as const })),
      ...channels.map((channel) => ({ ...channel, type: 'channel' as const })),
    ];
  
    const renderItem = ({ item }: ListRenderItemInfo<any>) => {
      if (item.type === 'folder') {
        const isExpanded = expandedFolderIds.includes(item.id);
  
        return (
          <View key={item.id}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => toggleExpand(item?.id)}
              style={[globalStyles.flexRowAlCenter, globalStyles.gap4, globalStyles.mB10]}
              hitSlop={{ left: 5, top: 5, right: 5, bottom: 5 }}
            >
              {isExpanded ? <SVGS.ArrowDownFilled /> : <SVGS.ArrowRightFilled />}
              <Text
                style={[
                  globalStyles.ttHovesBold16,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {item?.name}
              </Text>
            </TouchableOpacity>
  
            {/* Render nested content if expanded */}
            {isExpanded && (
              <View style={globalStyles.pL14}>
                <AddSegmentsTreeFilter
                  folders={item.subFolders}
                  channels={item.channels}
                  selectedChannelIds={selectedChannelIds}
                  alreadySelectedChannelIds={alreadySelectedChannelIds}
                  toggleChecked={toggleChecked}
                />
              </View>
            )}
          </View>
        );
      }
  
      if (item.type === 'channel') {
        const isSelected = selectedChannelIds.includes(item.id);
        const isAlreadySelected = alreadySelectedChannelIds.includes(item.id);
        console.log(isAlreadySelected)
        return (
          <TouchableOpacity
            key={item.id}
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.gap10,
              globalStyles.mB8,
              globalStyles.p4,
            ]}
            hitSlop={{ left: 5, top: 5, right: 5, bottom: 5 }}
            onPress={() => toggleChecked(item.id, !isSelected)}
            disabled={isAlreadySelected}
          >
            <Icon
              type="material-community"
              name={isSelected ? 'checkbox-marked' : 'checkbox-blank-outline'}
              color={
                isSelected
                  ? colors['lightTheme'].black
                  : colors['lightTheme'].grey75Opacity
              }
              size={24}
            />
  
            <Text
              style={[
                globalStyles.ttHovesRegular16,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                  textAlign: 'center',
                },
              ]}
            >
              {item.channelName}
            </Text>
          </TouchableOpacity>
        );
      }
  
      return null;
    };
  
    return (
      <View style={[globalStyles.p12]}>
        <FlatList
          data={combinedData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={globalStyles.pB12}
        />
      </View>
    );
  };
