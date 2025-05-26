import React from 'react';
import { TouchableOpacity, View, Text, FlatList } from 'react-native';
import { colors, globalStyles } from '../../styles';
import Icon from 'react-native-easy-icon';
import { ACTUAL_WIDTH } from '../../constants';
import { Divider } from 'react-native-paper';
import {
  DownloadItem,
  DownloadItemData,
  DownloadItemProps,
} from './download-item';

export interface DownloadViewProps extends DownloadItemProps {
  title: string;
  data: DownloadItemData[];
}

export const DownloadView: React.FC<DownloadViewProps> = (props) => {
  const { data, onClose, title } = props;
  return (
    <View
      style={[
        globalStyles.pT12,
        globalStyles.topBorderR24,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pH12,
          globalStyles.flex1,
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          style={[globalStyles.flex1]}
          onPress={onClose}
          hitSlop={globalStyles.hitSlopStyle}
        >
          <Icon
            type="antdesign"
            name="close"
            size={22}
            color={colors['lightTheme'].textSecondary}
          />
        </TouchableOpacity>
        <Text
          style={[
            globalStyles.ttHovesDemiBold18,
            {
              color: colors['lightTheme'].textPrimary,
              right: ACTUAL_WIDTH / 2 - 126,
            },
            globalStyles.flex1,
          ]}
        >
          {title}
        </Text>
      </View>
      <Divider style={[globalStyles.divider, globalStyles.mV10]} />
      <FlatList
        data={data}
        renderItem={({ item }) => <DownloadItem {...item} {...props} />}
        ItemSeparatorComponent={() => (
          <Divider style={[globalStyles.divider, globalStyles.mV10]} />
        )}
      />
      <Divider style={[globalStyles.divider, globalStyles.mV10]} />
    </View>
  );
};
