import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Divider } from '.';
import { OrderSourceFiles } from '@zonofi/seller-rtk-store';
import { MediaReferenceItem } from './media-reference-item';
import { Strings } from '../locales';

interface MediaReferencesComponentProps {
  sourceFiles: OrderSourceFiles[];
  onViewPress: () => void;
  containerStyle?: object;
  titleStyle?: object;
  actionStyle?: object;
  onItemPress?: (item: OrderSourceFiles) => void;
}

export const MediaReferencesComponent: React.FC<
  MediaReferencesComponentProps
> = ({
  sourceFiles,
  onViewPress,
  containerStyle = {},
  titleStyle = {},
  actionStyle = {},
  onItemPress,
}) => {
  return (
    <View
      style={[
        globalStyles.p12,
        globalStyles.borderRd12,
        globalStyles.mV16,
        globalStyles.mH16,
        { backgroundColor: colors['lightTheme'].white },
        containerStyle,
      ]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].black },
            titleStyle,
          ]}
        >
          {Strings.REFERENCES}
        </Text>

        <TouchableOpacity
          activeOpacity={0.7}
          hitSlop={globalStyles.hitSlopStyle}
          onPress={onViewPress}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].brandiesBlue },
              actionStyle,
            ]}
          >
            {Strings.VIEW}
          </Text>
        </TouchableOpacity>
      </View>
      <Divider
        style={[
          globalStyles.mV12,
          { backgroundColor: colors['lightTheme'].mistGray },
        ]}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          gap: 12,
        }}
      >
        {sourceFiles?.map((item, index) => (
          <MediaReferenceItem
            key={index}
            item={item}
            onPress={() => onItemPress?.(item)}
          />
        ))}
      </ScrollView>
    </View>
  );
};
