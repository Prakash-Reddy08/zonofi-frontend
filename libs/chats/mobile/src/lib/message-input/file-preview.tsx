import { FileUploadOutput } from '@zonofi/common';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Dimensions } from 'react-native';
import { getDocTypeIcon, getFileExtension } from '../helpers';
import Icon from 'react-native-easy-icon';
import { chatStyles } from '@zonofi/chats-common';

const ACTUAL_WIDTH = Dimensions.get('screen').width;
const ACTUAL_HEIGHT = Dimensions.get('screen').height;

interface FilePreviewProps {
  file: FileUploadOutput;
  onCrossPress: () => void;
}

export const FilePreview: React.FC<FilePreviewProps> = ({
  file,
  onCrossPress,
}) => {
  return (
    <Pressable>
      <TouchableOpacity
        style={[styles.crossIcon]}
        onPress={onCrossPress}
        hitSlop={{
          top: 10,
          right: 10,
          bottom: 10,
          left: 10,
        }}
      >
        <Icon type={'antdesign'} name={'close'} size={16} color={'#000000'} />
      </TouchableOpacity>
      {file.type?.includes('image') ? (
        <Image
          source={{ uri: file?.file.webkitRelativePath as string }}
          style={[styles.imageContainer]}
          resizeMode="contain"
        />
      ) : (
        <View style={[styles.fileContainer]}>
          {getDocTypeIcon(getFileExtension(file?.type as string))}
          {file?.name && (
            <Text
              style={[
                chatStyles.fontRegular12Secondary,
                { color: '#8590A2', maxWidth: ACTUAL_WIDTH * 0.5 },
              ]}
            >
              {file?.name}
            </Text>
          )}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  fileContainer: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 8,
  },
  imageContainer: {
    marginBottom: 12,
    borderRadius: 12,
    width: ACTUAL_WIDTH * 0.38,
    height: ACTUAL_HEIGHT * 0.1,
  },
  crossIcon: {
    position: 'absolute',
    borderRadius: 8,
    top: 8,
    right: 8,
    zIndex: 999,
  },
});
