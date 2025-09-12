import { FileParams } from '@zonofi/chats-common';
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '../text';
import Video from 'react-native-video';

export const VideoView: React.FC<FileParams> = ({ link }) => {
  const [error, setError] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      {error ? (
        <Text style={styles.errorText}>Video could not be played. {error}</Text>
      ) : (
        <Video
          source={{ uri: link }}
          style={styles.video}
          controls={true}
          resizeMode="contain"
          onError={(err) => {
            console.log('Video error:', err);
            setError('Unsupported or corrupted video format.');
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', backgroundColor: '#000' },
  video: { height: 300, width: '100%' },
  errorText: { color: 'white', textAlign: 'center', padding: 20 },
});
