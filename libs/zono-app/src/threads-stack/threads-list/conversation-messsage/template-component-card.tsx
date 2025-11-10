import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Linking,
  StyleSheet,
} from 'react-native';
import { TemplateComponentsProps } from '@zonofi/common/hooks/render-template-ui';
import { FileParams } from '@zonofi/common/types/interface';
import { MessageBody } from '@zonofi/chats-native';
import { ACTUAL_WIDTH } from '../../../constants';

export const TemplateComponentsCard: TemplateComponentsProps = {
  video: (_x: string, _y: string, file?: FileParams[]) =>
    file ? (
      <View style={styles.msgContentsNode}>
        {file.map(({ link, filename }, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => link && Linking.openURL(link)}
          >
            <Text style={styles.link}>{filename}</Text>
          </TouchableOpacity>
        ))}
      </View>
    ) : null,

  image: (_x: string, _y: string, file?: FileParams[]) =>
    file ? (
      <View style={styles.msgContentsNode}>
        {file.map(({ link, filename }, idx) => (
          <Image
            key={idx}
            source={{ uri: link }}
            style={styles.image}
            accessibilityLabel={filename}
          />
        ))}
      </View>
    ) : null,

  header: (_: string, text: string) => <MessageBody text={text} />,

  body: (_: string, text: string) => <MessageBody text={text} />,

  document: (_x: string, _y: string, file?: FileParams[]) =>
    file ? (
      <View style={styles.msgContentsNode}>
        {file.map(({ link, filename }, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => link && Linking.openURL(link)}
          >
            <Text style={styles.link}>{filename}</Text>
          </TouchableOpacity>
        ))}
      </View>
    ) : null,

  banner: () => null,

  footer: (_: string, text: string) => <MessageBody text={text} />,

  button: () => null,
  audio: () => null,
  location: () => null,
  contact: () => null,
};

const styles = StyleSheet.create({
  msgContentsNode: {
    marginVertical: 4,
  },
  link: {
    color: '#007AFF',
    textDecorationLine: 'underline',
    marginVertical: 2,
  },
  image: {
    width: ACTUAL_WIDTH * 0.75,
    aspectRatio: 16 / 9,
    marginVertical: 4,
    borderRadius: 6,
  },
});
