import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Divider } from '.';
import { OrderSourceFiles } from '@zonofi/seller-rtk-store';
import { SVGS } from '../assets';

interface MediaReferencesComponentProps {
  sourceFiles: OrderSourceFiles[];
  title?: string;
  actionText?: string;
  onActionPress: () => void;
  containerStyle?: object;
  titleStyle?: object;
  actionStyle?: object;
  onItemPress?: (item: OrderSourceFiles) => void;
}

export const MediaReferencesComponent: React.FC<
  MediaReferencesComponentProps
> = ({
  sourceFiles,
  title = 'References',
  actionText = 'View',
  onActionPress,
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
          {title}
        </Text>

        <TouchableOpacity
          activeOpacity={0.7}
          hitSlop={globalStyles.hitSlopStyle}
          onPress={onActionPress}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].brandiesBlue },
              actionStyle,
            ]}
          >
            {actionText}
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
          <TouchableOpacity
            key={index}
            activeOpacity={0.7}
            onPress={() => onItemPress?.(item)}
          >
            {item?.mediaType === 'image' ? (
              <View
                style={[
                  globalStyles.flexRowAlCenterJcCenter,
                  globalStyles.p2,
                  globalStyles.borderRd4,
                  {
                    backgroundColor: colors['lightTheme'].mistGray,
                  },
                ]}
              >
                <Image
                  source={{ uri: item?.url }}
                  style={[
                    globalStyles.borderRd4,
                    {
                      height: 44,
                      width: 44,
                    },
                  ]}
                  resizeMode="contain"
                />
              </View>
            ) : item?.mediaType === 'doc' ? (
              <View
                style={[
                  globalStyles.alCentJcCenter,
                  globalStyles.borderRd4,
                  globalStyles.p8,
                  { backgroundColor: colors['lightTheme'].whiteSmoke },
                ]}
              >
                <SVGS.Document />
              </View>
            ) : (
              <View
                style={[
                  globalStyles.alCentJcCenter,
                  globalStyles.borderRd4,
                  {
                    backgroundColor: colors['lightTheme'].whiteSmoke,
                    paddingTop: 9.5,
                    paddingBottom: 7.5,
                    paddingHorizontal: 5.5,
                  },
                ]}
              >
                <SVGS.WhatsappOrder />
                <Text
                  style={[
                    globalStyles.ttHovesRegular8,
                    globalStyles.mT6,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {'Whatsapp'}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};
