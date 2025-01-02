import { renderTextWithLinks } from '@zonofi/chats-native';
import { StyleSheet } from 'react-native';
import { Text } from '../../common';
import { colors, globalStyles } from '../../styles';

interface CampaignTemplateMessageBodyProps {
  text: string;
}
export const CampaignTemplateMessageBody: React.FC<
  CampaignTemplateMessageBodyProps
> = ({ text }) => {
  if (text.length === 0) return null;
  // Remove asterisks
  const cleanedText = text.replace(/\*/g, '');

  // Split text into parts (normal text and highlighted text)
  const parts: string[] = cleanedText.split(/(\{\{.*?\}\})/);

  return (
    <Text style={[styles.body]}>
      {parts.map((part, index) => {
        if (part.startsWith('{{') && part.endsWith('}}')) {
          return (
            <Text key={index} style={styles.highlight}>
              {renderTextWithLinks(part)}
            </Text>
          );
        } else {
          return (
            <Text key={index} style={styles.regular}>
              {renderTextWithLinks(part)}
            </Text>
          );
        }
      })}
    </Text>
  );
};

const styles = StyleSheet.create({
  body: {
    paddingHorizontal: 4,
    lineHeight: 20,
    flexWrap: 'wrap',
    flexShrink: 1,
  },
  link: {
    textDecorationLine: 'underline',
  },
  highlight: {
    ...globalStyles.ttHovesMedium12,
    color: colors['lightTheme'].lynxBlue,
  },
  regular: {
    ...globalStyles.ttHovesRegular12,
    color: colors['lightTheme'].primaryTextBlack,
  },
});
