import React from 'react';
import { chatStyles, FileParams } from '@zonofi/chats-common';
import { Linking, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from '../text';
import { conversationStyles } from '../styles';
import { theme } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import { useFileDownloader } from '../helpers';
import { ActivityIndicator } from 'react-native-paper';

interface DocumentViewParams extends FileParams {
  onLongPress: () => void;
}

export const DocumentView: React.FC<DocumentViewParams> = ({
  link = '',
  filename = '',
  onLongPress = () => {},
}) => {
  const { downloadFile, loading } = useFileDownloader();
  const ext = filename.slice(filename.lastIndexOf('.') + 1).toUpperCase();

  return (
    <TouchableOpacity
      style={[conversationStyles.flexRowAlCenterJcSpaceBetn, styles.container]}
      onPress={() => Linking.openURL(link)}
      onLongPress={onLongPress}
    >
      <View style={[conversationStyles.flexRowAlCenter, styles.fileContainer]}>
        <Icon name="file" type="feather" size={20} color={theme.text.primary} />
        <View style={{ width: '80%' }}>
          <Text style={[chatStyles.fontSemiBold14Primary]}>{filename}</Text>
          <Text style={chatStyles.fontRegular10Secondary}>{ext}</Text>
        </View>
      </View>
      {loading ? (
        <ActivityIndicator size={20} color={theme.text.secondary} />
      ) : (
        <TouchableOpacity
          onPress={(e) => {
            e.stopPropagation();
            downloadFile(link, filename);
          }}
        >
          <Icon
            name="download"
            type="material-community"
            size={20}
            color={theme.text.secondary}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 8,
    padding: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: `${theme.text.secondary}80`,
  },
  fileContainer: {
    gap: 4,
  },
});
