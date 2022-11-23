import React, { useState } from 'react';
import { View, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { CustomAvatar } from '../../lib';
import { imageTitle } from '@zonofi/shared';
import { useTheme } from 'react-native-paper';

interface LoadEarlierProps {
  channel: any;
  isLoading: boolean;
  showLoadEalier: boolean;
  loadEarlierMessages: () => void;
}

export const LoadEarlier: React.FC<LoadEarlierProps> = ({
  channel,
  showLoadEalier,
  isLoading,
  loadEarlierMessages,
}) => {
  console.log(channel.id, showLoadEalier, isLoading, 'LOADEAR');
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;

  let title = channel.channelName ?? 'Unknown';
  return (
    <View style={styles.headerView}>
      <View>
        <CustomAvatar
          style={[styles.imageStyle]}
          userName={title}
          source={channel.avatar}
          titleStyle={styles.imageTextStyle}
          title={imageTitle(title, 1)}
        />
        <Text
          style={[
            fonts.regular,
            fontSize.h2,
            //@ts-ignore
            { color: colors.white, paddingTop: 10, paddingBottom: 5 },
          ]}
        >
          {title}
        </Text>
        <Text
          style={[
            fonts.regular,
            fontSize.p1,
            { color: '#9295a5', lineHeight: 17 },
          ]}
        >
          {channel?.description}
        </Text>
      </View>
      {showLoadEalier && (
        <TouchableOpacity onPress={loadEarlierMessages} style={styles.loadView}>
          <Text
            style={[
              fonts.regular,
              fontSize.p1,
              {
                //@ts-ignore
                color: colors.white,
                justifyContent: 'center',
                alignItems: 'center',
                paddingRight: 5,
              },
            ]}
          >
            {isLoading ? 'Loading' : 'Load earlier messages'}
          </Text>
          {isLoading && <ActivityIndicator size="small" color="#fff" />}
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  headerView: {
    paddingHorizontal: '25rem',
  },
  imageStyle: {
    width: '66rem',
    height: '66rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '33rem',
    marginTop: '10rem',
  },
  imageTextStyle: {
    fontSize: '30rem',
  },
  loadView: {
    height: '30rem',
    padding: '10rem',
    backgroundColor: '#21222b',
    alignSelf: 'center',
    borderRadius: '20rem',
    marginVertical: '15rem',
    paddingHorizontal: '20rem',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
});
