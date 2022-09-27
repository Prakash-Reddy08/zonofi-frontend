import React, { useState } from 'react';
import { View, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import CustomAvatar from '../../CustomAvatar';
import { imageTitle } from '@zonofi/seller-helpers';
import { useTheme } from 'react-native-paper';

const LoadEarlier = (props) => {
  const { channelItem } = props;
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;

  console.log('2232131321', props.showLoadEarlier);
  let title = channelItem?.channelName ?? 'Unknown';
  return (
    <View style={styles.headerView}>
      <View>
        <CustomAvatar
          style={[styles.imageStyle]}
          userName={title}
          source={channelItem?.avatar}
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
          {channelItem?.description}
        </Text>
      </View>
      {props.showLoadEarlier && (
        <TouchableOpacity
          onPress={() => props.loadEarlierMessages()}
          style={styles.loadView}
        >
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
            {props.isLoadingEarlier ? 'Loading' : 'Load earlier messages'}
          </Text>
          {props.isLoadingEarlier && (
            <ActivityIndicator size="small" color="#fff" />
          )}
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

export default LoadEarlier;
