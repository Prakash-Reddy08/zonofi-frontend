import React from 'react';
import { chatStyles, ChatSVGS, FileParams } from '../../common';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { conversationStyles } from '../styles';
import { theme } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import { useFileDownloader } from '../helpers';

export const DocumentView: React.FC<FileParams> = ({ link, fileName }) => {
  const { downloadFile, loading } = useFileDownloader();

  return (
    <TouchableOpacity
      style={[conversationStyles.flexRowAlCenterJcSpaceBetn, styles.container]}
    >
      <View style={[conversationStyles.flexRowAlCenter, styles.fileContainer]}>
        <ChatSVGS.PdfIcon />
        <View>
          <Text style={chatStyles.fontSemiBold14Primary}>{fileName}</Text>
          <Text style={chatStyles.fontRegular10Secondary}>{'PDF'}</Text>
        </View>
      </View>
      {loading ? (
        <ActivityIndicator size={20} color={theme.text.secondary} />
      ) : (
        <TouchableOpacity onPress={() => downloadFile(link, fileName)}>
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
