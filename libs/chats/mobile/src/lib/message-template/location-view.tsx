import React from 'react';
import { Linking, View, StyleSheet, Image } from 'react-native';
import { Text } from '../text';
import { LocationItem, theme } from '@zonofi/common';
import { TouchableEvent } from '../touchable-event';
import { chatStyles } from '@zonofi/chats-common';
import Icon from 'react-native-easy-icon';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../styles';

interface LocationViewParams {
  location: LocationItem;
  onLongPress?: () => void;
  templateName?: string;
}

export const LocationView: React.FC<LocationViewParams> = ({
  location,
  onLongPress,
  templateName = '',
}) => {
  const onLocationPress = () => {
    if (location?.latitude && location?.longitude) {
      const { latitude, longitude } = location;
      Linking.openURL(`https://www.google.com/maps?q=${latitude},${longitude}`);
    }
  };

  const base64Uri = location?.thumbnail
    ? `data:image/jpeg;base64,${location.thumbnail}`
    : null;

  return (
    <TouchableEvent
      onPress={onLocationPress}
      onLongPress={() => onLongPress?.()}
    >
      {base64Uri ? (
        <Image
          source={{ uri: base64Uri }}
          style={styles.thumbnail}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.locationWrapper}>
          <Icon
            type={'material'}
            name={'location-pin'}
            color={theme.text.highlight}
            size={20}
          />
          <Text
            style={[
              chatStyles.fontSemiBold14Highlight,
              { textDecorationLine: 'underline' },
            ]}
          >
            {`${location?.latitude}, ${location.longitude}`}
          </Text>
        </View>
      )}
    </TouchableEvent>
  );
};

const styles = StyleSheet.create({
  locationWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 10,
  },
  thumbnail: {
    width: ACTUAL_WIDTH * 0.4,
    height: ACTUAL_HEIGHT * 0.15,
    borderRadius: 10,
    paddingVertical: 5,
  },
});
